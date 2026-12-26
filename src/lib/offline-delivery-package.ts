import type { Loja, OrderItem, Pedido } from '../types/btm.ts';
import {
  canDriverSeeCustomerName,
  extractPedidoPinHash,
} from './delivery-pin.ts';

export const STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY =
  'btm_offline_delivery_packages_v1';
export const OFFLINE_PACKAGE_UPDATED_EVENT = 'btm:offline-delivery-package-updated';

export interface OfflineDeliveryPackage {
  pedidoId: number;
  entregadorId: number;
  lojaId: number;
  lojaNome: string;
  lojaEndereco: string;
  lojaLat: number;
  lojaLng: number;
  clienteNome: string;
  enderecoEntrega: string;
  destinoLat: number;
  destinoLng: number;
  valorEntregador: string;
  formaPagamento: Pedido['formaPagamento'];
  valorTotal: string;
  itens: OrderItem[];
  codigoEntregaHash: string;
  temCodigoEntrega: boolean;
  savedAt: string;
  mapTilesCached: number;
  routeCached: boolean;
  mapReady: boolean;
  rotaFretePolyline?: string;
  rotaFreteDistanciaKm?: number;
  rotaFreteDuracaoMin?: number | null;
  rotaFreteOrigem?: string;
  rotaColetaPolyline?: string;
  rotaColetaDistanciaKm?: number | null;
  rotaColetaDuracaoMin?: number | null;
  rotaColetaOrigem?: string;
}

const inFlightPrefetches = new Map<number, Promise<OfflineDeliveryPackage | null>>();

function emitPackageUpdate(pedidoId: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent(OFFLINE_PACKAGE_UPDATED_EVENT, { detail: { pedidoId } })
    );
  } catch {
    // ignore
  }
}

export function readOfflineDeliveryPackages(): OfflineDeliveryPackage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is OfflineDeliveryPackage =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.pedidoId === 'number' &&
        typeof item.entregadorId === 'number'
    );
  } catch {
    return [];
  }
}

function writeOfflineDeliveryPackages(items: OfflineDeliveryPackage[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY);
    } else {
      // Keep at most 10 most recent packages to keep localStorage lightweight
      const trimmed = items.slice(-10);
      window.localStorage.setItem(
        STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY,
        JSON.stringify(trimmed)
      );
    }
  } catch {
    // ignore quota errors
  }
}

export function getOfflineDeliveryPackage(
  pedidoId: number
): OfflineDeliveryPackage | null {
  return (
    readOfflineDeliveryPackages().find((p) => p.pedidoId === pedidoId) ?? null
  );
}

export function saveOfflineDeliveryPackage(pkg: OfflineDeliveryPackage): void {
  const existing = readOfflineDeliveryPackages().filter(
    (p) => p.pedidoId !== pkg.pedidoId
  );
  writeOfflineDeliveryPackages([...existing, pkg]);
  emitPackageUpdate(pkg.pedidoId);
}

export function removeOfflineDeliveryPackage(pedidoId: number): void {
  const existing = readOfflineDeliveryPackages();
  const next = existing.filter((p) => p.pedidoId !== pedidoId);
  if (next.length !== existing.length) {
    writeOfflineDeliveryPackages(next);
    emitPackageUpdate(pedidoId);
  }
}

export function clearOfflineDeliveryPackages(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_OFFLINE_DELIVERY_PACKAGES_KEY);
  } catch {
    // ignore
  }
}

/**
 * Immediately saves the order, customer delivery address, store details, and
 * non-reversible 4-digit PIN hash onto the driver's phone, then downloads the
 * 3D map tiles and OSRM route corridor into IndexedDB so navigation and code
 * confirmation continue seamlessly without internet.
 */
export async function prefetchDeliveryOfflinePackage(params: {
  pedido: Pedido;
  loja?: Loja | null;
  entregadorId: number;
  driverCoords?: { lat: number; lng: number } | null;
}): Promise<OfflineDeliveryPackage | null> {
  const { pedido, loja, entregadorId, driverCoords } = params;
  if (!pedido || !Number.isFinite(pedido.id)) return null;

  const existing = getOfflineDeliveryPackage(pedido.id);
  const pinHash =
    extractPedidoPinHash(pedido) || existing?.codigoEntregaHash || '';

  const basePkg: OfflineDeliveryPackage = {
    pedidoId: pedido.id,
    entregadorId,
    lojaId: pedido.lojaId,
    lojaNome: loja?.nome ?? existing?.lojaNome ?? `Loja #${pedido.lojaId}`,
    lojaEndereco: loja?.endereco ?? existing?.lojaEndereco ?? '',
    lojaLat:
      typeof loja?.lat === 'number' && Number.isFinite(loja.lat)
        ? loja.lat
        : existing?.lojaLat ?? pedido.destinoLat,
    lojaLng:
      typeof loja?.lng === 'number' && Number.isFinite(loja.lng)
        ? loja.lng
        : existing?.lojaLng ?? pedido.destinoLng,
    clienteNome: canDriverSeeCustomerName(pedido)
      ? pedido.clienteNome || existing?.clienteNome || 'Cliente'
      : '',
    enderecoEntrega: pedido.enderecoEntrega || existing?.enderecoEntrega || '',
    destinoLat: pedido.destinoLat,
    destinoLng: pedido.destinoLng,
    valorEntregador: pedido.valorEntregador,
    formaPagamento: pedido.formaPagamento,
    valorTotal: pedido.formaPagamento === 'DINHEIRO' ? pedido.valorTotal : '0.00',
    itens: Array.isArray(pedido.itens) ? pedido.itens : existing?.itens ?? [],
    codigoEntregaHash: pinHash,
    temCodigoEntrega: Boolean(pinHash || pedido.temCodigoEntrega),
    savedAt: new Date().toISOString(),
    mapTilesCached: existing?.mapTilesCached ?? 0,
    routeCached:
      Boolean(pedido.rotaFretePolyline || existing?.rotaFretePolyline) ||
      Boolean(existing?.routeCached),
    mapReady: existing?.mapReady ?? false,
    ...(pedido.rotaFretePolyline || existing?.rotaFretePolyline
      ? { rotaFretePolyline: pedido.rotaFretePolyline || existing?.rotaFretePolyline }
      : {}),
    ...(typeof pedido.rotaFreteDistanciaKm === 'number' || typeof pedido.distanciaKm === 'number'
      ? {
          rotaFreteDistanciaKm:
            typeof pedido.rotaFreteDistanciaKm === 'number' && pedido.rotaFreteDistanciaKm > 0
              ? pedido.rotaFreteDistanciaKm
              : pedido.distanciaKm,
        }
      : {}),
    ...(typeof pedido.rotaFreteDuracaoMin === 'number'
      ? { rotaFreteDuracaoMin: pedido.rotaFreteDuracaoMin }
      : {}),
    ...(pedido.rotaFreteOrigem ? { rotaFreteOrigem: pedido.rotaFreteOrigem } : {}),
    ...(pedido.rotaColetaPolyline || existing?.rotaColetaPolyline
      ? { rotaColetaPolyline: pedido.rotaColetaPolyline || existing?.rotaColetaPolyline }
      : {}),
    ...(typeof pedido.rotaColetaDistanciaKm === 'number'
      ? { rotaColetaDistanciaKm: pedido.rotaColetaDistanciaKm }
      : {}),
    ...(typeof pedido.rotaColetaDuracaoMin === 'number'
      ? { rotaColetaDuracaoMin: pedido.rotaColetaDuracaoMin }
      : {}),
    ...(pedido.rotaColetaOrigem ? { rotaColetaOrigem: pedido.rotaColetaOrigem } : {}),
  };

  // Persist order + customer address + hidden PIN hash synchronously right away
  saveOfflineDeliveryPackage(basePkg);

  // If offline or already downloaded for this order, return immediately
  if (
    (typeof navigator !== 'undefined' && navigator.onLine === false) ||
    (existing?.mapReady && existing?.routeCached)
  ) {
    return basePkg;
  }

  const running = inFlightPrefetches.get(pedido.id);
  if (running) return running;

  const task = (async (): Promise<OfflineDeliveryPackage | null> => {
    try {
      const { prefetchDeliveryCorridorMapAndRoutes } = await import(
        './offline-map-packs.ts'
      );
      const result = await prefetchDeliveryCorridorMapAndRoutes({
        pedidoId: pedido.id,
        store: { lat: basePkg.lojaLat, lng: basePkg.lojaLng },
        customer: { lat: basePkg.destinoLat, lng: basePkg.destinoLng },
        driver: driverCoords ?? null,
        hasSavedFreight: Boolean(basePkg.rotaFretePolyline),
        hasSavedPickup: Boolean(basePkg.rotaColetaPolyline),
      });

      const updatedPkg: OfflineDeliveryPackage = {
        ...basePkg,
        savedAt: new Date().toISOString(),
        mapTilesCached: Math.max(basePkg.mapTilesCached, result.tilesReady),
        routeCached: basePkg.routeCached || result.routeCached,
        mapReady: result.tilesReady > 0 || basePkg.mapReady,
      };
      saveOfflineDeliveryPackage(updatedPkg);
      return updatedPkg;
    } catch {
      return basePkg;
    } finally {
      inFlightPrefetches.delete(pedido.id);
    }
  })();

  inFlightPrefetches.set(pedido.id, task);
  return task;
}
