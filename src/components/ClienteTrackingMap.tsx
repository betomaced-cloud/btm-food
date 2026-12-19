import React from 'react';
import { Bike, CheckCircle2, Clock, Package, Store } from 'lucide-react';
import { Entregador, Loja, Pedido } from '../types/btm.ts';

interface ClienteTrackingMapProps {
  pedido: Pedido;
  loja?: Loja;
  entregador?: Entregador | null;
}

export const ClienteTrackingMap: React.FC<ClienteTrackingMapProps> = ({
  pedido,
  loja,
  entregador,
}) => {
  const isRetirada = pedido.tipoEntrega === 'RETIRADA';
  const isProprio = pedido.entregadorOrigem === 'PROPRIO';
  const isOutForCustomer =
    pedido.status === 'EM_ENTREGA' &&
    (Boolean(pedido.coletadoLojaEm) || isProprio);
  const isDriverGoingToStore =
    pedido.status === 'EM_ENTREGA' && !isOutForCustomer && !isRetirada;

  const stepIndex =
    pedido.status === 'ENTREGUE'
      ? 3
      : isOutForCustomer || (isRetirada && pedido.status === 'PRONTO')
      ? 2
      : pedido.status === 'PRONTO' ||
        pedido.status === 'AGUARDANDO_ENTREGADOR' ||
        pedido.status === 'EM_ENTREGA' ||
        pedido.status === 'ACEITO'
      ? 1
      : 0;

  const timelineLabels = isRetirada
    ? ['Recebido', 'Preparando', 'Pronto p/ retirada', 'Retirado']
    : ['Recebido', 'Preparando', 'A caminho', 'Entregue'];

  const progressPct =
    stepIndex === 0 ? 15 : stepIndex === 1 ? 48 : stepIndex === 2 ? 82 : 100;

  let statusHeadline = 'Pedido recebido pela loja';
  let statusSubtitle = loja?.nome
    ? `Aguardando confirmação de ${loja.nome}`
    : 'Aguardando confirmação da loja';

  if (pedido.status === 'ENTREGUE') {
    statusHeadline = isRetirada ? 'Pedido retirado!' : 'Pedido entregue!';
    statusSubtitle = 'Entrega concluída com sucesso.';
  } else if (isOutForCustomer) {
    if (pedido.chegouClienteEm) {
      statusHeadline = 'Entregador chegou no endereço!';
      statusSubtitle = 'Informe o código de 4 dígitos para receber seu pedido.';
    } else {
      statusHeadline = 'Pedido saiu para entrega';
      statusSubtitle = isProprio
        ? 'O entregador próprio da loja está a caminho do seu endereço.'
        : 'Seu pedido está a caminho do seu endereço.';
    }
  } else if (isDriverGoingToStore) {
    statusHeadline = pedido.chegouLojaEm
      ? 'Entregador na loja'
      : 'Entregador indo até a loja';
    statusSubtitle = pedido.chegouLojaEm
      ? 'Aguardando a retirada do seu pedido para sair para entrega.'
      : 'Seu entregador já aceitou e está indo buscar o pedido na loja.';
  } else if (pedido.status === 'AGUARDANDO_ENTREGADOR' || pedido.status === 'PRONTO') {
    statusHeadline = 'Pedido pronto na loja';
    statusSubtitle = isProprio
      ? 'Aguardando saída do entregador da loja.'
      : 'Chamando entregador disponível para retirar seu pedido.';
  } else if (pedido.status === 'ACEITO') {
    statusHeadline = 'Pedido em preparo';
    statusSubtitle = loja?.nome
      ? `${loja.nome} aceitou e está preparando seu pedido.`
      : 'A loja aceitou e está preparando seu pedido.';
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-[#FFD6BA] bg-white shadow-xs">
      <div className="px-4 py-3 bg-[#FF6A00] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2.5 font-bold min-w-0">
          {entregador ? (
            <div className="w-8 h-8 rounded-full border-2 border-white bg-white/20 overflow-hidden flex items-center justify-center shrink-0">
              {entregador.fotoRosto ? (
                <img
                  src={entregador.fotoRosto}
                  alt={entregador.nome}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Bike className="w-4 h-4 text-white" />
              )}
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              {pedido.status === 'ENTREGUE' ? (
                <CheckCircle2 className="w-4 h-4 text-white" />
              ) : isOutForCustomer || isProprio ? (
                <Bike className="w-4 h-4 text-white" />
              ) : pedido.status === 'PRONTO' || pedido.status === 'AGUARDANDO_ENTREGADOR' ? (
                <Package className="w-4 h-4 text-white" />
              ) : pedido.status === 'ACEITO' ? (
                <Store className="w-4 h-4 text-white" />
              ) : (
                <Clock className="w-4 h-4 text-white" />
              )}
            </div>
          )}
          <div className="min-w-0">
            <span className="block font-extrabold truncate">{statusHeadline}</span>
            <span className="text-[11px] font-medium text-white/90 block truncate">
              {entregador ? `${entregador.nome} · ${statusSubtitle}` : statusSubtitle}
            </span>
          </div>
        </div>
      </div>

      {/* Barrinha de status de entrega */}
      <div className="px-4 py-3.5 bg-[#FFFDFB] space-y-2.5">
        <div className="h-2 w-full rounded-full bg-[#FFF0E6] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#FF6A00] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="grid grid-cols-4 gap-1 text-[10px] sm:text-[11px] font-bold text-center">
          {timelineLabels.map((label, idx) => (
            <div key={label} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  idx <= stepIndex ? 'bg-[#FF6A00]' : 'bg-[#FFF0E6]'
                }`}
              />
              <span
                className={
                  idx <= stepIndex ? 'text-[#FF6A00]' : 'text-neutral-400'
                }
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
