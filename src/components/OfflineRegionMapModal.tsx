import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  HardDrive,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { type Loja } from '../types/btm.ts';
import {
  type OfflineCityRegion,
  type OfflineDownloadProgress,
  type OfflineMapPackMeta,
  buildAvailableOfflineCities,
  downloadCityMapPack,
  estimateCityTileCount,
  formatBytesShort,
  isMapPackOutdated,
  listDownloadedMapPacks,
  removeCityMapPack,
} from '../lib/offline-map-packs.ts';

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

export const OfflineRegionMapModal: React.FC<OfflineRegionMapModalProps> = ({
  open,
  onClose,
  isOnline,
  lojas,
  onPacksChanged,
}) => {
  const [search, setSearch] = useState('');
  const [packs, setPacks] = useState<OfflineMapPackMeta[]>([]);
  const [loadingPacks, setLoadingPacks] = useState(true);
  const [downloadingCityId, setDownloadingCityId] = useState<string | null>(
    null
  );
  const [progress, setProgress] = useState<OfflineDownloadProgress | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const cities = useMemo(() => buildAvailableOfflineCities(lojas), [lojas]);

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
    setErrorMsg(null);
    setSuccessMsg(null);
    void reloadPacks();
  }, [open]);

  const filteredCities = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q)
    );
  }, [cities, search]);

  const totalStorageBytes = useMemo(
    () => packs.reduce((sum, p) => sum + (p.sizeBytes || 0), 0),
    [packs]
  );

  const outdatedPacks = useMemo(
    () => packs.filter((p) => isMapPackOutdated(p)),
    [packs]
  );

  const handleDownload = async (city: OfflineCityRegion) => {
    if (downloadingCityId) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setDownloadingCityId(city.id);
    setProgress({
      cityId: city.id,
      done: 0,
      total: estimateCityTileCount(city),
      percent: 1,
      sizeBytes: 0,
      phase: 'preparing',
    });
    try {
      const saved = await downloadCityMapPack(city, (p) => setProgress(p));
      const updatedList = await listDownloadedMapPacks();
      setPacks(updatedList);
      onPacksChanged?.(updatedList);
      setSuccessMsg(
        `Mapa de ${saved.name} (${formatBytesShort(saved.sizeBytes)}) baixado e pronto para funcionar sem internet!`
      );
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Erro ao baixar pacote do mapa. Tente novamente.'
      );
    } finally {
      setDownloadingCityId(null);
      setProgress(null);
    }
  };

  const handleRemove = async (cityId: string, cityName: string) => {
    if (downloadingCityId) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    await removeCityMapPack(cityId);
    const updatedList = await listDownloadedMapPacks();
    setPacks(updatedList);
    onPacksChanged?.(updatedList);
    setSuccessMsg(`Pacote de ${cityName} removido do celular.`);
  };

  const handleUpdateAllOutdated = async () => {
    if (downloadingCityId || outdatedPacks.length === 0) return;
    for (const pack of outdatedPacks) {
      const city = cities.find((c) => c.id === pack.cityId) ?? {
        id: pack.cityId,
        name: pack.name,
        state: pack.state,
        lat: pack.lat,
        lng: pack.lng,
        radiusKm: pack.radiusKm || 7.5,
        minZoom: 11,
        maxZoom: 14,
      };
      await handleDownload(city);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-xl max-h-[92vh] sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl border-2 border-[#FF6A00] flex flex-col">
        {/* Topo Laranja */}
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#E55600] text-white px-4 sm:px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-black leading-tight flex items-center gap-2">
              <Download className="w-5 h-5 shrink-0" />
              Baixar mapa da minha região
            </h2>
            <p className="text-[11px] font-semibold text-white/90 mt-0.5">
              Tema laranja 3D funciona igual com ou sem internet · Atualização automática 1x por semana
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

        {/* Corpo rolável */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1">
          {/* Resumo de espaço ocupado */}
          <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-neutral-800 font-bold">
              <HardDrive className="w-4 h-4 text-[#FF6A00] shrink-0" />
              <span>
                {packs.length === 0
                  ? 'Nenhuma cidade baixada ainda'
                  : `${packs.length} ${
                      packs.length === 1 ? 'cidade baixada' : 'cidades baixadas'
                    } · ${formatBytesShort(totalStorageBytes)}`}
              </span>
            </div>
            {!isOnline && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-extrabold text-[11px]">
                <WifiOff className="w-3.5 h-3.5" />
                Sem internet (usando mapas baixados)
              </span>
            )}
          </div>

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
                disabled={!isOnline || Boolean(downloadingCityId)}
                onClick={() => void handleUpdateAllOutdated()}
                className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    downloadingCityId ? 'animate-spin' : ''
                  }`}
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

          {/* Busca de cidade */}
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar cidade (ex: Divino de São Lourenço, Irupi, Ibatiba)..."
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#FFD6BA] bg-[#FFFDFB] text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20"
            />
          </div>

          {/* Lista de cidades */}
          {loadingPacks ? (
            <div className="py-10 flex items-center justify-center gap-2 text-sm font-bold text-neutral-500">
              <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00]" />
              Carregando cidades...
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredCities.map((city) => {
                const pack = packsById.get(city.id);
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
                            <span className="text-neutral-400 font-bold">
                              - {city.state}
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
                            Ruas 3D + prédios em 3D · Raio de {city.radiusKm} km
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {pack ? (
                          <>
                            <button
                              type="button"
                              disabled={!isOnline || Boolean(downloadingCityId)}
                              onClick={() => void handleDownload(city)}
                              className={`h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer ${
                                outdated
                                  ? 'bg-[#FF6A00] hover:bg-[#E55F00] text-white'
                                  : 'bg-[#FFF0E6] hover:bg-[#FFE3D1] text-[#FF6A00] border border-[#FFD6BA]'
                              }`}
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${
                                  isDownloadingThis ? 'animate-spin' : ''
                                }`}
                              />
                              {isDownloadingThis ? 'Baixando...' : 'Atualizar'}
                            </button>
                            <button
                              type="button"
                              disabled={Boolean(downloadingCityId)}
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
                            disabled={!isOnline || Boolean(downloadingCityId)}
                            onClick={() => void handleDownload(city)}
                            className="h-9 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs disabled:opacity-50 cursor-pointer"
                          >
                            {isDownloadingThis ? (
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

              {filteredCities.length === 0 && (
                <p className="text-center text-xs text-neutral-500 py-6">
                  Nenhuma cidade encontrada para &ldquo;{search}&rdquo;.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
