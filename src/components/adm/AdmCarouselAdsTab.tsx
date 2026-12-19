import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Images,
  Link2,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { BootstrapData } from '../../types/btm.ts';
import {
  BUILTIN_CAROUSEL_IMAGES,
  CAROUSEL_ADS_CONFIG_KEY,
  CAROUSEL_IMG_KEY_PREFIX,
  type CarouselAdConfigItem,
  DEFAULT_CAROUSEL_ADS,
  type ResolvedCarouselAd,
  compressCarouselImageFile,
  resolveCarouselAdsFromConfigs,
  saveCarouselAdsCache,
  toFoodCarouselSlides,
} from '../../lib/carousel-ads.ts';

export interface AdmCarouselAdsTabProps {
  data: BootstrapData;
  isWorking: boolean;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  runAdmCall: <T>(fn: () => Promise<T>, okMsg: string) => Promise<T | null>;
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

type ImageSourceMode = 'UPLOAD' | 'URL' | 'GALLERY';

function buildSlugId(prefix: string): string {
  const clean = prefix
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24);
  const rand = Math.random().toString(36).slice(2, 7);
  return `${clean || 'ad'}-${Date.now().toString(36).slice(-4)}${rand}`;
}

function serializeItems(ads: ResolvedCarouselAd[]): CarouselAdConfigItem[] {
  return ads.map((ad, idx) => ({
    id: ad.id,
    name: ad.name,
    subtitle: ad.subtitle,
    alt: ad.alt,
    image: ad.image,
    imageConfigKey: ad.imageConfigKey,
    fallbackGradient: ad.fallbackGradient,
    objectPosition: ad.objectPosition,
    ativo: ad.ativo,
    isBuiltin: ad.isBuiltin,
    order: idx,
    createdAt: ad.createdAt,
  }));
}

export const AdmCarouselAdsTab: React.FC<AdmCarouselAdsTabProps> = ({
  data,
  isWorking,
  apiFetch,
  runAdmCall,
  onNotify,
}) => {
  const ads = useMemo(
    () => resolveCarouselAdsFromConfigs(data.configuracoes),
    [data.configuracoes]
  );

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageMode, setImageMode] = useState<ImageSourceMode>('UPLOAD');
  const [uploadedDataUrl, setUploadedDataUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedBuiltinKey, setSelectedBuiltinKey] = useState<string>('bebidas');
  const [ativo, setAtivo] = useState(true);
  const [compressing, setCompressing] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const metrics = useMemo(() => {
    const total = ads.length;
    const active = ads.filter((a) => a.ativo).length;
    const paused = total - active;
    const presentIds = new Set(ads.map((a) => a.id));
    const missingBuiltins = DEFAULT_CAROUSEL_ADS.filter(
      (d) => !presentIds.has(d.id)
    );
    return { total, active, paused, missingBuiltins };
  }, [ads]);

  const previewImageSrc = useMemo(() => {
    if (imageMode === 'UPLOAD') return uploadedDataUrl;
    if (imageMode === 'URL') return imageUrl.trim();
    return BUILTIN_CAROUSEL_IMAGES[selectedBuiltinKey] ?? '';
  }, [imageMode, uploadedDataUrl, imageUrl, selectedBuiltinKey]);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSubtitle('');
    setImageMode('UPLOAD');
    setUploadedDataUrl('');
    setImageUrl('');
    setSelectedBuiltinKey('bebidas');
    setAtivo(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const persistAds = async (
    nextAds: ResolvedCarouselAd[],
    extraConfigItems: Array<{ chave: string; valor: string }>,
    okMsg: string
  ): Promise<boolean> => {
    const serialized = serializeItems(nextAds);
    const items: Array<{ chave: string; valor: string }> = [
      ...extraConfigItems,
      {
        chave: CAROUSEL_ADS_CONFIG_KEY,
        valor: JSON.stringify(serialized),
      },
    ];

    const res = await runAdmCall(
      () =>
        apiFetch('/api/configuracoes', {
          method: 'POST',
          body: JSON.stringify({ items }),
        }),
      okMsg
    );

    if (res) {
      saveCarouselAdsCache(toFoodCarouselSlides(nextAds));
      return true;
    }
    return false;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCompressing(true);
    try {
      const compressed = await compressCarouselImageFile(file);
      setUploadedDataUrl(compressed);
      setImageMode('UPLOAD');
      onNotify('ok', 'Imagem preparada em alta qualidade para o carrossel.');
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Erro ao processar a imagem.';
      onNotify('err', msg);
    } finally {
      setCompressing(false);
    }
  };

  const handleStartEdit = (ad: ResolvedCarouselAd) => {
    setEditingId(ad.id);
    setName(ad.name);
    setSubtitle(ad.subtitle);
    setAtivo(ad.ativo);
    setConfirmDeleteId(null);

    if (ad.image.startsWith('builtin:')) {
      const key = ad.image.slice('builtin:'.length);
      setImageMode('GALLERY');
      setSelectedBuiltinKey(
        BUILTIN_CAROUSEL_IMAGES[key] ? key : 'bebidas'
      );
      setUploadedDataUrl('');
      setImageUrl('');
    } else if (ad.imageConfigKey && ad.resolvedImage) {
      setImageMode('UPLOAD');
      setUploadedDataUrl(ad.resolvedImage);
      setImageUrl('');
    } else if (ad.image.startsWith('data:')) {
      setImageMode('UPLOAD');
      setUploadedDataUrl(ad.image);
      setImageUrl('');
    } else {
      setImageMode('URL');
      setImageUrl(ad.resolvedImage || ad.image);
      setUploadedDataUrl('');
    }

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanSubtitle = subtitle.trim();

    if (cleanName.length < 2) {
      onNotify('err', 'Informe o título da publicidade (mínimo 2 caracteres).');
      return;
    }

    let imageValue = '';
    let imageConfigKey: string | undefined = undefined;
    let resolvedImage = '';
    const extraItems: Array<{ chave: string; valor: string }> = [];

    const existingAd = editingId
      ? ads.find((a) => a.id === editingId) ?? null
      : null;
    const targetId = existingAd ? existingAd.id : buildSlugId(cleanName);

    if (imageMode === 'UPLOAD') {
      if (!uploadedDataUrl) {
        onNotify('err', 'Envie uma foto ou escolha outro modo de imagem.');
        return;
      }
      const key =
        existingAd?.imageConfigKey || `${CAROUSEL_IMG_KEY_PREFIX}${targetId}`;
      imageConfigKey = key;
      imageValue = '';
      resolvedImage = uploadedDataUrl;
      extraItems.push({ chave: key, valor: uploadedDataUrl });
    } else if (imageMode === 'URL') {
      const cleanUrl = imageUrl.trim();
      if (!cleanUrl || !/^https?:\/\/|^\//i.test(cleanUrl)) {
        onNotify(
          'err',
          'Informe um link de imagem válido começando com https://.'
        );
        return;
      }
      imageValue = cleanUrl;
      resolvedImage = cleanUrl;
      if (existingAd?.imageConfigKey) {
        extraItems.push({ chave: existingAd.imageConfigKey, valor: '' });
      }
    } else {
      const builtinSrc = BUILTIN_CAROUSEL_IMAGES[selectedBuiltinKey];
      if (!builtinSrc) {
        onNotify('err', 'Selecione uma arte oficial da galeria.');
        return;
      }
      imageValue = `builtin:${selectedBuiltinKey}`;
      resolvedImage = builtinSrc;
      if (existingAd?.imageConfigKey) {
        extraItems.push({ chave: existingAd.imageConfigKey, valor: '' });
      }
    }

    const nextItem: ResolvedCarouselAd = {
      id: targetId,
      name: cleanName,
      subtitle: cleanSubtitle,
      alt: `Publicidade ${cleanName} no BTMFood`,
      image: imageValue,
      imageConfigKey,
      fallbackGradient:
        existingAd?.fallbackGradient ||
        'from-[#2a1508] via-[#5c260a] to-[#120b07]',
      objectPosition: existingAd?.objectPosition,
      ativo,
      isBuiltin: existingAd?.isBuiltin ?? false,
      order: existingAd ? existingAd.order : ads.length,
      createdAt: existingAd?.createdAt || new Date().toISOString(),
      resolvedImage,
      resolvedAlt: `Publicidade ${cleanName} no BTMFood`,
      resolvedGradient:
        existingAd?.resolvedGradient ||
        'from-[#2a1508] via-[#5c260a] to-[#120b07]',
    };

    const nextList = existingAd
      ? ads.map((a) => (a.id === existingAd.id ? nextItem : a))
      : [...ads, nextItem];

    const ok = await persistAds(
      nextList,
      extraItems,
      existingAd
        ? `Publicidade "${cleanName}" atualizada no carrossel!`
        : `Publicidade "${cleanName}" adicionada ao carrossel do cliente!`
    );

    if (ok) {
      resetForm();
    }
  };

  const handleToggleActive = async (ad: ResolvedCarouselAd) => {
    const nextAtivo = !ad.ativo;
    const nextList = ads.map((a) =>
      a.id === ad.id ? { ...a, ativo: nextAtivo } : a
    );
    await persistAds(
      nextList,
      [],
      nextAtivo
        ? `Publicidade "${ad.name}" ativada no carrossel!`
        : `Publicidade "${ad.name}" ocultada do carrossel.`
    );
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= ads.length) return;
    const nextList = [...ads];
    const [moved] = nextList.splice(index, 1);
    nextList.splice(targetIdx, 0, moved);
    await persistAds(
      nextList,
      [],
      `Ordem de "${moved.name}" atualizada no carrossel.`
    );
  };

  const handleDelete = async (ad: ResolvedCarouselAd) => {
    const nextList = ads.filter((a) => a.id !== ad.id);
    const extraItems = ad.imageConfigKey
      ? [{ chave: ad.imageConfigKey, valor: '' }]
      : [];
    const ok = await persistAds(
      nextList,
      extraItems,
      `Publicidade "${ad.name}" removida do carrossel.`
    );
    if (ok) {
      setConfirmDeleteId(null);
      if (editingId === ad.id) {
        resetForm();
      }
    }
  };

  const handleRestoreMissingDefaults = async () => {
    if (metrics.missingBuiltins.length === 0) return;
    const restored: ResolvedCarouselAd[] = metrics.missingBuiltins.map(
      (def, idx) => {
        const key = def.image.startsWith('builtin:')
          ? def.image.slice('builtin:'.length)
          : def.id;
        return {
          ...def,
          ativo: true,
          order: ads.length + idx,
          resolvedImage: BUILTIN_CAROUSEL_IMAGES[key] ?? '',
          resolvedAlt: def.alt || `Publicidade ${def.name} no BTMFood`,
          resolvedGradient:
            def.fallbackGradient || 'from-[#2a1508] via-[#5c260a] to-[#120b07]',
        };
      }
    );
    await persistAds(
      [...ads, ...restored],
      [],
      `${restored.length} publicidade(s) padrão restaurada(s) no carrossel!`
    );
  };

  return (
    <div className="space-y-5">
      {/* Cabeçalho Executivo */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FF6A00] text-white flex items-center justify-center shadow-xs shrink-0">
            <Images className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 leading-tight">
              Carrossel de Publicidade (App Cliente)
            </h1>
            <p className="text-xs text-slate-600">
              Adicione novas artes, edite textos, oculte ou remova qualquer
              publicidade exibida no carrossel do cliente.
            </p>
          </div>
        </div>

        {metrics.missingBuiltins.length > 0 && (
          <button
            type="button"
            disabled={isWorking}
            onClick={() => void handleRestoreMissingDefaults()}
            className="h-9 px-3.5 rounded-lg bg-[#FFF0E6] hover:bg-[#FFE2CC] border border-[#FFD6BA] text-[#CC5500] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar {metrics.missingBuiltins.length} padrão(ões) removido(s)
          </button>
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Total no Carrossel
          </p>
          <p className="mt-1 text-2xl font-extrabold font-mono-num text-slate-900">
            {metrics.total}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Publicidades cadastradas
          </p>
        </div>

        <div className="bg-white border border-emerald-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
            No Ar Agora
          </p>
          <p className="mt-1 text-2xl font-extrabold font-mono-num text-emerald-700">
            {metrics.active}
          </p>
          <p className="text-[11px] text-emerald-700/80 mt-0.5">
            Visíveis no App Cliente
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Ocultas / Pausadas
          </p>
          <p className="mt-1 text-2xl font-extrabold font-mono-num text-slate-700">
            {metrics.paused}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Fora de exibição
          </p>
        </div>
      </div>

      {/* Formulário de Adicionar / Editar Publicidade */}
      <form
        onSubmit={(e) => void handleSubmitForm(e)}
        className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs"
      >
        <div className="px-4 py-3 bg-[#FFF6EE] border-b border-[#FFD6BA] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {editingId ? (
              <Pencil className="w-4 h-4 text-[#FF6A00]" />
            ) : (
              <Plus className="w-4 h-4 text-[#FF6A00]" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {editingId
                ? 'Editar Publicidade do Carrossel'
                : 'Colocar Nova Publicidade no Carrossel'}
            </h2>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="h-7 px-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Cancelar edição
            </button>
          )}
        </div>

        <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Campos do formulário */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-8">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Título da Publicidade *
                </label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="Ex: Bebidas, Coxinha, Churrasquinho, Promoção..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Status inicial
                </label>
                <select
                  value={ativo ? 'ATIVO' : 'OCULTO'}
                  onChange={(e) => setAtivo(e.target.value === 'ATIVO')}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF6A00]"
                >
                  <option value="ATIVO">Ativa (no ar)</option>
                  <option value="OCULTO">Oculta (rascunho)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Texto / Chamada promocional
              </label>
              <textarea
                rows={2}
                maxLength={180}
                placeholder="Ex: Espetinhos na brasa suculentos de carne, frango e queijo coalho entregues quentinhos."
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/15 resize-none"
              />
            </div>

            {/* Seletor de origem da imagem */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-slate-700">
                Imagem da Publicidade *
              </label>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setImageMode('UPLOAD')}
                  className={`h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    imageMode === 'UPLOAD'
                      ? 'bg-[#FF6A00] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Enviar foto
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('URL')}
                  className={`h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    imageMode === 'URL'
                      ? 'bg-[#FF6A00] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Link (URL)
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('GALLERY')}
                  className={`h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    imageMode === 'GALLERY'
                      ? 'bg-[#FF6A00] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-[#FFF0E6] hover:text-[#FF6A00]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Galeria BTMFood
                </button>
              </div>

              {imageMode === 'UPLOAD' && (
                <div className="rounded-xl border border-dashed border-[#FFB885] bg-[#FFF8F3] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-600">
                    <p className="font-bold text-slate-800">
                      {uploadedDataUrl
                        ? 'Foto selecionada e pronta para publicar'
                        : 'Escolha uma imagem do celular ou computador'}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Formato horizontal (16:9) fica perfeito. Otimização automática.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => void handleFileChange(e)}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={compressing}
                      onClick={() => fileInputRef.current?.click()}
                      className="h-9 px-3.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {compressing
                        ? 'Processando...'
                        : uploadedDataUrl
                        ? 'Trocar foto'
                        : 'Escolher foto'}
                    </button>
                  </div>
                </div>
              )}

              {imageMode === 'URL' && (
                <input
                  type="url"
                  placeholder="https://exemplo.com/imagem-publicidade.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-[#FF6A00]"
                />
              )}

              {imageMode === 'GALLERY' && (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {DEFAULT_CAROUSEL_ADS.map((item) => {
                    const key = item.image.replace('builtin:', '');
                    const src = BUILTIN_CAROUSEL_IMAGES[key];
                    const selected = selectedBuiltinKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setSelectedBuiltinKey(key);
                          if (!name.trim()) setName(item.name);
                          if (!subtitle.trim()) setSubtitle(item.subtitle);
                        }}
                        className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          selected
                            ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/30'
                            : 'border-slate-200 hover:border-[#FFB885]'
                        }`}
                        title={item.name}
                      >
                        <img
                          src={src}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 py-1">
                          <span className="block text-[9px] font-bold text-white truncate">
                            {item.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Salva direto no Firestore e atualiza o carrossel do App Cliente.
              </p>
              <button
                type="submit"
                disabled={isWorking || compressing}
                className="h-10 px-5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-xs cursor-pointer transition-colors"
              >
                {editingId ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Salvar Alterações
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    Adicionar ao Carrossel
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview ao vivo 16:9 */}
          <div className="lg:col-span-5 flex flex-col">
            <p className="text-xs font-bold text-slate-700 mb-1.5">
              Pré-visualização no App Cliente
            </p>
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-neutral-950 border border-slate-200 shadow-sm flex flex-col justify-end">
              {previewImageSrc ? (
                <img
                  src={previewImageSrc}
                  alt={name || 'Prévia da publicidade'}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 gap-2 bg-gradient-to-br from-[#2a1508] via-[#5c260a] to-[#120b07]">
                  <ImageIcon className="w-8 h-8" />
                  <span className="text-[11px] font-semibold">
                    Selecione ou envie uma imagem
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />
              <div className="relative z-10 p-4 space-y-1">
                <p className="text-[10px] font-semibold text-white/80">
                  BTM Food · Sabores da sua região na sua mesa
                </p>
                <p className="text-lg font-extrabold text-white leading-tight truncate">
                  {name.trim() || 'Título da Publicidade'}
                </p>
                <p className="text-[11px] text-white/85 line-clamp-2 leading-snug">
                  {subtitle.trim() ||
                    'A chamada da sua publicidade aparecerá aqui sobre a foto.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Lista de Publicidades Cadastradas */}
      <div className="bg-white border border-[#FFD6BA] rounded-xl overflow-hidden shadow-xs">
        <div className="px-4 py-3 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5">
            <Images className="w-4 h-4" />
            Publicidades no Carrossel ({ads.length})
          </h3>
          <span className="text-[11px] font-semibold text-white/90">
            Use as setas para ordenar ou clique em Tirar/Excluir
          </span>
        </div>

        {ads.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto">
              <Images className="w-6 h-6" />
            </div>
            <p className="text-sm font-extrabold text-slate-800">
              Nenhuma publicidade no carrossel
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              O carrossel está vazio no App Cliente. Adicione uma nova
              publicidade acima ou restaure as artes oficiais.
            </p>
            <button
              type="button"
              disabled={isWorking}
              onClick={() => void handleRestoreMissingDefaults()}
              className="h-9 px-4 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar Publicidades Padrão
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {ads.map((ad, idx) => {
              const isConfirmingDelete = confirmDeleteId === ad.id;
              return (
                <div
                  key={ad.id}
                  className={`p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center gap-3.5 transition-colors ${
                    ad.ativo ? 'hover:bg-slate-50/70' : 'bg-slate-50/80 opacity-85'
                  }`}
                >
                  {/* Miniatura 16:9 */}
                  <div className="relative w-full md:w-44 aspect-video rounded-xl overflow-hidden bg-neutral-900 border border-slate-200 shrink-0">
                    {ad.resolvedImage ? (
                      <img
                        src={ad.resolvedImage}
                        alt={ad.resolvedAlt}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          ad.ativo ? '' : 'grayscale-[45%]'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/40">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono-num font-extrabold">
                      #{idx + 1}
                    </span>
                  </div>

                  {/* Informações */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h4 className="text-sm font-extrabold text-slate-900 truncate">
                        {ad.name}
                      </h4>
                      {ad.ativo ? (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold">
                          NO AR
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 border border-slate-300 text-[10px] font-extrabold">
                          OCULTA
                        </span>
                      )}
                      {ad.isBuiltin ? (
                        <span className="px-2 py-0.5 rounded-md bg-[#FFF0E6] text-[#CC5500] border border-[#FFD6BA] text-[10px] font-bold">
                          Oficial
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">
                          Personalizada
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {ad.subtitle || 'Sem subtítulo'}
                    </p>
                  </div>

                  {/* Controles de ordem + visibilidade + edição + exclusão */}
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
                      <button
                        type="button"
                        disabled={isWorking || idx === 0}
                        onClick={() => void handleMove(idx, -1)}
                        className="h-8 w-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                        title="Subir posição"
                        aria-label={`Subir ${ad.name}`}
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isWorking || idx === ads.length - 1}
                        onClick={() => void handleMove(idx, 1)}
                        className="h-8 w-8 flex items-center justify-center text-slate-600 hover:bg-slate-100 border-l border-slate-200 disabled:opacity-30 cursor-pointer"
                        title="Descer posição"
                        aria-label={`Descer ${ad.name}`}
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() => void handleToggleActive(ad)}
                      className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-50 ${
                        ad.ativo
                          ? 'bg-amber-500 hover:bg-amber-600 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      }`}
                      title={
                        ad.ativo
                          ? 'Ocultar do carrossel do cliente'
                          : 'Colocar no ar no carrossel do cliente'
                      }
                    >
                      {ad.ativo ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Ocultar
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          Ativar
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isWorking}
                      onClick={() => handleStartEdit(ad)}
                      className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-[#FFF0E6] border border-slate-200 hover:border-[#FFD6BA] text-slate-700 hover:text-[#FF6A00] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      title="Editar título, texto ou imagem"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Editar
                    </button>

                    {isConfirmingDelete ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isWorking}
                          onClick={() => void handleDelete(ad)}
                          className="h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                        >
                          Confirmar
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="h-8 px-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                        >
                          Não
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() => setConfirmDeleteId(ad.id)}
                        className="h-8 px-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                        title="Tirar e excluir do carrossel"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Tirar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
