import React from 'react';
import { Clock } from 'lucide-react';
import {
  getLastAccessInfo,
  type LastAccessFilterMode,
  type LastAccessSortMode,
} from '../lib/last-access.ts';

interface AdmLastAccessLineProps {
  ultimoAcesso?: string | null;
  nowMs: number;
  variant?: 'inline' | 'onOrange' | 'card';
}

export const AdmLastAccessLine: React.FC<AdmLastAccessLineProps> = ({
  ultimoAcesso,
  nowMs,
  variant = 'inline',
}) => {
  const info = getLastAccessInfo(ultimoAcesso, nowMs);

  const dotClass = info.isOnline
    ? 'bg-emerald-500'
    : info.hasRecord
    ? info.inactiveMs !== null && info.inactiveMs >= 7 * 24 * 60 * 60 * 1000
      ? 'bg-red-500'
      : 'bg-amber-500'
    : 'bg-slate-400';

  if (variant === 'card') {
    return (
      <div
        className={`rounded-2xl p-3.5 border ${
          info.isOnline
            ? 'bg-emerald-50/70 border-emerald-200/80'
            : info.hasRecord &&
              info.inactiveMs !== null &&
              info.inactiveMs >= 7 * 24 * 60 * 60 * 1000
            ? 'bg-red-50/60 border-red-200/80'
            : 'bg-slate-50 border-slate-200/70'
        }`}
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Clock className="w-3 h-3 text-[#FF6A00] shrink-0" />
          Último acesso
        </p>
        <p className="font-mono-num text-xs sm:text-sm font-extrabold text-slate-900 mt-1">
          {info.hasRecord ? info.formattedDateTime : 'Sem registro'}
        </p>
        <p
          className={`text-[11px] font-extrabold mt-0.5 inline-flex items-center gap-1.5 ${
            info.isOnline
              ? 'text-emerald-700'
              : info.hasRecord &&
                info.inactiveMs !== null &&
                info.inactiveMs >= 7 * 24 * 60 * 60 * 1000
              ? 'text-red-700'
              : info.hasRecord
              ? 'text-amber-700'
              : 'text-slate-500'
          }`}
        >
          <span className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`} />
          <span>{info.statusLabel}</span>
        </p>
      </div>
    );
  }

  if (variant === 'onOrange') {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-white/95">
        <span className="inline-flex items-center gap-1.5 font-extrabold">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ring-1 ring-white/60 ${dotClass}`}
          />
          {info.hasRecord ? info.statusLabel : 'Sem registro'}
        </span>
        <span className="opacity-80">·</span>
        <span className="font-mono-num font-semibold">{info.dateTimeLabel}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
      <span
        className={`inline-flex items-center gap-1 font-extrabold ${
          info.isOnline
            ? 'text-emerald-700'
            : info.hasRecord &&
              info.inactiveMs !== null &&
              info.inactiveMs >= 7 * 24 * 60 * 60 * 1000
            ? 'text-red-700'
            : info.hasRecord
            ? 'text-amber-700'
            : 'text-slate-500'
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} />
        {info.hasRecord ? info.statusLabel : 'Sem registro'}
      </span>
      <span className="text-slate-300" aria-hidden="true">
        ·
      </span>
      <span className="text-slate-600 font-mono-num">{info.dateTimeLabel}</span>
    </div>
  );
};

interface AdmLastAccessControlsProps {
  sortMode: LastAccessSortMode;
  onSortChange: (mode: LastAccessSortMode) => void;
  filterMode: LastAccessFilterMode;
  onFilterChange: (mode: LastAccessFilterMode) => void;
}

export const AdmLastAccessControls: React.FC<AdmLastAccessControlsProps> = ({
  sortMode,
  onSortChange,
  filterMode,
  onFilterChange,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
        <span className="whitespace-nowrap">Situação:</span>
        <select
          value={filterMode}
          onChange={(e) => onFilterChange(e.target.value as LastAccessFilterMode)}
          className="h-9 px-2.5 rounded-xl border border-orange-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#FF6A00] cursor-pointer"
        >
          <option value="TODOS">Todas</option>
          <option value="ONLINE">Online agora</option>
          <option value="OFFLINE">Offline / Inativos</option>
          <option value="INATIVO_7D">Inativos há 7+ dias</option>
          <option value="INATIVO_30D">Inativos há 30+ dias</option>
          <option value="SEM_REGISTRO">Sem registro</option>
        </select>
      </label>

      <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
        <span className="whitespace-nowrap">Ordenar:</span>
        <select
          value={sortMode}
          onChange={(e) => onSortChange(e.target.value as LastAccessSortMode)}
          className="h-9 px-2.5 rounded-xl border border-orange-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#FF6A00] cursor-pointer"
        >
          <option value="PADRAO">Padrão</option>
          <option value="MAIS_INATIVO">Mais tempo inativo</option>
          <option value="ONLINE_PRIMEIRO">Online / mais recente</option>
        </select>
      </label>
    </div>
  );
};
