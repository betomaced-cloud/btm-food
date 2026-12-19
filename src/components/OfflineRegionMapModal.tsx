import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Filter,
  Globe2,
  HardDrive,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  Trash2,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import { type Loja } from '../types/btm.ts';
import {
  BRAZIL_STATES,
  type BrazilCityEntry,
  type OfflineDownloadProgress,
  type OfflineMapPackMeta,
  buildAvailableOfflineCities,
  downloadCityMapPack,
  fetchAllBrazilCities,
  formatBytesShort,
  isMapPackOutdated,
  listDownloadedMapPacks,
  removeCityMapPack,
  resolveCityToOfflineRegion,
} from '../lib/offline-map-packs.ts';
import {
  GPS_FEMALE_VOICE_PROFILES,
  type GpsFemaleVoiceStyle,
  type GpsVoicePackConfig,
  installOfflineFemaleVoicePack,
  preloadFemaleGpsVoices,
  readGpsVoiceConfig,
  saveGpsVoiceConfig,
  setDriverGpsVoicePersona,
  speakDriverVoiceSample,
  speakFemaleVoiceSample,
  stopGpsVoiceSpeech,
} from '../lib/gps-voice-navigation.ts';

interface OfflineRegionMapModalProps {
  open: boolean;
  onClose: () => void;
  isOnline: boolean;
  lojas: Loja[];
  driverLat?: number | null;
  driverLng?: number | null;
  onPacksChanged?: (packs: OfflineMapPackMeta[]) => void;
}

function formatShortDate(ts: number): string {
  try {
    return new Date(ts).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return '-';
  }
}

function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const PAGE_SIZE = 45;

export const OfflineRegionMapModal: React.FC<OfflineRegionMapModalProps> = ({
  open,
  onClose,
  isOnline,
  lojas,
  onPacksChanged,
}) => {
  const [selectedUf, setSelectedUf] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'downloaded'>('all');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const [allBrazilCities, setAllBrazilCities] = useState<BrazilCityEntry[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  const [packs, setPacks] = useState<OfflineMapPackMeta[]>([]);
  const [loadingPacks, setLoadingPacks] = useState(true);
  const [downloadingCityId, setDownloadingCityId] = useState<string | null>(
    null
  );
  const [resolvingCityId, setResolvingCityId] = useState<string | null>(null);
  const [progress, setProgress] = useState<OfflineDownloadProgress | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [voiceConfig, setVoiceConfig] = useState<GpsVoicePackConfig>(() =>
    readGpsVoiceConfig()
  );
  const [voiceSampleBusy, setVoiceSampleBusy] = useState(false);
  const [voiceSampleError, setVoiceSampleError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    preloadFemaleGpsVoices();
    setVoiceConfig(readGpsVoiceConfig());
    setVoiceSampleError(null);
  }, [open]);

  const handleTestDriverVoice = async (
    persona?: 'padrao' | 'ze_comeia',
    style?: GpsFemaleVoiceStyle
  ) => {
    setVoiceSampleError(null);
    setVoiceSampleBusy(true);
    try {
      const res = await speakDriverVoiceSample(
        persona ?? voiceConfig.driverPersona,
        style ?? voiceConfig.style
      );
      if (!res.ok && res.error) {
        setVoiceSampleError(res.error);
      }
    } finally {
      setVoiceSampleBusy(false);
    }
  };

  const priorityCities = useMemo(() => buildAvailableOfflineCities(lojas), [lojas]);

  const packsById = useMemo(() => {
    const map = new Map<string, OfflineMapPackMeta>();
    for (const p of packs) map.set(p.cityId, p);
    return map;
  }, [packs]);

  const reloadPacks = async () => {
    setLoadingPacks(true);
    try {
      const list = await listDownloadedMapPacks();
      setPacks(list);
      onPacksChanged?.(list);
    } finally {
      setLoadingPacks(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setErrorMsg(null);
    setSuccessMsg(null);
    setVisibleLimit(PAGE_SIZE);
    void reloadPacks();

    const loadBrazilDirectory = async () => {
      setLoadingCatalog(true);
      try {
        const list = await fetchAllBrazilCities(priorityCities);
        if (!cancelled) {
          setAllBrazilCities(list);
        }
      } finally {
        if (!cancelled) {
          setLoadingCatalog(false);
        }
      }
    };
    void loadBrazilDirectory();

    return () => {
      cancelled = true;
    };
  }, [open, priorityCities]);

  // Sempre que mudar filtro de UF, busca ou aba, reseta paginação
  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [selectedUf, search, activeTab]);

  // Junta cidades IBGE + pacotes já baixados (caso algum pacote não esteja no catálogo carregado offline)
  const mergedCities = useMemo<BrazilCityEntry[]>(() => {
    const byId = new Map<string, BrazilCityEntry>();
    for (const p of packs) {
      byId.set(p.cityId, {
        id: p.cityId,
        name: p.name,
        state: p.state,
        lat: p.lat,
        lng: p.lng,
        radiusKm: p.radiusKm,
      });
    }
    const base =
      allBrazilCities.length > 0
        ? allBrazilCities
        : priorityCities.map((c) => ({
            id: c.id,
            name: c.name,
            state: c.state,
            lat: c.lat,
            lng: c.lng,
            radiusKm: c.radiusKm,
          }));

    for (const c of base) {
      if (!byId.has(c.id)) {
        byId.set(c.id, c);
      }
    }
    return Array.from(byId.values());
  }, [allBrazilCities, priorityCities, packs]);

  const filteredCities = useMemo(() => {
    const q = normalizeSearchText(search);
    const list = mergedCities.filter((c) => {
      if (activeTab === 'downloaded' && !packsById.has(c.id)) {
        return false;
      }
      if (selectedUf !== 'ALL' && c.state !== selectedUf) {
        return false;
      }
      if (!q) return true;
      const normName = normalizeSearchText(c.name);
      const normFull = `${normName} ${c.state.toLowerCase()}`;
      return normName.includes(q) || normFull.includes(q);
    });

    // Ordenação inteligente: 1) já baixadas primeiro, 2) match exato/começa com busca, 3) cidades da região prioritária, 4) alfabética
    const priorityIds = new Set(priorityCities.map((c) => c.id));
    list.sort((a, b) => {
      const aDown = packsById.has(a.id) ? 0 : 1;
      const bDown = packsById.has(b.id) ? 0 : 1;
      if (aDown !== bDown) return aDown - bDown;

      if (q) {
        const aStarts = normalizeSearchText(a.name).startsWith(q) ? 0 : 1;
        const bStarts = normalizeSearchText(b.name).startsWith(q) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
      } else if (selectedUf === 'ALL') {
        const aPri = priorityIds.has(a.id) ? 0 : 1;
        const bPri = priorityIds.has(b.id) ? 0 : 1;
        if (aPri !== bPri) return aPri - bPri;
      }

      return a.name.localeCompare(b.name, 'pt-BR');
    });

    return list;
  }, [mergedCities, activeTab, selectedUf, search, packsById, priorityCities]);

  const visibleCities = useMemo(
    () => filteredCities.slice(0, visibleLimit),
    [filteredCities, visibleLimit]
  );

  const totalStorageBytes = useMemo(
    () => packs.reduce((sum, p) => sum + (p.sizeBytes || 0), 0),
    [packs]
  );

  const outdatedPacks = useMemo(
    () => packs.filter((p) => isMapPackOutdated(p)),
    [packs]
  );

  const handleDownload = async (cityEntry: BrazilCityEntry) => {
    if (downloadingCityId || resolvingCityId) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setResolvingCityId(cityEntry.id);

    try {
      const resolvedRegion = await resolveCityToOfflineRegion(cityEntry);
      setResolvingCityId(null);
      setDownloadingCityId(resolvedRegion.id);
      setProgress({
        cityId: resolvedRegion.id,
        done: 0,
        total: 1,
        percent: 2,
        sizeBytes: 0,
        phase: 'preparing',
      });

      const saved = await downloadCityMapPack(resolvedRegion, (p) =>
        setProgress(p)
      );
      const updatedList = await listDownloadedMapPacks();
      setPacks(updatedList);
      onPacksChanged?.(updatedList);
      setSuccessMsg(
        `Mapa 3D de ${saved.name} - ${saved.state} (${formatBytesShort(
          saved.sizeBytes
        )}) baixado e pronto para funcionar sem internet!`
      );
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Erro ao baixar pacote do mapa. Tente novamente.'
      );
    } finally {
      setResolvingCityId(null);
      setDownloadingCityId(null);
      setProgress(null);
    }
  };

  const handleRemove = async (cityId: string, cityName: string) => {
    if (downloadingCityId || resolvingCityId) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    await removeCityMapPack(cityId);
    const updatedList = await listDownloadedMapPacks();
    setPacks(updatedList);
    onPacksChanged?.(updatedList);
    setSuccessMsg(`Pacote de ${cityName} removido do celular.`);
  };

  const handleUpdateAllOutdated = async () => {
    if (downloadingCityId || resolvingCityId || outdatedPacks.length === 0) {
      return;
    }
    for (const pack of outdatedPacks) {
      await handleDownload({
        id: pack.cityId,
        name: pack.name,
        state: pack.state,
        lat: pack.lat,
        lng: pack.lng,
        radiusKm: pack.radiusKm || 8.0,
      });
    }
  };

  if (!open) return null;

  const isBusy = Boolean(downloadingCityId || resolvingCityId);

  return (
    <div className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-xl max-h-[92vh] sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl border-2 border-[#FF6A00] flex flex-col">
        {/* Topo Laranja */}
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#E55600] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-black leading-tight flex items-center gap-2">
              <Download className="w-5 h-5 shrink-0" />
              Baixar mapa da minha região
            </h2>
            <p className="text-[11px] font-semibold text-white/90 mt-0.5">
              Todas as cidades do Brasil · Tema laranja 3D online e offline · Atualiza 1x/semana
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar tela de mapas offline"
            className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Voz do GPS do Entregador: Padrão / Zé Comeia */}
        <div className="bg-white border-b border-[#FFD6BA] px-4 sm:px-5 py-3 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-black text-neutral-900 flex items-center gap-1.5">
                {voiceConfig.enabled ? (
                  <Volume2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                ) : (
                  <VolumeX className="w-4 h-4 text-neutral-400 shrink-0" />
                )}
                Voz do GPS: Padrão / Zé Comeia
              </p>
              <p className="text-[11px] font-medium text-neutral-600 mt-0.5">
                {voiceConfig.enabled
                  ? voiceConfig.driverPersona === 'ze_comeia'
                    ? 'Zé Comeia · Voz humana caipira do interior na rota'
                    : `${GPS_FEMALE_VOICE_PROFILES[voiceConfig.style].name} · Ativa sem internet`
                  : 'Voz silenciada — toque em Ativar para ouvir direções'}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={voiceSampleBusy}
                onClick={() => void handleTestDriverVoice()}
                className="h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#D94D00] text-[11px] font-black cursor-pointer disabled:opacity-60"
              >
                {voiceSampleBusy ? 'Carregando...' : 'Testar voz'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = saveGpsVoiceConfig({ enabled: !voiceConfig.enabled });
                  setVoiceConfig(next);
                  if (!next.enabled) stopGpsVoiceSpeech();
                }}
                className={`h-9 px-3 rounded-xl text-[11px] font-black cursor-pointer ${
                  voiceConfig.enabled
                    ? 'bg-emerald-600 text-white'
                    : 'bg-neutral-200 text-neutral-700'
                }`}
              >
                {voiceConfig.enabled ? 'Ativa' : 'Ativar'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mt-2">
            <button
              type="button"
              onClick={() => {
                const next = setDriverGpsVoicePersona('padrao');
                setVoiceConfig(next);
                void handleTestDriverVoice('padrao', next.style);
              }}
              className={`h-9 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                voiceConfig.driverPersona !== 'ze_comeia'
                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                  : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-800 hover:bg-[#FFEDE0]'
              }`}
            >
              Padrão
            </button>
            <button
              type="button"
              onClick={() => {
                const next = setDriverGpsVoicePersona('ze_comeia');
                setVoiceConfig(next);
                void handleTestDriverVoice('ze_comeia', next.style);
              }}
              className={`h-9 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                voiceConfig.driverPersona === 'ze_comeia'
                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                  : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-800 hover:bg-[#FFEDE0]'
              }`}
            >
              Zé Comeia
            </button>
          </div>

          {voiceSampleError && (
            <p className="text-[11px] font-bold text-red-600 mt-1.5">
              {voiceSampleError}
            </p>
          )}

          {voiceConfig.driverPersona !== 'ze_comeia' && (
            <div className="grid grid-cols-3 gap-1.5 mt-2">
              {(Object.keys(GPS_FEMALE_VOICE_PROFILES) as GpsFemaleVoiceStyle[]).map(
                (styleKey) => {
                  const selected = voiceConfig.style === styleKey;
                  const shortLabel =
                    styleKey === 'clara'
                      ? 'Clara'
                      : styleKey === 'sofia'
                      ? 'Sofia'
                      : 'Ana';
                  return (
                    <button
                      key={styleKey}
                      type="button"
                      onClick={() => {
                        const next = installOfflineFemaleVoicePack(styleKey);
                        setVoiceConfig(next);
                        speakFemaleVoiceSample(styleKey);
                      }}
                      className={`h-8 rounded-xl text-[11px] font-black border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#FF6A00]/15 border-[#FF6A00] text-[#D94D00]'
                          : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-800 hover:bg-[#FFEDE0]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                }
              )}
            </div>
          )}
        </div>

        {/* FILTRO FIXO NO TOPO: Estado (UF) + Busca por qualquer cidade do Brasil + Abas */}
        <div className="bg-[#FFF8F3] border-b border-[#FFD6BA] px-4 sm:px-5 py-3 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black text-[#CC5200] uppercase tracking-wide inline-flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" />
              Filtro de cidades do Brasil
            </span>
            <span className="text-[11px] font-bold text-neutral-500 font-mono-num">
              {loadingCatalog
                ? 'Carregando IBGE...'
                : `${filteredCities.length.toLocaleString('pt-BR')} cidades`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            {/* Filtro de Estado (UF) */}
            <div className="sm:col-span-5">
              <select
                value={selectedUf}
                onChange={(e) => setSelectedUf(e.target.value)}
                aria-label="Filtrar por estado"
                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs sm:text-sm font-bold text-neutral-800 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 cursor-pointer"
              >
                <option value="ALL">Todos os estados (BR)</option>
                {BRAZIL_STATES.map((st) => (
                  <option key={st.uf} value={st.uf}>
                    {st.uf} — {st.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Busca por qualquer cidade do Brasil */}
            <div className="sm:col-span-7 relative">
              <Search className="w-4 h-4 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Digite qualquer cidade do Brasil..."
                className="w-full h-10 pl-9 pr-8 rounded-xl border border-[#FFD6BA] bg-white text-xs sm:text-sm font-semibold text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Abas rápidas + resumo de armazenamento */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <div className="inline-flex rounded-xl bg-white p-0.5 border border-[#FFD6BA]">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`h-7 px-3 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer inline-flex items-center gap-1 ${
                  activeTab === 'all'
                    ? 'bg-[#FF6A00] text-white shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <Globe2 className="w-3 h-3" />
                Todas do Brasil
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('downloaded')}
                className={`h-7 px-3 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer inline-flex items-center gap-1 ${
                  activeTab === 'downloaded'
                    ? 'bg-[#FF6A00] text-white shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <HardDrive className="w-3 h-3" />
                Baixadas ({packs.length})
              </button>
            </div>

            <span className="text-[11px] font-bold text-neutral-600 font-mono-num">
              {packs.length > 0
                ? `Espaço: ${formatBytesShort(totalStorageBytes)}`
                : 'Nenhuma cidade baixada'}
            </span>
          </div>
        </div>

        {/* Corpo rolável */}
        <div className="p-4 sm:p-5 space-y-3 overflow-y-auto flex-1">
          {!isOnline && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-amber-900 flex items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>
                Sem internet agora — os mapas já baixados funcionam normalmente em 3D.
              </span>
            </div>
          )}

          {/* Aviso de mapa desatualizado (> 7 dias) */}
          {outdatedPacks.length > 0 && (
            <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-950">
                  <p className="font-black text-sm">
                    Mapa desatualizado, atualizar
                  </p>
                  <p className="font-medium mt-0.5">
                    {outdatedPacks.map((p) => p.name).join(', ')} tem mais de 7
                    dias sem atualizar.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={!isOnline || isBusy}
                onClick={() => void handleUpdateAllOutdated()}
                className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isBusy ? 'animate-spin' : ''}`}
                />
                Atualizar agora
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-red-700">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Lista de cidades */}
          {loadingPacks && mergedCities.length === 0 ? (
            <div className="py-10 flex items-center justify-center gap-2 text-sm font-bold text-neutral-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00]" />
              Carregando cidades do Brasil...
            </div>
          ) : (
            <div className="space-y-2.5">
              {visibleCities.map((city) => {
                const pack = packsById.get(city.id);
                const isResolvingThis = resolvingCityId === city.id;
                const isDownloadingThis = downloadingCityId === city.id;
                const outdated = pack ? isMapPackOutdated(pack) : false;

                return (
                  <div
                    key={city.id}
                    className={`rounded-2xl p-3.5 border transition-all ${
                      pack
                        ? outdated
                          ? 'bg-amber-50/70 border-amber-300'
                          : 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-white border-[#FFD6BA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0" />
                          <p className="text-sm font-extrabold text-neutral-900 truncate">
                            {city.name}{' '}
                            <span className="text-[#FF6A00] font-black text-xs">
                              {city.state}
                            </span>
                          </p>
                        </div>

                        {pack ? (
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold">
                            <span
                              className={
                                outdated
                                  ? 'text-amber-800 font-extrabold'
                                  : 'text-emerald-700 font-extrabold'
                              }
                            >
                              {outdated
                                ? 'Mapa desatualizado, atualizar'
                                : 'Pronto sem internet'}
                            </span>
                            <span className="text-neutral-300">·</span>
                            <span className="text-neutral-600 font-mono-num">
                              {formatBytesShort(pack.sizeBytes)}
                            </span>
                            <span className="text-neutral-300">·</span>
                            <span className="text-neutral-500">
                              Atualizado em {formatShortDate(pack.updatedAt)}
                            </span>
                          </div>
                        ) : (
                          <p className="mt-1 text-[11px] text-neutral-500 font-medium">
                            GPS 3D offline · Ruas laranja + prédios em 3D · Raio ~
                            {city.radiusKm ?? 8} km
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {pack ? (
                          <>
                            <button
                              type="button"
                              disabled={!isOnline || isBusy}
                              onClick={() => void handleDownload(city)}
                              className={`h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer ${
                                outdated
                                  ? 'bg-[#FF6A00] hover:bg-[#E55F00] text-white'
                                  : 'bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] border border-[#FFD6BA]'
                              }`}
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${
                                  isDownloadingThis || isResolvingThis
                                    ? 'animate-spin'
                                    : ''
                                }`}
                              />
                              {isDownloadingThis
                                ? `${progress?.percent ?? 0}%`
                                : isResolvingThis
                                ? 'Localizando...'
                                : 'Atualizar'}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleRemove(city.id, city.name)
                              }
                              aria-label={`Remover mapa de ${city.name}`}
                              className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 flex items-center justify-center disabled:opacity-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            disabled={!isOnline || isBusy}
                            onClick={() => void handleDownload(city)}
                            className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs disabled:opacity-50 cursor-pointer"
                          >
                            {isResolvingThis ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Localizando...
                              </>
                            ) : isDownloadingThis ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                {progress?.percent ?? 0}%
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                Baixar
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {isDownloadingThis && progress && (
                      <div className="mt-2.5 space-y-1">
                        <div className="h-2 rounded-full bg-[#FFE4D1] overflow-hidden">
                          <div
                            className="h-full bg-[#FF6A00] rounded-full transition-all duration-200"
                            style={{ width: `${progress.percent}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-bold text-neutral-600 font-mono-num">
                          <span>
                            {progress.phase === 'fonts'
                              ? 'Baixando nomes de ruas...'
                              : progress.phase === 'saving'
                              ? 'Salvando pacote offline...'
                              : `Baixando blocos 3D (${progress.done}/${progress.total})`}
                          </span>
                          <span>
                            {progress.percent}% ·{' '}
                            {formatBytesShort(progress.sizeBytes)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredCities.length > visibleLimit && (
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                  className="w-full h-10 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] hover:bg-[#FFEEE2] text-[#CC5200] text-xs font-extrabold cursor-pointer transition-colors"
                >
                  Mostrar mais cidades (restam{' '}
                  {(filteredCities.length - visibleLimit).toLocaleString(
                    'pt-BR'
                  )}
                  )
                </button>
              )}

              {filteredCities.length === 0 && (
                <p className="text-center text-xs text-neutral-500 py-8">
                  {activeTab === 'downloaded'
                    ? 'Você ainda não baixou nenhum mapa offline. Use o filtro acima para escolher qualquer cidade do Brasil.'
                    : `Nenhuma cidade encontrada para "${search}"${
                        selectedUf !== 'ALL' ? ` em ${selectedUf}` : ''
                      }.`}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
