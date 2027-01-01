import React, { useEffect, useMemo, useState } from 'react';
import { History, Loader2, Search } from 'lucide-react';
import {
  subscribeLojaHistorico,
  type LojaHistoricoEntry,
} from '../lib/loja-colaboradores.ts';

interface LojaHistoricoPanelProps {
  lojaId: number;
}

function isAutomaticEntry(entry: LojaHistoricoEntry): boolean {
  const acao = String(entry.acao || '').toUpperCase();
  if (
    acao === 'LOJA_FECHADA_AUTO' ||
    acao === 'LOJA_ABERTA_AUTO' ||
    acao === 'LOJA_PAUSADA_AUTO'
  ) {
    return true;
  }
  return /automaticamente/i.test(String(entry.descricao || ''));
}

function formatHistoryActorBadge(entry: LojaHistoricoEntry): string {
  if (isAutomaticEntry(entry)) return 'AUTO';
  if (entry.actorTipo === 'ADM') return 'ADM';
  if (entry.actorTipo === 'DONO' || entry.actorTipo === 'LOJA') return 'LOJA';
  const cleanedName = String(entry.actorNome || 'Colaborador')
    .replace(/\s*\(colaborador\)\s*$/i, '')
    .trim();
  return cleanedName || 'Colaborador';
}

function formatHistoryDescription(entry: LojaHistoricoEntry): string {
  const raw = String(entry.descricao || '');
  if (entry.actorTipo === 'DONO' || entry.actorTipo === 'LOJA') {
    return raw.replace(/^(\d{2}:\d{2}\s*-\s*)Dono\s+/, '$1Loja ');
  }
  if (entry.actorTipo === 'COLABORADOR') {
    const withoutSuffix = raw.replace(/\s+\(colaborador\)(?=\s|$)/i, '');
    const username = String(entry.actorUsername || '').trim().toLowerCase();
    if (
      username &&
      !withoutSuffix.toLowerCase().includes(`(${username})`)
    ) {
      const cleanedName = String(entry.actorNome || '')
        .replace(/\s*\(colaborador\)\s*$/i, '')
        .trim();
      if (cleanedName) {
        const escaped = cleanedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return withoutSuffix.replace(
          new RegExp(`^(\\d{2}:\\d{2}\\s*-\\s*${escaped})\\b`),
          `$1 (${username})`
        );
      }
    }
    return withoutSuffix;
  }
  return raw;
}

export const LojaHistoricoPanel: React.FC<LojaHistoricoPanelProps> = ({
  lojaId,
}) => {
  const [entries, setEntries] = useState<LojaHistoricoEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setLoading(true);
    setError(null);
    const unsubscribe = subscribeLojaHistorico(
      lojaId,
      (list) => {
        setEntries(list);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message || 'Não foi possível carregar o histórico.');
        setLoading(false);
      },
      250
    );
    return () => {
      unsubscribe();
    };
  }, [lojaId]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((entry) => {
      const badge = formatHistoryActorBadge(entry).toLowerCase();
      const desc = formatHistoryDescription(entry).toLowerCase();
      return (
        badge.includes(q) ||
        entry.actorNome.toLowerCase().includes(q) ||
        (entry.actorUsername || '').toLowerCase().includes(q) ||
        desc.includes(q)
      );
    });
  }, [entries, searchTerm]);

  return (
    <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-neutral-900">
              Histórico da loja
            </h3>
            <p className="text-xs text-neutral-500">
              Atualiza em tempo real direto do servidor. Mostra do mais recente para o mais antigo — ninguém apaga pelo painel.
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome..."
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-xs font-semibold focus:outline-none focus:border-[#FF6A00]"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-10 text-center text-xs font-bold text-neutral-500 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00]" />
          Carregando histórico...
        </div>
      ) : error ? (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <p className="py-8 text-center text-xs font-semibold text-neutral-500">
          {searchTerm.trim()
            ? 'Nenhum registro encontrado para essa busca.'
            : 'Nenhuma ação registrada ainda.'}
        </p>
      ) : (
        <div className="divide-y divide-[#FFF0E6] border border-[#FFD6BA] rounded-2xl overflow-hidden">
          {filtered.map((entry) => {
            const auto = isAutomaticEntry(entry);
            const badgeLabel = formatHistoryActorBadge(entry);
            const displayDesc = formatHistoryDescription(entry);
            const badgeClass = auto
              ? 'bg-amber-50 text-amber-800 border border-amber-200'
              : entry.actorTipo === 'ADM'
              ? 'bg-violet-50 text-violet-700 border border-violet-200'
              : entry.actorTipo === 'DONO' || entry.actorTipo === 'LOJA'
              ? 'bg-[#FFF0E6] text-[#FF6A00]'
              : 'bg-sky-50 text-sky-700 border border-sky-200';
            return (
              <div
                key={entry.id}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 bg-white hover:bg-[#FFFDFB]"
              >
                <p className="text-xs sm:text-sm font-semibold text-neutral-900 leading-snug">
                  {displayDesc}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${badgeClass}`}
                  >
                    {badgeLabel}
                  </span>
                  <span className="text-[11px] font-mono-num text-neutral-500 whitespace-nowrap">
                    {entry.dataLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
