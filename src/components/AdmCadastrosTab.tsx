import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ClienteAvatar } from './ClienteAvatar';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  IdCard,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Store,
  Trash2,
  Truck,
  User,
  UserCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  formatBRL,
  getDriverVehicleDisplayLabel,
  type BootstrapData,
  type Cliente,
  type Colaborador,
  type Entregador,
  type Loja,
  type SignatureReviewPortal,
  type SignatureReviewRecord,
  type SignatureReviewStatus,
  type Socio,
} from '../types/btm.ts';
import {
  compareByLastAccess,
  getLastAccessInfo,
  matchesLastAccessFilter,
  type LastAccessFilterMode,
  type LastAccessSortMode,
} from '../lib/last-access.ts';
import {
  AdmLastAccessControls,
  AdmLastAccessLine,
} from './AdmLastAccessLine.tsx';

type CadastroProfileKind = 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'FUNCIONARIO';
type CadastroFilterKind = 'TODOS' | CadastroProfileKind;

interface UnifiedCadastroItem {
  key: string;
  kind: CadastroProfileKind;
  subRoleLabel: string;
  id: number;
  nome: string;
  subtitulo?: string;
  documento: string;
  documentoDigits: string;
  email: string;
  telefone: string;
  cidade: string;
  estado: string;
  endereco: string;
  photoUrl?: string;
  createdAt: string;
  ultimoAcesso?: string | null;
  approvalStatus?: SignatureReviewStatus;
  blocked?: boolean;
  active?: boolean;
  cliente?: Cliente;
  loja?: Loja;
  entregador?: Entregador;
  colaborador?: Colaborador;
  socio?: Socio;
  review?: SignatureReviewRecord;
}

interface AdmCadastrosTabProps {
  data: BootstrapData;
  lockedCity: string;
  presenceNowMs: number;
  canDeleteClientePhoto?: boolean;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onRefreshBootstrap: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
  onPendingCountChange?: (count: number) => void;
}

const MOTIVO_SUGESTOES = [
  'Termo assinado ilegível ou cortado. Envie uma nova foto nítida ou PDF completo.',
  'Documento de identidade (RG/CNH) desfocado ou incompleto. Reenvie frente e verso legíveis.',
  'Assinatura no termo não confere com o documento enviado. Assine novamente e reenvie.',
  'Falta enviar CNH e/ou CRLV legíveis e atualizados para o veículo cadastrado.',
];

function onlyDigits(v: string | null | undefined): string {
  return String(v ?? '').replace(/\D/g, '');
}

function normText(v: string | null | undefined): string {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

function formatDateTimePt(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function downloadDataUrlFile(dataUrl: string, fileName: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName || 'documento';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function isPdfDataUrl(url: string | undefined): boolean {
  return Boolean(url && url.startsWith('data:application/pdf'));
}

function isCityAllowed(lockedCity: string, candidateCity?: string): boolean {
  if (!lockedCity) return true;
  const a = normText(lockedCity);
  const b = normText(candidateCity);
  if (!a) return true;
  return Boolean(b && (a === b || b.includes(a) || a.includes(b)));
}

export const AdmCadastrosTab: React.FC<AdmCadastrosTabProps> = ({
  data,
  lockedCity,
  presenceNowMs,
  canDeleteClientePhoto = false,
  apiFetch,
  onRefreshBootstrap,
  onNotify,
  onPendingCountChange,
}) => {
  const [reviews, setReviews] = useState<SignatureReviewRecord[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [mainView, setMainView] = useState<'LISTA' | 'FILA'>('LISTA');
  const [queueTab, setQueueTab] = useState<'EM_ANALISE' | 'PENDENCIA_ASSINATURA'>('EM_ANALISE');
  const [searchQuery, setSearchQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<CadastroFilterKind>('TODOS');
  const [accessSortMode, setAccessSortMode] = useState<LastAccessSortMode>('PADRAO');
  const [accessFilterMode, setAccessFilterMode] = useState<LastAccessFilterMode>('TODOS');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [motivoInput, setMotivoInput] = useState('');
  const [decisionBusy, setDecisionBusy] = useState(false);
  const [deletePhotoTarget, setDeletePhotoTarget] = useState<{
    id: number;
    nome: string;
    photoUrl: string;
  } | null>(null);
  const [deletePhotoBusy, setDeletePhotoBusy] = useState(false);
  const [lightbox, setLightbox] = useState<{
    title: string;
    dataUrl: string;
    fileName: string;
  } | null>(null);

  useEffect(() => {
    if (!deletePhotoTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !deletePhotoBusy) {
        setDeletePhotoTarget(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deletePhotoTarget, deletePhotoBusy]);

  const loadReviews = useCallback(async () => {
    setLoadingReviews(true);
    try {
      const list = await apiFetch<SignatureReviewRecord[]>('/api/adm/signature-reviews');
      setReviews(Array.isArray(list) ? list : []);
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os documentos de cadastro.'
      );
    } finally {
      setLoadingReviews(false);
    }
  }, [apiFetch, onNotify]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const reviewMap = useMemo(() => {
    const map = new Map<string, SignatureReviewRecord>();
    for (const r of reviews) {
      map.set(`${r.portal}_${r.targetId}`, r);
    }
    return map;
  }, [reviews]);

  const allProfiles = useMemo<UnifiedCadastroItem[]>(() => {
    const items: UnifiedCadastroItem[] = [];

    for (const c of data.clientes) {
      if (!isCityAllowed(lockedCity, c.cidade)) continue;
      items.push({
        key: `CLIENTE_${c.id}`,
        kind: 'CLIENTE',
        subRoleLabel: 'Cliente',
        id: c.id,
        nome: c.nome || `Cliente #${c.id}`,
        documento: c.cpf || '',
        documentoDigits: onlyDigits(c.cpf),
        email: c.email || '',
        telefone: c.telefone || '',
        cidade: c.cidade || '',
        estado: c.estado || '',
        endereco: c.enderecoPadrao || '',
        photoUrl: c.fotoUrl || undefined,
        createdAt: c.createdAt || '',
        ultimoAcesso: c.ultimoAcesso ?? null,
        blocked: Boolean(c.bloqueado),
        active: !c.bloqueado,
        cliente: c,
      });
    }

    for (const l of data.lojas) {
      if (!isCityAllowed(lockedCity, l.cidade)) continue;
      const rev = reviewMap.get(`LOJA_${l.id}`);
      const approvalStatus: SignatureReviewStatus = rev
        ? rev.status
        : l.aprovadoAdm === false
        ? 'EM_ANALISE'
        : 'APROVADO';
      items.push({
        key: `LOJA_${l.id}`,
        kind: 'LOJA',
        subRoleLabel: `Loja · ${l.categoria || 'Delivery'}`,
        id: l.id,
        nome: l.nome || `Loja #${l.id}`,
        subtitulo: l.proprietarioNome || rev?.proprietarioNome || undefined,
        documento: l.documento || rev?.documento || '',
        documentoDigits: onlyDigits(l.documento || rev?.documento),
        email: l.email || rev?.email || '',
        telefone: l.telefone || rev?.telefone || '',
        cidade: l.cidade || rev?.cidade || '',
        estado: l.estado || rev?.estado || '',
        endereco: l.endereco || rev?.endereco || '',
        photoUrl: l.imagemUrl || rev?.logoDataUrl || undefined,
        createdAt: l.createdAt || rev?.submittedAt || '',
        ultimoAcesso: l.ultimoAcesso ?? null,
        approvalStatus,
        blocked: Boolean(l.bloqueadaAdm || (l as { bloqueado?: boolean }).bloqueado),
        active: Boolean(l.ativa),
        loja: l,
        review: rev,
      });
    }

    for (const e of data.entregadores) {
      if (!isCityAllowed(lockedCity, e.cidade)) continue;
      const rev = reviewMap.get(`ENTREGADOR_${e.id}`);
      const approvalStatus: SignatureReviewStatus = rev
        ? rev.status
        : e.aprovadoAdm === false
        ? 'EM_ANALISE'
        : 'APROVADO';
      items.push({
        key: `ENTREGADOR_${e.id}`,
        kind: 'ENTREGADOR',
        subRoleLabel: `Entregador · ${getDriverVehicleDisplayLabel(e.tipoVeiculo, e.veiculo)}`,
        id: e.id,
        nome: e.nome || `Entregador #${e.id}`,
        documento: e.cpf || rev?.documento || '',
        documentoDigits: onlyDigits(e.cpf || rev?.documento),
        email: e.email || rev?.email || '',
        telefone: e.telefone || rev?.telefone || '',
        cidade: e.cidade || rev?.cidade || '',
        estado: e.estado || rev?.estado || '',
        endereco: e.endereco || rev?.endereco || '',
        photoUrl: e.fotoRosto || rev?.fotoRosto || undefined,
        createdAt: e.createdAt || rev?.submittedAt || '',
        ultimoAcesso: e.ultimoAcesso ?? null,
        approvalStatus,
        blocked: Boolean(e.bloqueado),
        active: e.status === 'ONLINE' || e.status === 'EM_ROTA',
        entregador: e,
        review: rev,
      });
    }

    for (const col of data.colaboradores ?? []) {
      items.push({
        key: `COLABORADOR_${col.id}`,
        kind: 'FUNCIONARIO',
        subRoleLabel: `Funcionário · ${col.cargo || (col.isAdmin ? 'Admin' : 'Colaborador')}`,
        id: col.id,
        nome: col.nome || `Colaborador #${col.id}`,
        subtitulo: col.cargo || undefined,
        documento: col.cpf || '',
        documentoDigits: onlyDigits(col.cpf),
        email: col.email || '',
        telefone: col.telefone || '',
        cidade: '',
        estado: '',
        endereco: col.endereco || '',
        createdAt: col.createdAt || '',
        active: col.ativo !== false,
        colaborador: col,
      });
    }

    for (const soc of data.socios ?? []) {
      if (!isCityAllowed(lockedCity, soc.cidadeTravada)) continue;
      items.push({
        key: `SOCIO_${soc.id}`,
        kind: 'FUNCIONARIO',
        subRoleLabel: `Funcionário · Sócio (${soc.participacaoPct || '0'}%)`,
        id: soc.id,
        nome: soc.nome || `Sócio #${soc.id}`,
        subtitulo: soc.cidadeTravada ? `Cidade: ${soc.cidadeTravada}` : 'Sócio BTMFood',
        documento: soc.cpfCnpj || '',
        documentoDigits: onlyDigits(soc.cpfCnpj),
        email: soc.email || '',
        telefone: soc.telefone || '',
        cidade: soc.cidadeTravada || '',
        estado: '',
        endereco: '',
        createdAt: soc.createdAt || '',
        active: soc.ativo !== false,
        socio: soc,
      });
    }

    return items.sort((a, b) =>
      String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
    );
  }, [data, lockedCity, reviewMap]);

  const queueEmAnalise = useMemo(
    () =>
      allProfiles
        .filter(
          (p) =>
            (p.kind === 'LOJA' || p.kind === 'ENTREGADOR') &&
            p.approvalStatus === 'EM_ANALISE'
        )
        .sort((a, b) =>
          String(b.review?.updatedAt || b.createdAt || '').localeCompare(
            String(a.review?.updatedAt || a.createdAt || '')
          )
        ),
    [allProfiles]
  );

  const queuePendencia = useMemo(
    () =>
      allProfiles
        .filter(
          (p) =>
            (p.kind === 'LOJA' || p.kind === 'ENTREGADOR') &&
            p.approvalStatus === 'PENDENCIA_ASSINATURA'
        )
        .sort((a, b) =>
          String(b.review?.updatedAt || b.createdAt || '').localeCompare(
            String(a.review?.updatedAt || a.createdAt || '')
          )
        ),
    [allProfiles]
  );

  useEffect(() => {
    onPendingCountChange?.(queueEmAnalise.length);
  }, [queueEmAnalise.length, onPendingCountChange]);

  const countsByKind = useMemo(() => {
    return {
      TODOS: allProfiles.length,
      CLIENTE: allProfiles.filter((p) => p.kind === 'CLIENTE').length,
      LOJA: allProfiles.filter((p) => p.kind === 'LOJA').length,
      ENTREGADOR: allProfiles.filter((p) => p.kind === 'ENTREGADOR').length,
      FUNCIONARIO: allProfiles.filter((p) => p.kind === 'FUNCIONARIO').length,
    };
  }, [allProfiles]);

  const filteredProfiles = useMemo(() => {
    const qRaw = searchQuery.trim();
    const qDigits = onlyDigits(qRaw);
    const qNorm = normText(qRaw);

    const filtered = allProfiles.filter((item) => {
      if (kindFilter !== 'TODOS' && item.kind !== kindFilter) return false;
      if (accessFilterMode !== 'TODOS') {
        if (item.kind === 'FUNCIONARIO') return false;
        const info = getLastAccessInfo(item.ultimoAcesso, presenceNowMs);
        if (!matchesLastAccessFilter(info, accessFilterMode)) return false;
      }
      if (!qRaw) return true;

      if (qDigits.length >= 2) {
        if (item.documentoDigits.includes(qDigits)) return true;
        if (onlyDigits(item.telefone).includes(qDigits)) return true;
        if (String(item.id) === qDigits) return true;
      }

      const haystack = normText(
        [
          item.nome,
          item.subtitulo,
          item.documento,
          item.email,
          item.telefone,
          item.cidade,
          item.estado,
          item.endereco,
          item.subRoleLabel,
          String(item.id),
        ]
          .filter(Boolean)
          .join(' ')
      );
      return haystack.includes(qNorm);
    });

    if (accessSortMode === 'PADRAO') return filtered;

    return [...filtered].sort((a, b) => {
      const aIsTrackable = a.kind !== 'FUNCIONARIO';
      const bIsTrackable = b.kind !== 'FUNCIONARIO';
      if (aIsTrackable && !bIsTrackable) return -1;
      if (!aIsTrackable && bIsTrackable) return 1;
      if (!aIsTrackable && !bIsTrackable) return 0;
      return compareByLastAccess(
        getLastAccessInfo(a.ultimoAcesso, presenceNowMs),
        getLastAccessInfo(b.ultimoAcesso, presenceNowMs),
        accessSortMode
      );
    });
  }, [allProfiles, kindFilter, accessFilterMode, accessSortMode, presenceNowMs, searchQuery]);

  const selectedProfile = useMemo(
    () => allProfiles.find((p) => p.key === selectedKey) ?? null,
    [allProfiles, selectedKey]
  );

  const openProfile = (item: UnifiedCadastroItem) => {
    setSelectedKey(item.key);
    setMotivoInput(item.review?.motivoPendencia || '');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeProfile = () => {
    setSelectedKey(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDecision = async (
    portal: SignatureReviewPortal,
    targetId: number,
    nextStatus: SignatureReviewStatus,
    profileName: string
  ) => {
    if (nextStatus === 'PENDENCIA_ASSINATURA' && !motivoInput.trim()) {
      onNotify(
        'err',
        'Escreva o motivo da recusa ou correção antes de devolver o cadastro.'
      );
      return;
    }
    setDecisionBusy(true);
    try {
      await apiFetch(`/api/adm/signature-reviews/${portal}/${targetId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: nextStatus,
          motivoPendencia:
            nextStatus === 'PENDENCIA_ASSINATURA' ? motivoInput.trim() : '',
        }),
      });
      onNotify(
        'ok',
        nextStatus === 'APROVADO'
          ? `${profileName} aprovado com sucesso e liberado para uso!`
          : nextStatus === 'PENDENCIA_ASSINATURA'
          ? `Motivo enviado para ${profileName}. Aguardando novo envio de documentos.`
          : `${profileName} retornado para a fila Em análise.`
      );
      if (nextStatus === 'APROVADO') {
        setMotivoInput('');
      }
      await Promise.all([loadReviews(), onRefreshBootstrap()]);
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao salvar decisão do cadastro.'
      );
    } finally {
      setDecisionBusy(false);
    }
  };

  const handleConfirmDeleteClientePhoto = async () => {
    if (!deletePhotoTarget || !canDeleteClientePhoto || deletePhotoBusy) return;
    const target = deletePhotoTarget;
    setDeletePhotoBusy(true);
    try {
      const oldPhotoUrl = target.photoUrl.trim();
      const isFirebaseStorageUrl =
        /^https:\/\/firebasestorage\.googleapis\.com\//i.test(oldPhotoUrl) ||
        /^https:\/\/storage\.googleapis\.com\//i.test(oldPhotoUrl) ||
        /^https:\/\/[^/]*\.firebasestorage\.app\//i.test(oldPhotoUrl) ||
        /^gs:\/\//i.test(oldPhotoUrl);

      if (isFirebaseStorageUrl) {
        try {
          const [{ getStorage, ref, deleteObject }, { app }] = await Promise.all([
            import('firebase/storage'),
            import('../lib/firebase.ts'),
          ]);
          const storage = getStorage(app);
          await deleteObject(ref(storage, oldPhotoUrl));
        } catch (storageErr: unknown) {
          const code =
            typeof storageErr === 'object' && storageErr !== null && 'code' in storageErr
              ? String((storageErr as { code?: unknown }).code ?? '')
              : '';
          if (code && code !== 'storage/object-not-found') {
            console.warn('Falha ao apagar arquivo antigo no Storage:', storageErr);
          }
        }
      }

      await apiFetch(`/api/clientes/${target.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ fotoUrl: '' }),
      });

      if (lightbox && lightbox.dataUrl === target.photoUrl) {
        setLightbox(null);
      }
      setDeletePhotoTarget(null);
      await onRefreshBootstrap();
      onNotify(
        'ok',
        `Foto de perfil de ${target.nome} excluída. O cliente agora aparece com as iniciais.`
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error
          ? err.message
          : 'Não foi possível excluir a foto de perfil deste cliente.'
      );
    } finally {
      setDeletePhotoBusy(false);
    }
  };

  const renderStatusBadge = (item: UnifiedCadastroItem) => {
    if (item.kind === 'LOJA' || item.kind === 'ENTREGADOR') {
      if (item.approvalStatus === 'EM_ANALISE') {
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3" />
            Em análise
          </span>
        );
      }
      if (item.approvalStatus === 'PENDENCIA_ASSINATURA') {
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-red-100 text-red-700 border border-red-200">
            <AlertTriangle className="w-3 h-3" />
            Aguardando reenvio
          </span>
        );
      }
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3 h-3" />
          Aprovado
        </span>
      );
    }
    if (item.blocked) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-red-100 text-red-700 border border-red-200">
          Bloqueado
        </span>
      );
    }
    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${
          item.active !== false
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-slate-100 text-slate-600 border-slate-200'
        }`}
      >
        {item.active !== false ? 'Ativo' : 'Inativo'}
      </span>
    );
  };

  const renderRoleBadge = (kind: CadastroProfileKind, subRoleLabel: string) => {
    const styles: Record<CadastroProfileKind, string> = {
      CLIENTE: 'bg-sky-50 text-sky-700 border-sky-200',
      LOJA: 'bg-orange-50 text-[#C24A00] border-orange-200',
      ENTREGADOR: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      FUNCIONARIO: 'bg-purple-50 text-purple-700 border-purple-200',
    };
    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${styles[kind]}`}
      >
        {subRoleLabel}
      </span>
    );
  };

  const renderAvatar = (item: UnifiedCadastroItem, size: 'sm' | 'lg' = 'sm') => {
    if (item.kind === 'CLIENTE') {
      return (
        <ClienteAvatar
          src={item.photoUrl}
          name={item.nome}
          size={size === 'lg' ? 'lg' : 'md'}
          shape="rounded"
          ring="orange"
          className={size === 'lg' ? 'w-16 h-16 sm:w-16 sm:h-16' : ''}
        />
      );
    }
    const dim = size === 'lg' ? 'w-16 h-16 rounded-2xl' : 'w-11 h-11 rounded-xl';
    if (item.photoUrl) {
      return (
        <img
          src={item.photoUrl}
          alt={item.nome}
          className={`${dim} object-cover border border-orange-200 bg-white shrink-0`}
        />
      );
    }
    const icon =
      item.kind === 'LOJA' ? (
        <Store className={size === 'lg' ? 'w-7 h-7' : 'w-5 h-5'} />
      ) : item.kind === 'ENTREGADOR' ? (
        <Truck className={size === 'lg' ? 'w-7 h-7' : 'w-5 h-5'} />
      ) : item.kind === 'FUNCIONARIO' ? (
        <Briefcase className={size === 'lg' ? 'w-7 h-7' : 'w-5 h-5'} />
      ) : (
        <User className={size === 'lg' ? 'w-7 h-7' : 'w-5 h-5'} />
      );
    return (
      <div
        className={`${dim} bg-[#FFF0E6] text-[#FF6A00] border border-orange-200 flex items-center justify-center shrink-0`}
      >
        {icon}
      </div>
    );
  };

  const selectedDocuments = useMemo(() => {
    if (!selectedProfile) return [];
    const rev = selectedProfile.review;
    const docs: Array<{
      id: string;
      label: string;
      dataUrl?: string;
      fileName: string;
      required?: boolean;
    }> = [];

    if (selectedProfile.kind === 'LOJA') {
      docs.push(
        {
          id: 'termo',
          label: 'Termo de Parceria Assinado',
          dataUrl: rev?.termoAssinadoDataUrl,
          fileName: rev?.termoAssinadoNome || 'termo_loja_assinado.pdf',
          required: true,
        },
        {
          id: 'rg',
          label: 'RG / Documento de Identidade',
          dataUrl: rev?.rgIdentidadeDataUrl,
          fileName: rev?.rgIdentidadeNome || 'rg_identidade.jpg',
          required: true,
        },
        {
          id: 'logo',
          label: 'Logo / Foto da Loja',
          dataUrl: selectedProfile.loja?.imagemUrl || rev?.logoDataUrl,
          fileName: 'logo_loja.png',
        }
      );
    } else if (selectedProfile.kind === 'ENTREGADOR') {
      const veh = String(
        selectedProfile.entregador?.tipoVeiculo || rev?.tipoVeiculo || ''
      ).toUpperCase();
      const needsVehDocs = veh === 'MOTO';
      docs.push(
        {
          id: 'termo',
          label: 'Termo de Adesão Assinado',
          dataUrl: rev?.termoAssinadoDataUrl,
          fileName: rev?.termoAssinadoNome || 'termo_entregador_assinado.pdf',
          required: true,
        },
        {
          id: 'selfie',
          label: 'Selfie de Reconhecimento Facial',
          dataUrl: selectedProfile.entregador?.fotoRosto || rev?.fotoRosto,
          fileName: 'selfie_entregador.jpg',
          required: true,
        },
        ...(needsVehDocs || rev?.cnhArquivoDataUrl
          ? [
              {
                id: 'cnh',
                label: 'CNH (Carteira de Habilitação)',
                dataUrl: rev?.cnhArquivoDataUrl,
                fileName: rev?.cnhArquivoNome || 'cnh_entregador.jpg',
                required: needsVehDocs,
              },
            ]
          : []),
        ...(needsVehDocs || rev?.crlvArquivoDataUrl
          ? [
              {
                id: 'crlv',
                label: 'CRLV (Documento do Veículo)',
                dataUrl: rev?.crlvArquivoDataUrl,
                fileName: rev?.crlvArquivoNome || 'crlv_veiculo.jpg',
                required: needsVehDocs,
              },
            ]
          : [])
      );
    }

    return docs;
  }, [selectedProfile]);

  const activeQueueList =
    queueTab === 'EM_ANALISE' ? queueEmAnalise : queuePendencia;
  const totalQueueCount = queueEmAnalise.length + queuePendencia.length;

  const renderProfileRow = (item: UnifiedCadastroItem, isQueueRow = false) => {
    const isResubmitted = Boolean(item.review?.reenviadoEm);
    const docCount = [
      item.review?.termoAssinadoDataUrl,
      item.review?.rgIdentidadeDataUrl,
      item.review?.cnhArquivoDataUrl,
      item.review?.crlvArquivoDataUrl,
      item.photoUrl,
    ].filter(Boolean).length;
    const hasSignedDocs = Boolean(
      item.review?.termoAssinadoDataUrl ||
        item.review?.rgIdentidadeDataUrl ||
        item.review?.cnhArquivoDataUrl ||
        item.review?.crlvArquivoDataUrl
    );

    return (
      <button
        key={isQueueRow ? `q-${item.key}` : item.key}
        type="button"
        onClick={() => openProfile(item)}
        className="w-full px-4 py-3.5 hover:bg-[#FFF8F3] active:bg-[#FFF0E6] transition-colors text-left flex items-center justify-between gap-3 cursor-pointer group"
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          {renderAvatar(item, 'sm')}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-sm font-extrabold text-slate-900 group-hover:text-[#FF6A00] transition-colors truncate">
                {item.nome}
              </span>
              {renderRoleBadge(item.kind, item.subRoleLabel)}
              {renderStatusBadge(item)}
              {isResubmitted && item.approvalStatus === 'EM_ANALISE' && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
                  Reenviado
                </span>
              )}
              {!isQueueRow && hasSignedDocs && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-[#C24A00] border border-orange-200">
                  <FileText className="w-3 h-3 text-[#FF6A00]" />
                  Docs
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-600">
              <span className="font-mono-num font-bold text-slate-800">
                {item.documento || 'Sem CPF/CNPJ'}
              </span>
              {item.cidade && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#FF6A00] shrink-0" />
                  {item.cidade}
                  {item.estado ? ` - ${item.estado}` : ''}
                </span>
              )}
              {!isQueueRow && item.email && (
                <span className="inline-flex items-center gap-1 truncate max-w-[220px]">
                  <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{item.email}</span>
                </span>
              )}
              {!isQueueRow && item.telefone && (
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                  {item.telefone}
                </span>
              )}
              {isQueueRow && (
                <>
                  <span className="font-semibold text-slate-700">{docCount} anexo(s)</span>
                  <span className="text-slate-500">
                    {formatDateTimePt(item.review?.updatedAt || item.createdAt)}
                  </span>
                </>
              )}
            </div>

            {item.kind !== 'FUNCIONARIO' && (
              <AdmLastAccessLine
                ultimoAcesso={item.ultimoAcesso}
                nowMs={presenceNowMs}
                variant="inline"
              />
            )}

            {item.approvalStatus === 'PENDENCIA_ASSINATURA' &&
              item.review?.motivoPendencia && (
                <p className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1 mt-1 line-clamp-2">
                  <strong>Motivo:</strong> {item.review.motivoPendencia}
                </p>
              )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-flex text-xs font-extrabold text-[#FF6A00] opacity-90 group-hover:opacity-100">
            {isQueueRow ? 'Conferir' : 'Abrir perfil'}
          </span>
          <span className="w-9 h-9 rounded-xl bg-[#FFF0E6] group-hover:bg-[#FF6A00] text-[#FF6A00] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
            <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* ======================== PÁGINA COMPLETA DO PERFIL ======================== */}
      {selectedProfile ? (
        <div className="space-y-4 sm:space-y-5">
          {/* Barra superior da Página do Perfil com aba laranja profissional no canto superior direito */}
          <div className="bg-white border border-[#FFD6BA] rounded-2xl p-3 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={closeProfile}
              className="min-h-[42px] px-3.5 rounded-xl bg-[#FFF4EC] hover:bg-[#FFE6D4] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Voltar para lista de Cadastros</span>
            </button>

            <div className="inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-xl bg-gradient-to-r from-[#FF6A00] to-[#EA580C] text-white shadow-sm">
              {selectedProfile.kind === 'LOJA' ? (
                <Store className="w-4 h-4 shrink-0" />
              ) : selectedProfile.kind === 'ENTREGADOR' ? (
                <Truck className="w-4 h-4 shrink-0" />
              ) : selectedProfile.kind === 'FUNCIONARIO' ? (
                <Briefcase className="w-4 h-4 shrink-0" />
              ) : (
                <User className="w-4 h-4 shrink-0" />
              )}
              <span className="text-xs font-extrabold tracking-wide">
                Ficha #{selectedProfile.id} · {selectedProfile.subRoleLabel}
              </span>
            </div>
          </div>

          {/* Cabeçalho Hero do Perfil */}
          <div className="bg-white border border-[#FFD6BA] rounded-3xl overflow-hidden shadow-sm">
            <div className="bg-gradient-to-r from-[#FF6A00] via-[#FF7A1A] to-[#EA580C] px-4 sm:px-6 py-5 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className="relative shrink-0">
                    {selectedProfile.photoUrl ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            title: `${selectedProfile.nome} — Foto Principal`,
                            dataUrl: selectedProfile.photoUrl!,
                            fileName: `foto_${selectedProfile.id}.jpg`,
                          })
                        }
                        aria-label="Ampliar foto do perfil"
                        className="block rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/80 cursor-pointer hover:opacity-95 transition-opacity"
                      >
                        {renderAvatar(selectedProfile, 'lg')}
                      </button>
                    ) : (
                      renderAvatar(selectedProfile, 'lg')
                    )}
                    {selectedProfile.photoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            title: `${selectedProfile.nome} — Foto Principal`,
                            dataUrl: selectedProfile.photoUrl!,
                            fileName: `foto_${selectedProfile.id}.jpg`,
                          })
                        }
                        aria-label="Ampliar foto do perfil"
                        className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-lg bg-white text-[#FF6A00] shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/85">
                      Perfil Cadastral Completo
                    </p>
                    <h2 className="text-lg sm:text-2xl font-black leading-tight break-words">
                      {selectedProfile.nome}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {renderStatusBadge(selectedProfile)}
                      {selectedProfile.createdAt && (
                        <span className="text-[11px] font-semibold text-white/90">
                          Desde {formatDateTimePt(selectedProfile.createdAt)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {selectedProfile.photoUrl && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          title: `${selectedProfile.nome} — Foto Principal`,
                          dataUrl: selectedProfile.photoUrl!,
                          fileName: `foto_${selectedProfile.id}.jpg`,
                        })
                      }
                      className="h-9 px-3.5 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      Ver foto ampliada
                    </button>
                    {canDeleteClientePhoto && selectedProfile.kind === 'CLIENTE' && (
                      <button
                        type="button"
                        onClick={() =>
                          setDeletePhotoTarget({
                            id: selectedProfile.id,
                            nome: selectedProfile.nome,
                            photoUrl: selectedProfile.photoUrl!,
                          })
                        }
                        disabled={deletePhotoBusy}
                        className="h-9 px-3.5 rounded-xl bg-red-600 hover:bg-red-700 border border-white/25 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors disabled:opacity-60"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Excluir foto do perfil
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Grade de Dados Principais */}
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {selectedProfile.kind !== 'FUNCIONARIO' && (
                  <AdmLastAccessLine
                    ultimoAcesso={selectedProfile.ultimoAcesso}
                    nowMs={presenceNowMs}
                    variant="card"
                  />
                )}
                <div className="bg-[#FFF9F4] rounded-2xl p-3.5 border border-[#FFE5D0]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C24A00]/80">
                    CPF / CNPJ
                  </p>
                  <p className="font-mono-num text-sm font-extrabold text-slate-900 mt-1">
                    {selectedProfile.documento || 'Não informado'}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    E-mail
                  </p>
                  <p className="font-bold text-slate-900 mt-1 break-all">
                    {selectedProfile.email || 'Não informado'}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Telefone / WhatsApp
                  </p>
                  <p className="font-mono-num font-bold text-slate-900 mt-1">
                    {selectedProfile.telefone || 'Não informado'}
                  </p>
                </div>

                {selectedProfile.subtitulo && (
                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {selectedProfile.kind === 'LOJA'
                        ? 'Proprietário / Representante'
                        : 'Detalhe do Cargo'}
                    </p>
                    <p className="font-bold text-slate-900 mt-1">
                      {selectedProfile.subtitulo}
                    </p>
                  </div>
                )}

                {(selectedProfile.loja?.chavePix ||
                  selectedProfile.entregador?.pix ||
                  selectedProfile.socio?.chavePix) && (
                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Chave PIX
                    </p>
                    <p className="font-mono-num font-bold text-slate-900 mt-1 break-all">
                      {selectedProfile.loja?.chavePix ||
                        selectedProfile.entregador?.pix ||
                        selectedProfile.socio?.chavePix}
                    </p>
                  </div>
                )}

                {selectedProfile.kind === 'CLIENTE' && selectedProfile.cliente && (
                  <div className="bg-emerald-50/70 rounded-2xl p-3.5 border border-emerald-200/80">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      Saldo BTMFood
                    </p>
                    <p className="font-mono-num text-sm font-extrabold text-emerald-700 mt-1">
                      {formatBRL(
                        selectedProfile.cliente.saldoBTM ??
                          Number(selectedProfile.cliente.saldoCreditos || 0)
                      )}
                    </p>
                  </div>
                )}

                {selectedProfile.kind === 'LOJA' && selectedProfile.loja && (
                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Entrega / Comissão
                    </p>
                    <p className="font-bold text-slate-900 mt-1">
                      {selectedProfile.loja.usaEntregadorProprio
                        ? 'Entregador Próprio'
                        : 'Entregador BTMFood'}{' '}
                      · {selectedProfile.loja.comissaoPct || '5'}%
                    </p>
                  </div>
                )}

                {selectedProfile.kind === 'ENTREGADOR' &&
                  selectedProfile.entregador && (
                    <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Veículo / Status Atual
                      </p>
                      <p className="font-bold text-slate-900 mt-1">
                        {getDriverVehicleDisplayLabel(
                          selectedProfile.entregador.tipoVeiculo,
                          selectedProfile.entregador.veiculo
                        )}{' '}
                        · {selectedProfile.entregador.status}
                      </p>
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Endereço e Localização */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 space-y-3 shadow-xs">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </span>
              Endereço e Localização
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="sm:col-span-2 bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Endereço completo
                </p>
                <p className="font-bold text-slate-900 mt-1">
                  {selectedProfile.endereco || 'Não informado'}
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Cidade / Estado
                </p>
                <p className="font-bold text-slate-900 mt-1">
                  {selectedProfile.cidade
                    ? `${selectedProfile.cidade}${
                        selectedProfile.estado ? ` - ${selectedProfile.estado}` : ''
                      }`
                    : 'Não informado'}
                </p>
              </div>
            </div>

            {/* Endereços salvos do Cliente */}
            {selectedProfile.kind === 'CLIENTE' &&
              selectedProfile.cliente?.enderecosSalvos &&
              selectedProfile.cliente.enderecosSalvos.length > 0 && (
                <div className="pt-1 space-y-2">
                  <p className="text-[11px] font-extrabold text-slate-600">
                    Endereços salvos ({selectedProfile.cliente.enderecosSalvos.length}):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProfile.cliente.enderecosSalvos.map((addr) => (
                      <div
                        key={addr.id}
                        className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-[11px]"
                      >
                        <p className="font-extrabold text-slate-800">
                          {addr.apelido || addr.tipo || 'Endereço'}
                        </p>
                        <p className="text-slate-600 mt-0.5">{addr.endereco}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Permissões de Funcionário */}
            {selectedProfile.kind === 'FUNCIONARIO' && (
              <div className="pt-1 space-y-2">
                <p className="text-[11px] font-extrabold text-slate-600 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#FF6A00]" />
                  Permissões liberadas no ADM:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProfile.colaborador?.isAdmin ? (
                    <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-[#C24A00] border border-orange-200 text-[11px] font-extrabold">
                      Acesso Total (Administrador)
                    </span>
                  ) : (
                    (
                      selectedProfile.colaborador?.permissoes ??
                      selectedProfile.socio?.permissoes ??
                      []
                    ).map((perm) => (
                      <span
                        key={perm}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold"
                      >
                        {perm}
                      </span>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Documentos Assinados e Fotos */}
          {selectedDocuments.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 space-y-3.5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center">
                    <Camera className="w-4 h-4" />
                  </span>
                  Fotos e Documentos Assinados
                </h4>
                {selectedProfile.review?.submittedAt && (
                  <span className="text-[11px] font-semibold text-slate-500">
                    Último envio:{' '}
                    {formatDateTimePt(
                      selectedProfile.review.reenviadoEm ||
                        selectedProfile.review.submittedAt
                    )}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {selectedDocuments.map((docItem) => {
                  const hasFile = Boolean(docItem.dataUrl);
                  const isPdf = isPdfDataUrl(docItem.dataUrl);
                  return (
                    <div
                      key={docItem.id}
                      className={`rounded-2xl border p-3.5 flex flex-col justify-between gap-3 ${
                        hasFile
                          ? 'border-slate-200 bg-slate-50/70'
                          : 'border-dashed border-amber-300 bg-amber-50/50'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-extrabold text-slate-900">
                            {docItem.label}
                          </span>
                          {hasFile ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold shrink-0">
                              Enviado
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold shrink-0">
                              Pendente
                            </span>
                          )}
                        </div>

                        {hasFile ? (
                          isPdf ? (
                            <button
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  title: `${selectedProfile.nome} — ${docItem.label}`,
                                  dataUrl: docItem.dataUrl!,
                                  fileName: docItem.fileName,
                                })
                              }
                              className="w-full h-36 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center gap-2 hover:border-[#FF6A00] transition-colors cursor-pointer"
                            >
                              <FileText className="w-9 h-9 text-[#FF6A00]" />
                              <span className="text-[11px] font-extrabold text-slate-700 px-2 truncate max-w-full">
                                {docItem.fileName}
                              </span>
                              <span className="text-[10px] font-bold text-[#FF6A00]">
                                Toque para abrir PDF
                              </span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  title: `${selectedProfile.nome} — ${docItem.label}`,
                                  dataUrl: docItem.dataUrl!,
                                  fileName: docItem.fileName,
                                })
                              }
                              className="w-full h-36 rounded-xl overflow-hidden bg-white border border-slate-200 relative group cursor-pointer"
                            >
                              <img
                                src={docItem.dataUrl}
                                alt={docItem.label}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              />
                              <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold inline-flex items-center gap-1">
                                <ZoomIn className="w-3 h-3" />
                                Ampliar
                              </span>
                            </button>
                          )
                        ) : (
                          <div className="w-full h-24 rounded-xl bg-white/80 border border-dashed border-amber-200 flex items-center justify-center text-center px-3">
                            <p className="text-[11px] text-amber-800 font-medium">
                              Documento ainda não anexado neste cadastro.
                            </p>
                          </div>
                        )}
                      </div>

                      {hasFile && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                title: `${selectedProfile.nome} — ${docItem.label}`,
                                dataUrl: docItem.dataUrl!,
                                fileName: docItem.fileName,
                              })
                            }
                            className="flex-1 min-h-[38px] rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Visualizar
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              downloadDataUrlFile(docItem.dataUrl!, docItem.fileName)
                            }
                            className="min-h-[38px] px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Baixar
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Painel de Decisão do ADM (para Loja e Entregador) */}
          {(selectedProfile.kind === 'LOJA' ||
            selectedProfile.kind === 'ENTREGADOR') && (
            <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-4 sm:p-5 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </span>
                    Conferência e Decisão do ADM
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Se todos os dados e documentos assinados estiverem corretos, aprove o cadastro. Caso falte algo ou esteja ilegível, escreva o motivo abaixo para aguardar um novo envio.
                  </p>
                </div>
                {renderStatusBadge(selectedProfile)}
              </div>

              {selectedProfile.review?.reviewedAt && (
                <p className="text-[11px] text-slate-500">
                  Última análise por{' '}
                  <strong>{selectedProfile.review.reviewedBy || 'ADM'}</strong> em{' '}
                  {formatDateTimePt(selectedProfile.review.reviewedAt)}.
                </p>
              )}

              {selectedProfile.approvalStatus === 'PENDENCIA_ASSINATURA' &&
                selectedProfile.review?.motivoPendencia && (
                  <div className="rounded-2xl bg-red-50 border border-red-200 p-3.5 text-xs text-red-800">
                    <p className="font-extrabold">
                      Pendência atual (aguardando novo envio do parceiro):
                    </p>
                    <p className="mt-0.5">{selectedProfile.review.motivoPendencia}</p>
                  </div>
                )}

              <div className="space-y-2">
                <label className="block text-xs font-extrabold text-slate-800">
                  Mensagem / Motivo em caso de recusa ou solicitação de correção:
                </label>
                <textarea
                  rows={3}
                  value={motivoInput}
                  onChange={(e) => setMotivoInput(e.target.value)}
                  placeholder="Ex.: O termo assinado está ilegível na parte da assinatura. Por favor, tire uma foto nítida ou reenvie o PDF assinado junto com o RG..."
                  className="w-full rounded-2xl border border-slate-200 p-3.5 text-xs text-slate-900 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 resize-none"
                />
                <div className="flex flex-wrap gap-1.5">
                  {MOTIVO_SUGESTOES.map((sug, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMotivoInput(sug)}
                      className="text-[10px] font-bold px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-[#C24A00] text-slate-600 transition-colors cursor-pointer text-left"
                    >
                      + {sug.slice(0, 52)}...
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={decisionBusy}
                  onClick={() =>
                    void handleDecision(
                      selectedProfile.kind as SignatureReviewPortal,
                      selectedProfile.id,
                      'APROVADO',
                      selectedProfile.nome
                    )
                  }
                  className="min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {decisionBusy ? 'Salvando...' : 'Aprovar Cadastro (Liberar Acesso)'}
                </button>

                <button
                  type="button"
                  disabled={decisionBusy}
                  onClick={() =>
                    void handleDecision(
                      selectedProfile.kind as SignatureReviewPortal,
                      selectedProfile.id,
                      'PENDENCIA_ASSINATURA',
                      selectedProfile.nome
                    )
                  }
                  className="min-h-[44px] px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-xs"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  Recusar com Motivo (Aguardar Novo Envio)
                </button>

                {selectedProfile.approvalStatus !== 'EM_ANALISE' && (
                  <button
                    type="button"
                    disabled={decisionBusy}
                    onClick={() =>
                      void handleDecision(
                        selectedProfile.kind as SignatureReviewPortal,
                        selectedProfile.id,
                        'EM_ANALISE',
                        selectedProfile.nome
                      )
                    }
                    className="min-h-[44px] px-3.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Clock className="w-4 h-4 shrink-0" />
                    Voltar para Em análise
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ======================== LISTA DE CADASTROS ======================== */
        <>
          {/* Cabeçalho Executivo com Aba Laranja Profissional no Canto Superior Direito */}
          <div className="bg-white border border-[#FFD6BA] rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#FF6A00] to-[#EA580C] text-white flex items-center justify-center shadow-sm shrink-0">
                <IdCard className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                  Cadastros
                </h1>
                <p className="text-xs text-slate-600">
                  Pesquise por CPF/CNPJ ou clique em qualquer pessoa ou loja na lista para abrir a página completa do perfil.
                </p>
              </div>
            </div>

            {/* Aba Laranja no Canto Superior Direito */}
            <div className="flex items-center gap-1.5 bg-gradient-to-r from-[#FF6A00] to-[#EA580C] p-1.5 rounded-2xl shadow-sm self-stretch lg:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setMainView('LISTA')}
                className={`flex-1 lg:flex-none min-h-[40px] sm:h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  mainView === 'LISTA'
                    ? 'bg-white text-[#FF6A00] shadow-xs'
                    : 'text-white/95 hover:bg-white/15'
                }`}
              >
                <IdCard className="w-3.5 h-3.5 shrink-0" />
                <span>Lista ({allProfiles.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setMainView('FILA')}
                className={`flex-1 lg:flex-none min-h-[40px] sm:h-9 px-3.5 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                  mainView === 'FILA'
                    ? 'bg-white text-[#FF6A00] shadow-xs'
                    : 'text-white/95 hover:bg-white/15'
                }`}
              >
                <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                <span>Fila</span>
                {totalQueueCount > 0 && (
                  <span
                    className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black inline-flex items-center justify-center ${
                      mainView === 'FILA'
                        ? 'bg-[#FF6A00] text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {totalQueueCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => void Promise.all([loadReviews(), onRefreshBootstrap()])}
                disabled={loadingReviews}
                title="Atualizar cadastros e fila"
                aria-label="Atualizar cadastros e fila"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loadingReviews ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Alerta Rápido se houver cadastros pendentes enquanto estiver na Lista Geral */}
          {mainView === 'LISTA' && queueEmAnalise.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQueueTab('EM_ANALISE');
                setMainView('FILA');
              }}
              className="w-full text-left bg-amber-50 hover:bg-amber-100/80 border-2 border-amber-300 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 transition-colors cursor-pointer shadow-xs"
            >
              <div className="flex items-center gap-2.5 text-xs text-amber-950 font-bold min-w-0">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                <span>
                  <strong>{queueEmAnalise.length} cadastro(s)</strong> de loja ou entregador na fila aguardando conferência manual.
                </span>
              </div>
              <span className="h-8 px-3 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold inline-flex items-center gap-1 shrink-0">
                Abrir fila
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </button>
          )}

          {/* ======================== VISÃO: FILA DE APROVAÇÃO ======================== */}
          {mainView === 'FILA' ? (
            <div className="bg-white border border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs">
              <div className="bg-gradient-to-r from-[#FFF6EE] to-white px-4 py-3.5 border-b border-[#FFE5D0] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm font-extrabold text-slate-900">
                      Fila de Aprovação — Lojas e Entregadores
                    </h2>
                    <p className="text-[11px] text-slate-600">
                      Clique em qualquer cadastro da lista para abrir o perfil, conferir os documentos assinados e aprovar ou solicitar correção.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setQueueTab('EM_ANALISE')}
                    className={`flex-1 sm:flex-none min-h-[40px] sm:h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      queueTab === 'EM_ANALISE'
                        ? 'bg-[#FF6A00] text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    Na fila ({queueEmAnalise.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setQueueTab('PENDENCIA_ASSINATURA')}
                    className={`flex-1 sm:flex-none min-h-[40px] sm:h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      queueTab === 'PENDENCIA_ASSINATURA'
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Aguardando reenvio ({queuePendencia.length})
                  </button>
                </div>
              </div>

              {loadingReviews ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  Carregando fila de aprovação...
                </div>
              ) : activeQueueList.length === 0 ? (
                <div className="p-8 text-center space-y-1.5">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <p className="text-xs font-extrabold text-slate-800">
                    {queueTab === 'EM_ANALISE'
                      ? 'Nenhum cadastro pendente na fila no momento.'
                      : 'Nenhum cadastro aguardando reenvio de documentos.'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {queueTab === 'EM_ANALISE'
                      ? 'Assim que uma nova loja ou entregador se cadastrar ou reenviar documentos, aparecerá automaticamente aqui.'
                      : 'Quando você recusar um cadastro com motivo, ele ficará listado aqui até o parceiro enviar novos documentos.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-orange-100/80">
                  {activeQueueList.map((item) => renderProfileRow(item, true))}
                </div>
              )}
            </div>
          ) : (
            /* ======================== VISÃO: LISTA GERAL DE CADASTROS ======================== */
            <div className="bg-white border border-[#FFD6BA] rounded-3xl overflow-hidden shadow-xs">
              <div className="p-4 space-y-3 border-b border-[#FFE5D0] bg-gradient-to-b from-[#FFF9F4] to-white">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#FF6A00] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por CPF, CNPJ, nome, e-mail ou cidade..."
                    className="w-full h-11 pl-10 pr-10 rounded-2xl border border-[#FFD6BA] bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                      aria-label="Limpar busca"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  {(
                    [
                      { id: 'TODOS', label: 'Todos', icon: <IdCard className="w-3.5 h-3.5" /> },
                      { id: 'CLIENTE', label: 'Clientes', icon: <User className="w-3.5 h-3.5" /> },
                      { id: 'LOJA', label: 'Lojas', icon: <Store className="w-3.5 h-3.5" /> },
                      { id: 'ENTREGADOR', label: 'Entregadores', icon: <Truck className="w-3.5 h-3.5" /> },
                      {
                        id: 'FUNCIONARIO',
                        label: 'Funcionários',
                        icon: <UserCheck className="w-3.5 h-3.5" />,
                      },
                    ] as Array<{ id: CadastroFilterKind; label: string; icon: React.ReactNode }>
                  ).map((f) => {
                    const active = kindFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setKindFilter(f.id)}
                        className={`min-h-[38px] sm:h-8 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#FF6A00] text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:border-[#FFD6BA] hover:bg-[#FFF8F3]'
                        }`}
                      >
                        {f.icon}
                        <span>{f.label}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] leading-none ${
                            active ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {countsByKind[f.id]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-0.5 flex flex-wrap items-center justify-between gap-2">
                  <AdmLastAccessControls
                    sortMode={accessSortMode}
                    onSortChange={setAccessSortMode}
                    filterMode={accessFilterMode}
                    onFilterChange={setAccessFilterMode}
                  />
                  {(accessFilterMode !== 'TODOS' || accessSortMode !== 'PADRAO') && (
                    <button
                      type="button"
                      onClick={() => {
                        setAccessFilterMode('TODOS');
                        setAccessSortMode('PADRAO');
                      }}
                      className="text-[11px] font-extrabold text-[#FF6A00] hover:underline cursor-pointer"
                    >
                      Limpar filtro de acesso
                    </button>
                  )}
                </div>
              </div>

              {/* Lista Vertical Clicável */}
              <div className="divide-y divide-orange-100/80">
                {filteredProfiles.length === 0 ? (
                  <div className="p-10 text-center space-y-1.5">
                    <Search className="w-7 h-7 text-slate-300 mx-auto" />
                    <p className="text-xs font-extrabold text-slate-700">
                      Nenhum cadastro encontrado para esta busca.
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Verifique o CPF/CNPJ digitado ou limpe o filtro de categoria.
                    </p>
                  </div>
                ) : (
                  filteredProfiles.map((item) => renderProfileRow(item, false))
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* ======================== LIGHTBOX DE VISUALIZAÇÃO DE DOCUMENTO / FOTO ======================== */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[94dvh] sm:max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-4 py-3 flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold truncate">{lightbox.title}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    downloadDataUrlFile(lightbox.dataUrl, lightbox.fileName)
                  }
                  className="h-8 px-3 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Baixar
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="h-8 px-3 rounded-lg bg-white text-[#FF6A00] text-xs font-extrabold cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
            <div className="p-4 overflow-auto flex-1 bg-slate-100 flex items-center justify-center">
              {isPdfDataUrl(lightbox.dataUrl) ? (
                <iframe
                  src={lightbox.dataUrl}
                  title={lightbox.title}
                  className="w-full h-[75vh] rounded-xl border border-slate-200 bg-white"
                />
              ) : (
                <img
                  src={lightbox.dataUrl}
                  alt={lightbox.title}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl border border-slate-200 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
      {/* ======================== MODAL DE CONFIRMAÇÃO — EXCLUIR FOTO DO CLIENTE ======================== */}
      {deletePhotoTarget && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !deletePhotoBusy && setDeletePhotoTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-client-photo-title"
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#FF6A00] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Trash2 className="w-4 h-4 shrink-0" />
                <h3
                  id="delete-client-photo-title"
                  className="text-sm font-extrabold truncate"
                >
                  Excluir a foto de perfil deste cliente?
                </h3>
              </div>
              <button
                type="button"
                disabled={deletePhotoBusy}
                onClick={() => setDeletePhotoTarget(null)}
                aria-label="Fechar"
                className="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA]">
                <ClienteAvatar
                  src={deletePhotoTarget.photoUrl}
                  name={deletePhotoTarget.nome}
                  size="md"
                  shape="rounded"
                  ring="orange"
                />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-900 truncate">
                    {deletePhotoTarget.nome}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Cliente #{deletePhotoTarget.id}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                A foto será removida do cadastro. O cliente passará a aparecer com as
                iniciais no fundo laranja e poderá colocar outra foto depois normalmente.
                A conta e os demais dados não serão excluídos.
              </p>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={deletePhotoBusy}
                  onClick={() => setDeletePhotoTarget(null)}
                  className="h-9 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={deletePhotoBusy}
                  onClick={() => void handleConfirmDeleteClientePhoto()}
                  className="h-9 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  {deletePhotoBusy ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Excluindo...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-3.5 h-3.5" />
                      Excluir foto
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
