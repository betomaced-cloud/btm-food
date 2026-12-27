import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Globe,
  MapPin,
  Motorbike,
  Pencil,
  Search,
  Settings,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import type { Loja, Pedido } from '../types/btm.ts';
import {
  DEFAULT_CITY_MAINTENANCE_MESSAGE,
  DEFAULT_GLOBAL_MAINTENANCE_MESSAGE,
  DEFAULT_STATE_MAINTENANCE_MESSAGE,
  type MaintenanceConfig,
  buildActiveRegionGroups,
  normalizePlainText,
} from '../lib/maintenance-regions.ts';
import { saveMaintenanceConfigFirestore } from '../lib/firestore-maintenance.ts';

export interface AdmAjustesTabProps {
  lojas: Loja[];
  maintenanceConfig: MaintenanceConfig;
  onMaintenanceConfigChange: (next: MaintenanceConfig) => void;
  onNotify: (type: 'ok' | 'err', text: string) => void;
  isMainAdmin?: boolean;
  pedidos?: Pedido[];
  apiFetch?: <T>(url: string, options?: RequestInit) => Promise<T>;
  onRefresh?: () => Promise<void>;
}

type MaintenanceActionTarget =
  | {
      kind: 'GLOBAL';
      label: string;
    }
  | {
      kind: 'STATE';
      stateCode: string;
      stateName: string;
      label: string;
    }
  | {
      kind: 'CITY';
      cityKey: string;
      cityName: string;
      stateCode: string;
      label: string;
    };

type PendingModalState =
  | {
      mode: 'ENABLE_MAINTENANCE' | 'EDIT_MESSAGE';
      target: MaintenanceActionTarget;
      message: string;
      parentNotice?: string;
    }
  | {
      mode: 'DISABLE_MAINTENANCE';
      target: MaintenanceActionTarget;
    };

export const AdmAjustesTab: React.FC<AdmAjustesTabProps> = ({
  lojas,
  maintenanceConfig,
  onMaintenanceConfigChange,
  onNotify,
  isMainAdmin = false,
  pedidos = [],
  apiFetch,
  onRefresh,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [saving, setSaving] = useState(false);
  const [modalState, setModalState] = useState<PendingModalState | null>(null);
  const [testsOpen, setTestsOpen] = useState(false);
  const [simBusy, setSimBusy] = useState(false);

  const simulationOrdersCount = useMemo(
    () =>
      pedidos.filter(
        (p) =>
          Boolean(p.isSimulacaoTeste) ||
          String(p.mpPaymentId ?? '').startsWith('SIM_TEST_')
      ).length,
    [pedidos]
  );

  const handleCreateSimulation = async (
    tipo: 'LOJA_NAO_ACEITOU_10MIN' | 'SEM_ENTREGADOR_15MIN'
  ) => {
    if (!isMainAdmin || !apiFetch || simBusy) return;
    setSimBusy(true);
    try {
      const res = await apiFetch<{ pedido: Pedido }>('/api/adm/pedidos-travados/simular', {
        method: 'POST',
        body: JSON.stringify({ tipo }),
      });
      onNotify(
        'ok',
        `Simulação #${res.pedido.id} criada (${
          tipo === 'LOJA_NAO_ACEITOU_10MIN' ? 'Loja >10min' : 'Sem entregador >15min'
        }) sem dinheiro real.`
      );
      if (onRefresh) await onRefresh();
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao criar simulação de pedido travado.'
      );
    } finally {
      setSimBusy(false);
    }
  };

  const handleClearSimulations = async () => {
    if (!isMainAdmin || !apiFetch || simBusy) return;
    setSimBusy(true);
    try {
      const res = await apiFetch<{ removedCount: number }>(
        '/api/adm/pedidos-travados/limpar-simulacoes',
        { method: 'POST', body: JSON.stringify({}) }
      );
      onNotify(
        'ok',
        res.removedCount > 0
          ? `${res.removedCount} simulação(ões) de teste removida(s) da tela.`
          : 'Nenhuma simulação de teste encontrada.'
      );
      if (onRefresh) await onRefresh();
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao remover simulações de teste.'
      );
    } finally {
      setSimBusy(false);
    }
  };

  const regionGroups = useMemo(
    () => buildActiveRegionGroups(lojas, maintenanceConfig),
    [lojas, maintenanceConfig]
  );

  const filteredGroups = useMemo(() => {
    const q = normalizePlainText(searchTerm);
    if (!q) return regionGroups;
    return regionGroups
      .map((group) => {
        const stateMatches =
          normalizePlainText(group.stateName).includes(q) ||
          normalizePlainText(group.stateCode).includes(q);
        if (stateMatches) return group;
        const matchingCities = group.cities.filter(
          (city) =>
            normalizePlainText(city.cityName).includes(q) ||
            normalizePlainText(`${city.cityName} - ${city.stateCode}`).includes(q)
        );
        if (matchingCities.length === 0) return null;
        return {
          ...group,
          cities: matchingCities,
        };
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [regionGroups, searchTerm]);

  const totalActiveCities = useMemo(
    () => regionGroups.reduce((acc, g) => acc + g.cities.length, 0),
    [regionGroups]
  );

  const globalInMaintenance = Boolean(maintenanceConfig.maintenanceMode);

  const handleToggleGlobal = () => {
    if (saving) return;
    if (globalInMaintenance) {
      setModalState({
        mode: 'DISABLE_MAINTENANCE',
        target: { kind: 'GLOBAL', label: 'Todas as cidades' },
      });
    } else {
      setModalState({
        mode: 'ENABLE_MAINTENANCE',
        target: { kind: 'GLOBAL', label: 'Todas as cidades' },
        message:
          maintenanceConfig.maintenanceMessage.trim() ||
          DEFAULT_GLOBAL_MAINTENANCE_MESSAGE,
      });
    }
  };

  const handleEditGlobalMessage = () => {
    if (saving) return;
    setModalState({
      mode: 'EDIT_MESSAGE',
      target: { kind: 'GLOBAL', label: 'Todas as cidades' },
      message:
        maintenanceConfig.maintenanceMessage.trim() ||
        DEFAULT_GLOBAL_MAINTENANCE_MESSAGE,
    });
  };

  const handleToggleState = (stateCode: string, stateName: string) => {
    if (saving) return;
    const stateEntry = maintenanceConfig.maintenanceStates[stateCode];
    const ownActive = Boolean(stateEntry?.active);
    const target: MaintenanceActionTarget = {
      kind: 'STATE',
      stateCode,
      stateName,
      label: `${stateName} - ${stateCode}`,
    };

    if (ownActive) {
      setModalState({
        mode: 'DISABLE_MAINTENANCE',
        target,
      });
      return;
    }

    setModalState({
      mode: 'ENABLE_MAINTENANCE',
      target,
      message:
        stateEntry?.message?.trim() || DEFAULT_STATE_MAINTENANCE_MESSAGE,
      parentNotice: globalInMaintenance
        ? 'O controle geral "Todas as cidades" já está em manutenção. Você pode definir uma mensagem específica para este estado, ou religar "Todas as cidades" no topo para retomar o atendimento.'
        : undefined,
    });
  };

  const handleEditStateMessage = (stateCode: string, stateName: string) => {
    if (saving) return;
    const stateEntry = maintenanceConfig.maintenanceStates[stateCode];
    setModalState({
      mode: 'EDIT_MESSAGE',
      target: {
        kind: 'STATE',
        stateCode,
        stateName,
        label: `${stateName} - ${stateCode}`,
      },
      message:
        stateEntry?.message?.trim() || DEFAULT_STATE_MAINTENANCE_MESSAGE,
    });
  };

  const handleToggleCity = (
    cityKey: string,
    cityName: string,
    stateCode: string
  ) => {
    if (saving) return;
    const cityEntry = maintenanceConfig.maintenanceCities[cityKey];
    const ownActive = Boolean(cityEntry?.active);
    const stateActive = Boolean(
      maintenanceConfig.maintenanceStates[stateCode]?.active
    );
    const target: MaintenanceActionTarget = {
      kind: 'CITY',
      cityKey,
      cityName,
      stateCode,
      label: `${cityName} - ${stateCode}`,
    };

    if (ownActive) {
      setModalState({
        mode: 'DISABLE_MAINTENANCE',
        target,
      });
      return;
    }

    const parentNotice = globalInMaintenance
      ? 'O controle geral "Todas as cidades" está em manutenção. Para voltar esta cidade ao normal, religue "Todas as cidades" no topo — ou confirme abaixo para salvar uma mensagem específica para esta cidade.'
      : stateActive
      ? `O estado ${stateCode} inteiro está em manutenção. Para voltar esta cidade ao normal, religue a chavinha do estado ${stateCode} — ou confirme abaixo para salvar uma mensagem específica para esta cidade.`
      : undefined;

    setModalState({
      mode: 'ENABLE_MAINTENANCE',
      target,
      message: cityEntry?.message?.trim() || DEFAULT_CITY_MAINTENANCE_MESSAGE,
      parentNotice,
    });
  };

  const handleEditCityMessage = (
    cityKey: string,
    cityName: string,
    stateCode: string
  ) => {
    if (saving) return;
    const cityEntry = maintenanceConfig.maintenanceCities[cityKey];
    setModalState({
      mode: 'EDIT_MESSAGE',
      target: {
        kind: 'CITY',
        cityKey,
        cityName,
        stateCode,
        label: `${cityName} - ${stateCode}`,
      },
      message: cityEntry?.message?.trim() || DEFAULT_CITY_MAINTENANCE_MESSAGE,
    });
  };

  const handleConfirmModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalState || saving) return;

    const nowIso = new Date().toISOString();
    const nextConfig: MaintenanceConfig = {
      maintenanceMode: maintenanceConfig.maintenanceMode,
      maintenanceMessage: maintenanceConfig.maintenanceMessage,
      maintenanceStates: { ...maintenanceConfig.maintenanceStates },
      maintenanceCities: { ...maintenanceConfig.maintenanceCities },
      updatedAt: nowIso,
    };

    if (
      modalState.mode === 'ENABLE_MAINTENANCE' ||
      modalState.mode === 'EDIT_MESSAGE'
    ) {
      const cleanMessage = modalState.message.trim();
      if (!cleanMessage) {
        onNotify('err', 'Escreva a mensagem que vai aparecer para as pessoas.');
        return;
      }
      if (modalState.target.kind === 'GLOBAL') {
        nextConfig.maintenanceMode = true;
        nextConfig.maintenanceMessage = cleanMessage;
      } else if (modalState.target.kind === 'STATE') {
        nextConfig.maintenanceStates[modalState.target.stateCode] = {
          active: true,
          message: cleanMessage,
          updatedAt: nowIso,
        };
      } else {
        nextConfig.maintenanceCities[modalState.target.cityKey] = {
          active: true,
          cityName: modalState.target.cityName,
          stateCode: modalState.target.stateCode,
          message: cleanMessage,
          updatedAt: nowIso,
        };
      }
    } else {
      // DISABLE_MAINTENANCE (religar)
      if (modalState.target.kind === 'GLOBAL') {
        nextConfig.maintenanceMode = false;
      } else if (modalState.target.kind === 'STATE') {
        const existing = nextConfig.maintenanceStates[modalState.target.stateCode];
        nextConfig.maintenanceStates[modalState.target.stateCode] = {
          active: false,
          message: existing?.message || '',
          updatedAt: nowIso,
        };
      } else {
        const existing = nextConfig.maintenanceCities[modalState.target.cityKey];
        nextConfig.maintenanceCities[modalState.target.cityKey] = {
          active: false,
          cityName: modalState.target.cityName,
          stateCode: modalState.target.stateCode,
          message: existing?.message || '',
          updatedAt: nowIso,
        };
      }
    }

    setSaving(true);
    try {
      const saved = await saveMaintenanceConfigFirestore(nextConfig);
      onMaintenanceConfigChange(saved);
      if (modalState.mode === 'DISABLE_MAINTENANCE') {
        onNotify(
          'ok',
          `${modalState.target.label} voltou ao normal em todos os aparelhos!`
        );
      } else if (modalState.mode === 'EDIT_MESSAGE') {
        onNotify(
          'ok',
          `Mensagem de manutenção de ${modalState.target.label} atualizada!`
        );
      } else {
        onNotify(
          'ok',
          `${modalState.target.label} entrou em manutenção em todos os aparelhos.`
        );
      }
      setModalState(null);
    } catch (err: unknown) {
      const rawMsg =
        err instanceof Error ? err.message : 'Erro ao salvar ajustes de manutenção.';
      onNotify('err', rawMsg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Cabeçalho da Aba */}
      <div className="bg-white rounded-2xl border border-[#FFD6BA] p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0">
              <Settings className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold text-slate-900 leading-tight">
                Ajustes de Manutenção
              </h1>
              <p className="text-xs text-slate-600">
                Controle o funcionamento do BTMFood em todas as cidades, por estado ou por cidade individual. Pedidos já em andamento continuam até finalizar.
              </p>
            </div>
          </div>
          <div className="text-xs font-bold text-slate-500 shrink-0">
            {regionGroups.length} estado(s) · {totalActiveCities} cidade(s)
          </div>
        </div>

        {/* Campo de busca no topo */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar cidade ou estado pelo nome (ex: Iúna, ES, Minas Gerais)..."
            className="w-full h-11 pl-10 pr-10 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF6A00]"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Limpar busca"
              className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Controle Geral: Todas as cidades */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 shadow-xs transition-colors ${
          globalInMaintenance
            ? 'bg-red-50/70 border-red-200'
            : 'bg-white border-[#FFD6BA]'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                globalInMaintenance
                  ? 'bg-red-600 text-white'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              <Globe className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                  Todas as cidades
                </h2>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                    globalInMaintenance
                      ? 'bg-red-100 text-red-700 border-red-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      globalInMaintenance ? 'bg-red-600' : 'bg-emerald-600'
                    }`}
                  />
                  {globalInMaintenance ? 'Em manutenção' : 'Funcionando'}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {globalInMaintenance
                  ? 'Todos os serviços estão pausados em toda a plataforma.'
                  : 'Controle geral do aplicativo — vale para todos os estados e cidades.'}
              </p>
              {globalInMaintenance && (
                <div className="mt-2 p-2.5 rounded-xl bg-white border border-red-200 flex items-start justify-between gap-2">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-red-700">Mensagem: </span>
                    {maintenanceConfig.maintenanceMessage.trim() ||
                      DEFAULT_GLOBAL_MAINTENANCE_MESSAGE}
                  </p>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleEditGlobalMessage}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold cursor-pointer disabled:opacity-50"
                  >
                    <Pencil className="w-3 h-3" />
                    Editar
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={!globalInMaintenance}
            aria-label={
              globalInMaintenance
                ? 'Religar Todas as cidades'
                : 'Colocar Todas as cidades em manutenção'
            }
            disabled={saving}
            onClick={handleToggleGlobal}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
              globalInMaintenance ? 'bg-red-500' : 'bg-emerald-500'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                globalInMaintenance ? 'translate-x-1' : 'translate-x-6'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Lista agrupada por Estado */}
      {filteredGroups.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
          <MapPin className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="text-sm font-extrabold text-slate-800">
            {searchTerm.trim()
              ? 'Nenhuma cidade ou estado encontrado para esta busca.'
              : 'Nenhuma cidade com lojas cadastradas ainda.'}
          </p>
          {searchTerm.trim() && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 rounded-xl bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold cursor-pointer"
            >
              Limpar busca
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredGroups.map((group) => {
            const stateEntry = maintenanceConfig.maintenanceStates[group.stateCode];
            const ownStateMaintenance = Boolean(stateEntry?.active);
            const effectiveStateMaintenance =
              globalInMaintenance || ownStateMaintenance;

            return (
              <div
                key={group.stateCode}
                className="bg-white rounded-2xl border border-[#FFD6BA] shadow-xs overflow-hidden"
              >
                {/* Cabeçalho do Bloco do Estado */}
                <div
                  className={`px-4 py-3.5 sm:px-5 border-b flex items-center justify-between gap-3 ${
                    effectiveStateMaintenance
                      ? 'bg-red-50/70 border-red-200'
                      : 'bg-[#FFF8F3] border-[#FFE5D4]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                        {group.stateName} - {group.stateCode}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                          effectiveStateMaintenance
                            ? 'bg-red-100 text-red-700 border-red-200'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            effectiveStateMaintenance
                              ? 'bg-red-600'
                              : 'bg-emerald-600'
                          }`}
                        />
                        {effectiveStateMaintenance
                          ? 'Em manutenção'
                          : 'Funcionando'}
                      </span>
                      {globalInMaintenance && !ownStateMaintenance && (
                        <span className="text-[11px] font-semibold text-red-600">
                          (via Todas as cidades)
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                      {group.cities.length} cidade(s) · {group.totalStores}{' '}
                      loja(s) cadastrada(s)
                    </p>
                    {ownStateMaintenance && (
                      <div className="mt-2 p-2 rounded-xl bg-white border border-red-200 flex items-start justify-between gap-2">
                        <p className="text-xs text-slate-700 leading-snug">
                          <span className="font-bold text-red-700">
                            Mensagem do estado:{' '}
                          </span>
                          {stateEntry?.message?.trim() ||
                            DEFAULT_STATE_MAINTENANCE_MESSAGE}
                        </p>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() =>
                            handleEditStateMessage(
                              group.stateCode,
                              group.stateName
                            )
                          }
                          className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold cursor-pointer disabled:opacity-50"
                        >
                          <Pencil className="w-3 h-3" />
                          Editar
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={!effectiveStateMaintenance}
                    aria-label={
                      effectiveStateMaintenance
                        ? `Religar estado ${group.stateName} - ${group.stateCode}`
                        : `Colocar estado ${group.stateName} - ${group.stateCode} em manutenção`
                    }
                    disabled={saving}
                    onClick={() =>
                      handleToggleState(group.stateCode, group.stateName)
                    }
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
                      effectiveStateMaintenance ? 'bg-red-500' : 'bg-emerald-500'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                        effectiveStateMaintenance
                          ? 'translate-x-1'
                          : 'translate-x-6'
                      }`}
                    />
                  </button>
                </div>

                {/* Cidades do Estado */}
                <div className="divide-y divide-slate-100">
                  {group.cities.map((city) => {
                    const cityEntry =
                      maintenanceConfig.maintenanceCities[city.key];
                    const ownCityMaintenance = Boolean(cityEntry?.active);
                    const effectiveCityMaintenance =
                      globalInMaintenance ||
                      ownStateMaintenance ||
                      ownCityMaintenance;

                    const inheritedReason = !ownCityMaintenance
                      ? ownStateMaintenance
                        ? `via estado ${city.stateCode}`
                        : globalInMaintenance
                        ? 'via Todas as cidades'
                        : ''
                      : '';

                    return (
                      <div
                        key={city.key}
                        className="px-4 py-3 sm:px-5 flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-extrabold text-slate-900">
                              {city.cityName} - {city.stateCode}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${
                                effectiveCityMaintenance
                                  ? 'bg-red-50 text-red-700 border-red-200'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  effectiveCityMaintenance
                                    ? 'bg-red-600'
                                    : 'bg-emerald-600'
                                }`}
                              />
                              {effectiveCityMaintenance
                                ? 'Em manutenção'
                                : 'Funcionando'}
                            </span>
                            {inheritedReason && (
                              <span className="text-[11px] font-semibold text-red-600">
                                ({inheritedReason})
                              </span>
                            )}
                          </div>

                          {ownCityMaintenance && (
                            <div className="mt-1.5 flex items-start justify-between gap-2 bg-red-50/60 border border-red-100 rounded-xl px-2.5 py-1.5">
                              <p className="text-xs text-slate-700 leading-snug">
                                {cityEntry?.message?.trim() ||
                                  DEFAULT_CITY_MAINTENANCE_MESSAGE}
                              </p>
                              <button
                                type="button"
                                disabled={saving}
                                onClick={() =>
                                  handleEditCityMessage(
                                    city.key,
                                    city.cityName,
                                    city.stateCode
                                  )
                                }
                                className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold cursor-pointer disabled:opacity-50"
                              >
                                <Pencil className="w-3 h-3" />
                                Editar
                              </button>
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={!effectiveCityMaintenance}
                          aria-label={
                            effectiveCityMaintenance
                              ? `Religar ${city.cityName} - ${city.stateCode}`
                              : `Colocar ${city.cityName} - ${city.stateCode} em manutenção`
                          }
                          disabled={saving}
                          onClick={() =>
                            handleToggleCity(
                              city.key,
                              city.cityName,
                              city.stateCode
                            )
                          }
                          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer disabled:opacity-50 ${
                            effectiveCityMaintenance
                              ? 'bg-red-500'
                              : 'bg-emerald-500'
                          }`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                              effectiveCityMaintenance
                                ? 'translate-x-1'
                                : 'translate-x-6'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Testes (Rede de Segurança) — recolhido por padrão dentro de Ajustes/Configurações */}
      {isMainAdmin && apiFetch && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <button
            type="button"
            onClick={() => setTestsOpen((v) => !v)}
            className="w-full px-4 py-3.5 sm:px-5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-orange-50 text-[#FF6A00] flex items-center justify-center shrink-0">
                <FlaskConical className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-slate-900">
                  Testes · Rede de Segurança
                </h3>
                <p className="text-xs text-slate-500">
                  Simular ou limpar pedidos travados fictícios (sem dinheiro real)
                  {simulationOrdersCount > 0
                    ? ` · ${simulationOrdersCount} simulação(ões) ativa(s)`
                    : ''}
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                testsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {testsOpen && (
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2 border-t border-slate-100 space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                Cria um pedido pago fictício atrasado para validar o alerta no topo do painel, atribuição manual e reembolso sem movimentar dinheiro real.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={simBusy}
                  onClick={() => void handleCreateSimulation('LOJA_NAO_ACEITOU_10MIN')}
                  className="h-9 px-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <BellRing className="w-3.5 h-3.5" />
                  <span>
                    {simBusy ? 'Processando...' : 'Simular: Loja não aceitou (>10 min)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={simBusy}
                  onClick={() => void handleCreateSimulation('SEM_ENTREGADOR_15MIN')}
                  className="h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Motorbike className="w-3.5 h-3.5" />
                  <span>
                    {simBusy ? 'Processando...' : 'Simular: Sem entregador (>15 min)'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={simBusy || simulationOrdersCount === 0}
                  onClick={() => void handleClearSimulations()}
                  className="h-9 px-3.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>
                    Remover simulações ({simulationOrdersCount})
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal de Confirmação (Ligar Manutenção / Editar Mensagem / Religar) */}
      {modalState && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden apk-modal-card">
            <div
              className={`px-4 sm:px-5 py-3.5 text-white flex items-center justify-between gap-3 shrink-0 ${
                modalState.mode === 'DISABLE_MAINTENANCE'
                  ? 'bg-emerald-600'
                  : 'bg-[#FF6A00]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {modalState.mode === 'DISABLE_MAINTENANCE' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <Wrench className="w-5 h-5 shrink-0" />
                )}
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold truncate">
                    {modalState.mode === 'DISABLE_MAINTENANCE'
                      ? 'Voltar ao normal'
                      : modalState.mode === 'EDIT_MESSAGE'
                      ? 'Editar mensagem de manutenção'
                      : 'Colocar em manutenção'}
                  </h3>
                  <p className="text-[11px] text-white/90 truncate">
                    {modalState.target.label}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => setModalState(null)}
                aria-label="Fechar"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleConfirmModal}
              className="p-4 sm:p-5 space-y-4 apk-modal-scroll"
            >
              {modalState.mode === 'DISABLE_MAINTENANCE' ? (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                  <p className="text-sm font-extrabold text-emerald-900">
                    Deseja encerrar a manutenção em {modalState.target.label}?
                  </p>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Ao confirmar, clientes, lojas e entregadores voltam ao funcionamento normal imediatamente em todos os aparelhos.
                  </p>
                </div>
              ) : (
                <>
                  {modalState.parentNotice && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900 leading-relaxed">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{modalState.parentNotice}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                      Mensagem que vai aparecer para as pessoas *
                    </label>
                    <textarea
                      required
                      rows={4}
                      maxLength={500}
                      value={modalState.message}
                      onChange={(e) =>
                        setModalState((prev) =>
                          prev && prev.mode !== 'DISABLE_MAINTENANCE'
                            ? { ...prev, message: e.target.value }
                            : prev
                        )
                      }
                      placeholder={DEFAULT_CITY_MAINTENANCE_MESSAGE}
                      className="w-full p-3 rounded-xl border border-slate-300 text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-[#FF6A00] resize-none"
                    />
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span>Pedidos já em andamento continuam até terminar.</span>
                      <span className="font-mono-num">
                        {modalState.message.length}/500
                      </span>
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setModalState(null)}
                  className="flex-1 h-11 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={
                    saving ||
                    (modalState.mode !== 'DISABLE_MAINTENANCE' &&
                      !modalState.message.trim())
                  }
                  className={`flex-1 h-11 rounded-xl text-white text-xs font-extrabold transition-colors disabled:opacity-40 cursor-pointer ${
                    modalState.mode === 'DISABLE_MAINTENANCE'
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {saving
                    ? 'Salvando...'
                    : modalState.mode === 'DISABLE_MAINTENANCE'
                    ? 'Confirmar e religar'
                    : modalState.mode === 'EDIT_MESSAGE'
                    ? 'Salvar mensagem'
                    : 'Confirmar manutenção'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
