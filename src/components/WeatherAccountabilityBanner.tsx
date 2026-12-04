import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Lock,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import {
  AVISO_RESPONSABILIDADE_CLIMA,
  PedidoClimaRegistro,
  formatClimaDeclaracaoLabel,
  formatDateTime,
} from '../types/btm.ts';

export const WeatherResponsibilityWarningBox: React.FC<{
  compact?: boolean;
}> = ({ compact = false }) => {
  return (
    <div className="w-full min-w-0 bg-red-50 border-2 border-red-400 rounded-2xl p-3 sm:p-3.5 space-y-2 text-xs text-red-950 overflow-hidden">
      <div className="flex items-start gap-2 min-w-0">
        <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
        <p className="min-w-0 flex-1 font-extrabold text-red-700 leading-relaxed break-words whitespace-normal">
          {AVISO_RESPONSABILIDADE_CLIMA}
        </p>
      </div>
      {!compact && (
        <ul className="space-y-1 text-[11px] text-red-900 list-disc pl-5 leading-relaxed break-words whitespace-normal">
          <li>
            <strong>Entregador:</strong> se marcar &ldquo;Tempo bom&rdquo; e depois
            mandar no chat que agarrou no barro, a culpa é dele — paga o pedido
            se não houver entrega e devolução para o cliente.
          </li>
          <li>
            <strong>Cliente:</strong> se marcar &ldquo;Estrada pavimentada&rdquo; em
            endereço de Estrada de chão e o entregador agarrar no barro, a culpa
            é do cliente — o sistema muda sozinho para &ldquo;Estrada de
            chão&rdquo; e trava (só a loja corrige com prova).
          </li>
          <li>
            <strong>Loja:</strong> se marcar &ldquo;Tempo bom&rdquo; mentindo
            para vender e o entregador agarrar, a culpa é da loja — ela responde
            pelo prejuízo.
          </li>
        </ul>
      )}
    </div>
  );
};

export const OrderClimaProofCard: React.FC<{
  registro?: PedidoClimaRegistro | null;
  pedidoId?: number;
}> = ({ registro, pedidoId }) => {
  const [showLog, setShowLog] = useState(false);

  if (!registro) return null;

  const incidente = registro.incidenteBarro;

  return (
    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-extrabold text-[#FF6A00]">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          Registro de Tempo &amp; Estrada{pedidoId ? ` · Pedido #${pedidoId}` : ''}
        </span>
        <span className="text-[10px] font-bold text-neutral-600 bg-white border border-[#FFD6BA] px-2 py-0.5 rounded-md">
          Prova imutável (não editável)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
        <div className="bg-white border border-[#FFD6BA] rounded-xl p-2 space-y-0.5">
          <span className="text-[10px] font-bold text-neutral-500 block">
            Cliente ({registro.clienteNome})
          </span>
          <strong
            className={
              registro.clienteTipoEndereco === 'ESTRADA_DE_CHAO'
                ? 'text-amber-800'
                : 'text-emerald-700'
            }
          >
            {registro.clienteTipoEndereco === 'ESTRADA_DE_CHAO'
              ? 'Estrada de chão'
              : 'Estrada pavimentada'}
          </strong>
          <span className="block text-[10px] text-neutral-400 font-mono-num">
            {formatDateTime(registro.clienteDeclaradoEm)}
          </span>
        </div>

        <div className="bg-white border border-[#FFD6BA] rounded-xl p-2 space-y-0.5">
          <span className="text-[10px] font-bold text-neutral-500 block">
            Loja ({registro.lojaNome})
          </span>
          <strong
            className={
              registro.lojaClima === 'MAU_TEMPO'
                ? 'text-red-700'
                : registro.lojaClima === 'TEMPO_BOM'
                ? 'text-emerald-700'
                : 'text-neutral-500'
            }
          >
            {formatClimaDeclaracaoLabel(registro.lojaClima)}
          </strong>
          <span className="block text-[10px] text-neutral-400 font-mono-num">
            {registro.lojaDeclaradoEm
              ? formatDateTime(registro.lojaDeclaradoEm)
              : 'Sem hora registrada'}
          </span>
        </div>

        <div className="bg-white border border-[#FFD6BA] rounded-xl p-2 space-y-0.5">
          <span className="text-[10px] font-bold text-neutral-500 block">
            Entregador ({registro.entregadorNome || 'Aguardando'})
          </span>
          <strong
            className={
              registro.entregadorClima === 'MAU_TEMPO'
                ? 'text-red-700'
                : registro.entregadorClima === 'TEMPO_BOM'
                ? 'text-emerald-700'
                : 'text-neutral-500'
            }
          >
            {registro.entregadorNome
              ? formatClimaDeclaracaoLabel(registro.entregadorClima)
              : 'Aguardando aceite'}
          </strong>
          <span className="block text-[10px] text-neutral-400 font-mono-num">
            {registro.entregadorDeclaradoEm
              ? formatDateTime(registro.entregadorDeclaradoEm)
              : '-'}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] bg-white border border-[#FFD6BA] rounded-xl px-2.5 py-1.5 text-neutral-700 min-w-0">
        {registro.openMeteoChuvaForte ? (
          <CloudRain className="w-3.5 h-3.5 text-red-600 shrink-0" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
        )}
        <span className="flex-1 min-w-0 break-words">
          <strong>Previsão Open-Meteo:</strong> {registro.openMeteoResumo}
        </span>
        <span className="text-[10px] text-neutral-400 font-mono-num shrink-0">
          {formatDateTime(registro.openMeteoConsultadoEm)}
        </span>
      </div>

      {incidente && (
        <div className="bg-red-50 border-2 border-red-400 rounded-xl p-3 space-y-1 text-red-950 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-red-700 break-words">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              RESPONSABILIDADE DEFINIDA:{' '}
              {incidente.responsavel === 'ENTREGADOR'
                ? 'CULPA DO ENTREGADOR'
                : incidente.responsavel === 'CLIENTE'
                ? 'CULPA DO CLIENTE'
                : incidente.responsavel === 'LOJA'
                ? 'CULPA DA LOJA'
                : 'OCORRÊNCIA REGISTRADA'}
            </span>
            <span className="text-[10px] font-mono-num text-red-700 shrink-0">
              {formatDateTime(incidente.reportadoEm)}
            </span>
          </div>
          <p className="text-[11px] font-bold leading-relaxed">
            {incidente.resumoResponsabilidade}
          </p>
          <p className="text-[11px] text-red-800">
            Relato de <strong>{incidente.reportadoPor}</strong>: &ldquo;
            {incidente.mensagem}&rdquo;
          </p>
        </div>
      )}

      {Array.isArray(registro.eventos) && registro.eventos.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowLog((v) => !v)}
            className="text-[11px] font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1"
          >
            {showLog ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            {showLog
              ? 'Ocultar histórico completo de provas'
              : `Ver histórico completo de provas (${registro.eventos.length})`}
          </button>
          {showLog && (
            <div className="mt-2 space-y-1.5 border-t border-[#FFD6BA] pt-2">
              {registro.eventos.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white border border-[#FFD6BA] rounded-lg px-2.5 py-1.5 text-[11px] space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-extrabold text-[#FF6A00]">
                      {ev.papel} · {ev.autorNome}
                    </span>
                    <span className="font-mono-num text-neutral-500">
                      {formatDateTime(ev.registradoEm)}
                    </span>
                  </div>
                  <p className="text-neutral-700">{ev.descricao}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
