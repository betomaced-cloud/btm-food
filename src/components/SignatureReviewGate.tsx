import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  getDriverVehicleDisplayLabel,
  type SignatureReviewPortal,
  type SignatureReviewRecord,
  type SignatureReviewStatus,
} from '../types/btm.ts';
import {
  downloadTermsPdf,
  readValidatedUploadFile,
} from '../lib/termsPdf.ts';

function downloadDataUrlFile(dataUrl: string, fileName: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName || 'documento';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

interface SignatureReviewGateProps {
  review: SignatureReviewRecord;
  busy: boolean;
  onRefresh: () => Promise<void>;
  onResubmit: (payload: {
    termoAssinadoDataUrl?: string;
    termoAssinadoNome?: string;
    rgIdentidadeDataUrl?: string;
    rgIdentidadeNome?: string;
    cnhArquivoDataUrl?: string;
    cnhArquivoNome?: string;
    crlvArquivoDataUrl?: string;
    crlvArquivoNome?: string;
  }) => Promise<void>;
  onSignOut: () => Promise<void>;
  customTermsText?: string;
}

export const SignatureReviewGate: React.FC<SignatureReviewGateProps> = ({
  review,
  busy,
  onRefresh,
  onResubmit,
  onSignOut,
  customTermsText,
}) => {
  const isLoja = review.portal === 'LOJA';
  const vehicleUpper = String(review.tipoVeiculo ?? '').toUpperCase();
  const requiresVehicleDocs =
    review.portal === 'ENTREGADOR' &&
    (vehicleUpper === 'MOTO' || vehicleUpper === 'CARRO');
  const isPendencia = review.status === 'PENDENCIA_ASSINATURA';

  const [termoDataUrl, setTermoDataUrl] = useState('');
  const [termoNome, setTermoNome] = useState('');
  const [rgDataUrl, setRgDataUrl] = useState('');
  const [rgNome, setRgNome] = useState('');
  const [cnhDataUrl, setCnhDataUrl] = useState('');
  const [cnhNome, setCnhNome] = useState('');
  const [crlvDataUrl, setCrlvDataUrl] = useState('');
  const [crlvNome, setCrlvNome] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleFile = async (
    file: File | undefined,
    setterUrl: (v: string) => void,
    setterName: (v: string) => void
  ) => {
    if (!file) return;
    setUploadError(null);
    try {
      const parsed = await readValidatedUploadFile(file, { allowPdf: true });
      setterUrl(parsed.dataUrl);
      setterName(parsed.fileName);
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error ? err.message : 'Erro ao ler o arquivo.'
      );
    }
  };

  const handleSubmitResend = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);
    if (!termoDataUrl && !rgDataUrl && !cnhDataUrl && !crlvDataUrl) {
      setUploadError(
        'Selecione pelo menos um documento atualizado (Termo assinado ou documento) para reenviar.'
      );
      return;
    }
    setSubmitting(true);
    try {
      await onResubmit({
        ...(termoDataUrl
          ? { termoAssinadoDataUrl: termoDataUrl, termoAssinadoNome: termoNome }
          : {}),
        ...(rgDataUrl
          ? { rgIdentidadeDataUrl: rgDataUrl, rgIdentidadeNome: rgNome }
          : {}),
        ...(cnhDataUrl
          ? { cnhArquivoDataUrl: cnhDataUrl, cnhArquivoNome: cnhNome }
          : {}),
        ...(crlvDataUrl
          ? { crlvArquivoDataUrl: crlvDataUrl, crlvArquivoNome: crlvNome }
          : {}),
      });
      setTermoDataUrl('');
      setTermoNome('');
      setRgDataUrl('');
      setRgNome('');
      setCnhDataUrl('');
      setCnhNome('');
      setCrlvDataUrl('');
      setCrlvNome('');
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error
          ? err.message
          : 'Não foi possível reenviar os documentos.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-3 py-6 sm:p-6">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-[#FFD6BA] shadow-xl overflow-hidden">
        <div
          className={`px-5 py-5 text-white ${
            isPendencia
              ? 'bg-gradient-to-r from-red-600 to-amber-600'
              : 'bg-gradient-to-r from-[#FF6A00] to-[#FF8533]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              {isPendencia ? (
                <AlertTriangle className="w-6 h-6 text-white" />
              ) : (
                <Clock className="w-6 h-6 text-white" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/90">
                Análise de assinatura · {isLoja ? 'App Loja' : 'App Entregador'}
              </p>
              <h1 className="text-lg sm:text-xl font-black leading-tight">
                {isPendencia ? 'Pendência de assinatura' : 'Em análise'}
              </h1>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="rounded-2xl bg-[#FFF6EE] border border-[#FFD6BA] p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-neutral-900 truncate">
                {review.nome || (isLoja ? 'Sua Loja' : 'Entregador BTMFood')}
              </p>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shrink-0 ${
                  isPendencia
                    ? 'bg-red-100 text-red-700 border border-red-200'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                {isPendencia ? 'Pendência de assinatura' : 'Em análise'}
              </span>
            </div>
            {review.proprietarioNome && (
              <p className="text-xs text-neutral-700">
                Proprietário / Representante:{' '}
                <strong>{review.proprietarioNome}</strong>
              </p>
            )}
            {review.documento && (
              <p className="text-xs text-neutral-600 font-mono-num">
                Documento: {review.documento}
              </p>
            )}
            {!isLoja && review.tipoVeiculo && (
              <p className="text-xs text-neutral-600">
                Meio de entrega:{' '}
                <strong>{getDriverVehicleDisplayLabel(review.tipoVeiculo)}</strong>
              </p>
            )}
          </div>

          {isPendencia ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-red-50 border border-red-200 p-4 space-y-1.5">
                <p className="text-xs font-extrabold text-red-800">
                  O que precisa ser corrigido:
                </p>
                <p className="text-xs text-red-700 leading-relaxed">
                  {review.motivoPendencia ||
                    'Houve uma pendência na conferência da assinatura ou dos documentos. Baixe o termo, assine novamente e reenvie abaixo.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  downloadTermsPdf({
                    type: review.portal,
                    nome: review.nome,
                    proprietarioNome: review.proprietarioNome,
                    documento: review.documento,
                    email: review.email,
                    telefone: review.telefone,
                    tipoVeiculo: review.tipoVeiculo
                      ? getDriverVehicleDisplayLabel(review.tipoVeiculo)
                      : undefined,
                    customTermsText,
                  })
                }
                className="w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Baixar Termos em PDF novamente
              </button>

              <form onSubmit={handleSubmitResend} className="space-y-3">
                <div className="rounded-2xl border border-[#FFD6BA] p-3.5 space-y-2.5 bg-[#FFF8F3]">
                  <p className="text-xs font-extrabold text-neutral-900">
                    Reenviar documentos para nova análise
                  </p>

                  <label className="block space-y-1">
                    <span className="text-[11px] font-bold text-[#FF6A00]">
                      Termo assinado (PDF ou foto)
                    </span>
                    <input
                      type="file"
                      accept="application/pdf,image/jpeg,image/png,image/webp"
                      onChange={(e) =>
                        void handleFile(
                          e.target.files?.[0],
                          setTermoDataUrl,
                          setTermoNome
                        )
                      }
                      className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                    />
                    {termoNome && (
                      <p className="text-[11px] font-bold text-emerald-700">
                        Selecionado: {termoNome}
                      </p>
                    )}
                  </label>

                  {isLoja && (
                    <label className="block space-y-1">
                      <span className="text-[11px] font-bold text-[#FF6A00]">
                        RG ou Identidade (foto ou PDF)
                      </span>
                      <input
                        type="file"
                        accept="application/pdf,image/jpeg,image/png,image/webp"
                        onChange={(e) =>
                          void handleFile(
                            e.target.files?.[0],
                            setRgDataUrl,
                            setRgNome
                          )
                        }
                        className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                      />
                      {rgNome && (
                        <p className="text-[11px] font-bold text-emerald-700">
                          Selecionado: {rgNome}
                        </p>
                      )}
                    </label>
                  )}

                  {requiresVehicleDocs && (
                    <>
                      <label className="block space-y-1">
                        <span className="text-[11px] font-bold text-[#FF6A00]">
                          CNH (foto ou PDF)
                        </span>
                        <input
                          type="file"
                          accept="application/pdf,image/jpeg,image/png,image/webp"
                          onChange={(e) =>
                            void handleFile(
                              e.target.files?.[0],
                              setCnhDataUrl,
                              setCnhNome
                            )
                          }
                          className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                        />
                        {cnhNome && (
                          <p className="text-[11px] font-bold text-emerald-700">
                            Selecionado: {cnhNome}
                          </p>
                        )}
                      </label>

                      <label className="block space-y-1">
                        <span className="text-[11px] font-bold text-[#FF6A00]">
                          CRLV do Veículo (foto ou PDF)
                        </span>
                        <input
                          type="file"
                          accept="application/pdf,image/jpeg,image/png,image/webp"
                          onChange={(e) =>
                            void handleFile(
                              e.target.files?.[0],
                              setCrlvDataUrl,
                              setCrlvNome
                            )
                          }
                          className="block w-full text-xs text-neutral-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#FF6A00] file:text-white file:font-bold"
                        />
                        {crlvNome && (
                          <p className="text-[11px] font-bold text-emerald-700">
                            Selecionado: {crlvNome}
                          </p>
                        )}
                      </label>
                    </>
                  )}
                </div>

                {uploadError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                    {uploadError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || busy}
                  className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Upload className="w-4 h-4" />
                  {submitting ? 'Enviando...' : 'Reenviar para análise de assinatura'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-1.5 leading-relaxed">
                <p className="font-extrabold">
                  Seus documentos estão em análise de assinatura.
                </p>
                <p>
                  Nossa equipe está conferindo a assinatura do termo e os documentos
                  enviados. Assim que for aprovado, seu acesso ficará{' '}
                  <strong>Pronto para uso</strong> automaticamente.
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 p-3.5 space-y-1.5 text-xs text-neutral-700">
                <p className="font-extrabold text-neutral-900 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#FF6A00]" />
                  Documentos enviados
                </p>
                <p className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  Termo assinado: {review.termoAssinadoNome || 'Enviado'}
                </p>
                {isLoja && (
                  <>
                    <p className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      RG / Identidade: {review.rgIdentidadeNome || 'Enviado'}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      Logo da loja enviada
                    </p>
                  </>
                )}
                {!isLoja && (
                  <>
                    <p className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      Selfie de reconhecimento facial cadastrada
                    </p>
                    {requiresVehicleDocs && (
                      <>
                        <p className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          CNH: {review.cnhArquivoNome || 'Enviada'}
                        </p>
                        <p className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          CRLV: {review.crlvArquivoNome || 'Enviado'}
                        </p>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              disabled={busy || submitting}
              onClick={() => void onRefresh()}
              className="flex-1 h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} />
              Atualizar status
            </button>
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="h-11 px-4 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AdmSignatureReviewsPanelProps {
  portalFilter: SignatureReviewPortal;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onRefreshBootstrap: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

export const AdmSignatureReviewsPanel: React.FC<
  AdmSignatureReviewsPanelProps
> = ({ portalFilter, apiFetch, onRefreshBootstrap, onNotify }) => {
  const [items, setItems] = useState<SignatureReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [motivos, setMotivos] = useState<Record<string, string>>({});
  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    dataUrl: string;
    fileName: string;
  } | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    try {
      const list = await apiFetch<SignatureReviewRecord[]>(
        '/api/adm/signature-reviews'
      );
      setItems(Array.isArray(list) ? list : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [apiFetch]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const filtered = items.filter((r) => r.portal === portalFilter);
  const pendingCount = filtered.filter((r) => r.status !== 'APROVADO').length;

  const handleDecision = async (
    item: SignatureReviewRecord,
    nextStatus: SignatureReviewStatus
  ) => {
    const key = `${item.portal}_${item.targetId}`;
    setBusyKey(key);
    try {
      await apiFetch(
        `/api/adm/signature-reviews/${item.portal}/${item.targetId}`,
        {
          method: 'PATCH',
          body: JSON.stringify({
            status: nextStatus,
            motivoPendencia:
              nextStatus === 'PENDENCIA_ASSINATURA'
                ? motivos[key] || item.motivoPendencia || ''
                : '',
          }),
        }
      );
      onNotify(
        'ok',
        nextStatus === 'APROVADO'
          ? `${item.nome || item.portal} aprovado e Pronto para uso!`
          : nextStatus === 'PENDENCIA_ASSINATURA'
          ? `Pendência de assinatura registrada para ${item.nome || item.portal}.`
          : `${item.nome || item.portal} colocado em análise.`
      );
      await Promise.all([loadReviews(), onRefreshBootstrap()]);
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao atualizar análise.'
      );
    } finally {
      setBusyKey(null);
    }
  };

  if (!loading && filtered.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border-2 border-[#FFD6BA] rounded-xl p-4 space-y-3 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#FF6A00]" />
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">
              Análise de Assinatura e Documentos (
              {portalFilter === 'LOJA' ? 'Lojas' : 'Entregadores'})
            </h2>
            <p className="text-[11px] text-slate-600">
              Confira o termo assinado e os documentos enviados para liberar como
              Pronto para uso ou marcar Pendência de assinatura.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {pendingCount > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-extrabold">
              {pendingCount} pendente(s)
            </span>
          )}
          <button
            type="button"
            onClick={() => void loadReviews()}
            className="h-8 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Atualizar
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-xs text-slate-500">Carregando documentos...</p>
      ) : (
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
          {filtered.map((item) => {
            const key = `${item.portal}_${item.targetId}`;
            const isBusy = busyKey === key;
            const statusLabel =
              item.status === 'APROVADO'
                ? 'Pronto para uso'
                : item.status === 'PENDENCIA_ASSINATURA'
                ? 'Pendência de assinatura'
                : 'Em análise';
            const statusClass =
              item.status === 'APROVADO'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : item.status === 'PENDENCIA_ASSINATURA'
                ? 'bg-red-50 text-red-700 border-red-200'
                : 'bg-amber-50 text-amber-800 border-amber-200';

            const docLinks: Array<{
              label: string;
              dataUrl?: string;
              fileName: string;
            }> = [
              {
                label: 'Termo Assinado',
                dataUrl: item.termoAssinadoDataUrl,
                fileName: item.termoAssinadoNome || 'termo_assinado.pdf',
              },
              ...(item.portal === 'LOJA'
                ? [
                    {
                      label: 'RG / Identidade',
                      dataUrl: item.rgIdentidadeDataUrl,
                      fileName: item.rgIdentidadeNome || 'rg_identidade.jpg',
                    },
                    {
                      label: 'Logo da Loja',
                      dataUrl: item.logoDataUrl,
                      fileName: 'logo_loja.png',
                    },
                  ]
                : [
                    {
                      label: 'Selfie Facial',
                      dataUrl: item.fotoRosto,
                      fileName: 'selfie_entregador.jpg',
                    },
                    ...(item.cnhArquivoDataUrl
                      ? [
                          {
                            label: 'CNH',
                            dataUrl: item.cnhArquivoDataUrl,
                            fileName: item.cnhArquivoNome || 'cnh.jpg',
                          },
                        ]
                      : []),
                    ...(item.crlvArquivoDataUrl
                      ? [
                          {
                            label: 'CRLV',
                            dataUrl: item.crlvArquivoDataUrl,
                            fileName: item.crlvArquivoNome || 'crlv.jpg',
                          },
                        ]
                      : []),
                  ]),
            ].filter((d) => Boolean(d.dataUrl));

            return (
              <div key={key} className="p-3.5 space-y-2.5 bg-white">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {(item.logoDataUrl || item.fotoRosto) && (
                      <img
                        src={item.logoDataUrl || item.fotoRosto}
                        alt={item.nome || item.portal}
                        className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900">
                          {item.nome || `#${item.targetId}`}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${statusClass}`}
                        >
                          {statusLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5">
                        {item.proprietarioNome && (
                          <span>Resp.: {item.proprietarioNome}</span>
                        )}
                        {item.documento && <span>Doc: {item.documento}</span>}
                        {item.telefone && <span>Tel: {item.telefone}</span>}
                        {item.email && <span>{item.email}</span>}
                        {item.tipoVeiculo && (
                          <span>
                            Veículo: {getDriverVehicleDisplayLabel(item.tipoVeiculo)}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {docLinks.map((doc) => (
                    <button
                      key={doc.label}
                      type="button"
                      onClick={() =>
                        setPreviewDoc({
                          title: `${item.nome || item.portal} — ${doc.label}`,
                          dataUrl: doc.dataUrl!,
                          fileName: doc.fileName,
                        })
                      }
                      className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#FF6A00]" />
                      Ver {doc.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center pt-1">
                  <input
                    type="text"
                    placeholder="Motivo da pendência de assinatura (opcional)"
                    value={motivos[key] ?? item.motivoPendencia ?? ''}
                    onChange={(e) =>
                      setMotivos((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#FF6A00]"
                  />
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleDecision(item, 'APROVADO')}
                      className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-50"
                    >
                      Pronto para uso
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        void handleDecision(item, 'PENDENCIA_ASSINATURA')
                      }
                      className="h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold disabled:opacity-50"
                    >
                      Pendência de assinatura
                    </button>
                    {item.status !== 'EM_ANALISE' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDecision(item, 'EM_ANALISE')}
                        className="h-9 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold disabled:opacity-50"
                      >
                        Em análise
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#FF6A00] text-white px-4 py-3 flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold truncate">{previewDoc.title}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    downloadDataUrlFile(previewDoc.dataUrl, previewDoc.fileName)
                  }
                  className="h-8 px-3 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  Baixar
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="h-8 px-3 rounded-lg bg-white text-[#FF6A00] text-xs font-extrabold"
                >
                  Fechar
                </button>
              </div>
            </div>
            <div className="p-4 overflow-auto flex-1 bg-slate-50 flex items-center justify-center">
              {previewDoc.dataUrl.startsWith('data:application/pdf') ? (
                <iframe
                  src={previewDoc.dataUrl}
                  title={previewDoc.title}
                  className="w-full h-[65vh] rounded-xl border border-slate-200 bg-white"
                />
              ) : (
                <img
                  src={previewDoc.dataUrl}
                  alt={previewDoc.title}
                  className="max-w-full max-h-[65vh] object-contain rounded-xl border border-slate-200 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
