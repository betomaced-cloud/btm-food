import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ClienteAvatar } from './ClienteAvatar';
import { QRCodeSVG } from 'qrcode.react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Banknote,
  Bike,
  Bot,
  Briefcase,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  CloudRain,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Flame,
  Gift,
  HeartHandshake,
  Home,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  Minus,
  Pencil,
  Plus,
  QrCode,
  RefreshCw,
  Scale,
  Search,
  ShoppingBag,
  Square,
  Star,
  Store,
  Tag,
  Trash2,
  Volume2,
  VolumeX,
  Wallet,
  Wrench,
  X,
} from 'lucide-react';
import { PasswordInput } from './PortalChrome.tsx';
import {
  CepAddressInput,
  composeAddressFromParts,
  formatCepMask,
  geocodeBrazilianAddressClient,
  lookupCepAddress,
  stripCepDigits,
} from './CepAddressFields.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { isAiStudioEditMode } from '../lib/runtime-mode.ts';
import {
  resolveProductImageUrl,
  resolveStoreImageUrl,
} from '../lib/smart-food-image.ts';
import {
  EMPTY_MAINTENANCE_CONFIG,
  type MaintenanceConfig,
  isOrderInProgressStatus,
  resolveMaintenanceForLocation,
} from '../lib/maintenance-regions.ts';
import {
  ALEGRE_ES_CENTER,
  BootstrapData,
  ClientPricingQuote,
  Cliente,
  BTMFOOD_LOGO_URL,
  BTMFOOD_PROMO_COMBO_URL,
  BTMFOOD_PROMO_PIZZA_URL,
  CARD_INSTALLMENT_RATES,
  ChamadoSuporte,
  Entregador,
  Loja,
  MenuItem,
  MercadoPagoMode,
  MercadoPagoPublicConfig,
  OrderMercadoPagoPayment,
  Pedido,
  SavedMercadoPagoCard,
  TipoEntrega,
  WalletTopUpPayment,
  BLOCKED_DELIVERED_CANCEL_LOG,
  areSameCity,
  calculateCustomerStoreFreight,
  canClienteCancelPedido,
  computeCardInstallmentDetails,
  CustomerStoreFreightInfo,
  evaluateOrderWeightRules,
  evaluatePedidoTravado,
  formatBRL,
  formatCentsBRL,
  formatDateTime,
  formatOrderStatusLabel,
  formatWeightKg,
  fromCents,
  getAvailableDriversForStore,
  getDeliveryAutoConfirmRemainingMs,
  getEffectiveLojaCoverageKm,
  getMaxCardInstallmentsForAmount,
  getPlatformPixConfig,
  haversineKm,
  isAguaEGasCategory,
  isDeliveryAutoConfirmedByApp,
  isDeliveryCategory,
  isFarmaciaCategory,
  isOrderRatedByCustomer,
  isSupermercadoCategory,
  isValidCpf,
  isValidEmail,
  maskCpf,
  parseCaixaAjusteFinanceiro,
  parseDeliveryPricingRules,
  parseGfoodPlatformRules,
  stripDocumentDigits,
  toCents,
} from '../types/btm.ts';
import {
  fetchFreshClienteSaldoFromFirestore,
  isPortalScopedAuthEmail,
} from '../lib/firestore-api.ts';
import { auth, toFriendlyClientError } from '../lib/firebase.ts';
import {
  ADMIN_EMAIL_LOCKED_MSG,
  isProtectedAdminEmailAccount,
  isProtectedAdminEmailSync,
} from '../lib/firestore-adm.ts';
import {
  ensureMercadoPagoSecurityLoaded,
  getMercadoPagoDeviceSessionId,
  tokenizeCardWithMercadoPago,
  tokenizeSavedCardWithMercadoPago,
} from '../lib/mercadopago-client.ts';
import type { PortalMenuSignal } from '../App.tsx';
import { ClienteTrackingMap } from './ClienteTrackingMap.tsx';
import { ClientePickupGpsMap } from './ClientePickupGpsMap.tsx';
import { AddressPinMap, PinCoords } from './AddressPinMap.tsx';
import { OrderChatBox } from './OrderChatBox.tsx';
import { WeatherResponsibilityWarningBox } from './WeatherAccountabilityBanner.tsx';
import {
  EmailVerificationModal,
  PendingEmailVerification,
} from './EmailVerificationModal.tsx';
import {
  SupportRobotChat,
  type SupportTicketSubmission,
} from './SupportRobotChat.tsx';
import {
  isLegacyStorePlaceholderCoords,
  isValidNonZeroCoords,
} from '../lib/geo-validation.ts';
import { ClientFoodCarousel } from './ClientFoodCarousel.tsx';
import type { SavedClientAddress } from '../types/btm.ts';
import {
  fetchStoreRouteDistances,
  getCachedStoreRouteDistance,
  isValidRouteCoord,
  type StoreRouteDistanceEntry,
} from '../lib/route-distance.ts';

type ClientAddressKind = 'CASA' | 'TRABALHO' | 'OUTRO';

function detectAddressKind(addr: {
  id?: string;
  tipo?: ClientAddressKind;
  apelido?: string;
}): ClientAddressKind {
  if (addr.tipo === 'CASA' || addr.tipo === 'TRABALHO' || addr.tipo === 'OUTRO') {
    return addr.tipo;
  }
  const idLower = String(addr.id ?? '').toLowerCase();
  const labelNorm = String(addr.apelido ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  if (
    idLower === 'casa' ||
    idLower === 'principal' ||
    labelNorm === 'casa' ||
    labelNorm === 'endereco principal' ||
    labelNorm.startsWith('minha casa')
  ) {
    return 'CASA';
  }
  if (
    idLower === 'trabalho' ||
    labelNorm === 'trabalho' ||
    labelNorm === 'servico' ||
    labelNorm.startsWith('meu trabalho')
  ) {
    return 'TRABALHO';
  }
  return 'OUTRO';
}

function getClientAddressesStorageKey(clienteId?: number | null): string {
  return `btmfood_client_addresses_v1_${clienteId ?? 'guest'}`;
}

function getLegacySavedCardsStorageKey(clienteId?: number | null): string {
  return `btmfood_saved_cards_v1_${clienteId ?? 'guest'}`;
}

function formatCardNumberInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatCardExpiryInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

interface CartEntry {
  cartKey: string;
  item: MenuItem;
  qtd: number;
  montagemEscolha?: string;
  opcoesIds?: string[];
  precoUnitario: number;
  pesoUnitarioKg: number;
}

function formatStoreDistanceKm(km: number): string {
  return `${km.toFixed(1).replace('.', ',')} km`;
}

function getStoreRating(lojaId: number): string {
  const ratings = ['4,9', '4,8', '4,7', '4,9', '4,8'];
  return ratings[Math.abs(lojaId) % ratings.length] ?? '4,8';
}

function normalizeCityText(raw: string): string {
  return String(raw || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

const LEGACY_MANUAL_REGION_STORAGE_KEY = 'btm_last_known_region_city_v1';

function clearLegacyManualRegionStorage(): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(LEGACY_MANUAL_REGION_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

type PromoSubCategory = 'COMBOS' | 'LANCHES' | 'PIZZAS' | 'MARMITAS' | 'DOCES';

function resolvePromoSubCategory(item: MenuItem): PromoSubCategory | null {
  const cat = normalizeCityText(item.categoriaCardapio || '');
  const itemName = normalizeCityText(item.nome || '');

  // Açaí nunca deve aparecer em nenhum dos dois banners promocionais
  if (/\bacai\b|acaiteria/.test(itemName)) {
    return null;
  }
  if (!cat) {
    return null;
  }
  if (
    /\bacai\b|acaiteria/.test(cat) &&
    !/doce|sobremesa|bolo|confeitaria|doceria|torta|pudim|brownie|churros/.test(cat)
  ) {
    return null;
  }

  if (/\bcombo(s)?\b/.test(cat)) {
    return 'COMBOS';
  }
  if (
    /\blanche(s)?\b|lanchonete|hamburgu|burgu|sanduich|hot\s*dog|cachorro\s*quente/.test(
      cat
    )
  ) {
    return /\bcombo(s)?\b/.test(itemName) ? 'COMBOS' : 'LANCHES';
  }
  if (/\bpizza(s)?\b|pizzaria/.test(cat)) {
    return 'PIZZAS';
  }
  if (/\bmarmit|quentinha/.test(cat)) {
    return 'MARMITAS';
  }
  if (
    /\bdoce(s)?\b|sobremesa|confeitaria|doceria|\bbolo(s)?\b|\btorta(s)?\b|brigadeir|brownie|churros|sorvet/.test(
      cat
    )
  ) {
    return 'DOCES';
  }
  return null;
}

const REGIONAL_CITY_COORDS: Record<string, { label: string; lat: number; lng: number }> = {
  alegre: { label: 'Alegre', lat: -20.7636, lng: -41.5331 },
  ibitirama: { label: 'Ibitirama', lat: -20.5419, lng: -41.6672 },
  guacui: { label: 'Guaçuí', lat: -20.7747, lng: -41.6789 },
  'jeronimo monteiro': { label: 'Jerônimo Monteiro', lat: -20.7892, lng: -41.3953 },
  'cachoeiro de itapemirim': { label: 'Cachoeiro de Itapemirim', lat: -20.8492, lng: -41.1128 },
  cachoeiro: { label: 'Cachoeiro de Itapemirim', lat: -20.8492, lng: -41.1128 },
  'muniz freire': { label: 'Muniz Freire', lat: -20.4642, lng: -41.4131 },
  iuna: { label: 'Iúna', lat: -20.3458, lng: -41.5358 },
  irupi: { label: 'Irupi', lat: -20.345, lng: -41.6414 },
  ibatiba: { label: 'Ibatiba', lat: -20.2339, lng: -41.5106 },
  'conceicao do castelo': { label: 'Conceição do Castelo', lat: -20.3653, lng: -41.2439 },
  brejetuba: { label: 'Brejetuba', lat: -20.1456, lng: -41.2903 },
  lajinha: { label: 'Lajinha', lat: -20.1508, lng: -41.6161 },
  manhuacu: { label: 'Manhuaçu', lat: -20.2581, lng: -42.0336 },
  'dores do rio preto': { label: 'Dores do Rio Preto', lat: -20.6889, lng: -41.8447 },
  'divino de sao lourenco': { label: 'Divino de São Lourenço', lat: -20.6203, lng: -41.6861 },
  castelo: { label: 'Castelo', lat: -20.6036, lng: -41.1847 },
  'sao jose do calcado': { label: 'São José do Calçado', lat: -21.0253, lng: -41.6544 },
  'bom jesus do norte': { label: 'Bom Jesus do Norte', lat: -21.1119, lng: -41.6719 },
  'mimoso do sul': { label: 'Mimoso do Sul', lat: -21.0642, lng: -41.3664 },
  apiaca: { label: 'Apiacá', lat: -21.1544, lng: -41.5681 },
  'vargem alta': { label: 'Vargem Alta', lat: -20.6714, lng: -41.0069 },
  'venda nova do imigrante': { label: 'Venda Nova do Imigrante', lat: -20.3267, lng: -41.1322 },
  vitoria: { label: 'Vitória', lat: -20.3155, lng: -40.3128 },
  'vila velha': { label: 'Vila Velha', lat: -20.3297, lng: -40.2925 },
  serra: { label: 'Serra', lat: -20.1211, lng: -40.3074 },
  cariacica: { label: 'Cariacica', lat: -20.2632, lng: -40.4165 },
  guarapari: { label: 'Guarapari', lat: -20.6739, lng: -40.4997 },
  marataizes: { label: 'Marataízes', lat: -21.0433, lng: -40.8244 },
  'espera feliz': { label: 'Espera Feliz', lat: -20.6503, lng: -41.9072 },
  carangola: { label: 'Carangola', lat: -20.7336, lng: -42.0294 },
};

function extractCityFromAddressText(address: string, lojas: Loja[]): string | null {
  const norm = normalizeCityText(address);
  if (!norm) return null;

  // 1. Tenta casar com cidade de alguma loja cadastrada
  for (const loja of lojas) {
    const cityRaw = (loja.cidade || '').trim();
    const cityNorm = normalizeCityText(cityRaw);
    if (cityNorm.length >= 3 && norm.includes(cityNorm)) {
      return cityRaw;
    }
  }

  // 2. Tenta casar com tabela de cidades conhecidas da região
  const keysByLength = Object.keys(REGIONAL_CITY_COORDS).sort(
    (a, b) => b.length - a.length
  );
  for (const key of keysByLength) {
    if (norm.includes(key)) {
      return REGIONAL_CITY_COORDS[key].label;
    }
  }

  // 3. Tenta extrair último segmento após "-" ou "," (ex: "Rua José, 45 - Ibitirama")
  const cleaned = address.replace(/\s*[-/]\s*(ES|MG|RJ|SP|BA)\b/gi, '').trim();
  const segments = cleaned
    .split(/[-,]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 3 && !/^\d+$/.test(s) && !/^centro$/i.test(s));
  if (segments.length >= 2) {
    const candidate = segments[segments.length - 1];
    if (candidate && candidate.length <= 32 && !/\d/.test(candidate)) {
      return candidate;
    }
  }
  return null;
}

function resolveCoordsForAddressText(
  address: string,
  lojas: Loja[],
  fallbackCoords: { lat: number; lng: number },
  options?: { allowCityFallbackWhenCoordsValid?: boolean }
): { lat: number; lng: number; cidade: string | null; matched: boolean } {
  const cityHint = extractCityFromAddressText(address, lojas);
  const cityNorm = normalizeCityText(cityHint || '');

  // Nunca sobrescrever coordenadas reais válidas do cliente pela média das lojas da cidade!
  if (
    !options?.allowCityFallbackWhenCoordsValid &&
    isValidNonZeroCoords(fallbackCoords.lat, fallbackCoords.lng)
  ) {
    return {
      lat: fallbackCoords.lat,
      lng: fallbackCoords.lng,
      cidade: cityHint,
      matched: false,
    };
  }

  if (cityNorm) {
    const known = REGIONAL_CITY_COORDS[cityNorm];
    if (known) {
      return { lat: known.lat, lng: known.lng, cidade: known.label, matched: true };
    }
  }

  return {
    lat: fallbackCoords.lat,
    lng: fallbackCoords.lng,
    cidade: cityHint,
    matched: false,
  };
}

interface StructuredAddressDraft {
  cep: string;
  rua: string;
  numero: string;
  bairro: string;
  complemento: string;
  referencia: string;
  cidade: string;
  uf: string;
}

function emptyStructuredAddressDraft(): StructuredAddressDraft {
  return {
    cep: '',
    rua: '',
    numero: '',
    bairro: '',
    complemento: '',
    referencia: '',
    cidade: '',
    uf: '',
  };
}

function parseAddressIntoDraft(raw: string): StructuredAddressDraft {
  const base = emptyStructuredAddressDraft();
  const trimmed = String(raw || '').trim();
  if (!trimmed) return base;

  let working = trimmed;
  const cepMatch =
    working.match(/\bCEP\s*(\d{5}-?\d{3})\b/i) ||
    working.match(/\b(\d{5}-\d{3})\b/);
  if (cepMatch) {
    base.cep = formatCepMask(cepMatch[1]);
    working = working.replace(cepMatch[0], '');
  }

  const refMatch = working.match(/(?:^|\s*-\s*)Ref\.\s*:\s*(.+?)(?=\s*-\s*|$)/i);
  if (refMatch) {
    base.referencia = refMatch[1].trim();
    working = working.replace(refMatch[0], '');
  }

  const parts = working
    .split(/\s*-\s*/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) return base;

  const last = parts[parts.length - 1];
  const cityUfMatch = last.match(/^(.+?)\s*\/\s*([A-Z]{2})$/i);
  if (cityUfMatch) {
    base.cidade = cityUfMatch[1].trim();
    base.uf = cityUfMatch[2].trim().toUpperCase();
    parts.pop();
  }

  if (parts.length > 0) {
    const first = parts.shift()!;
    const commaIdx = first.lastIndexOf(',');
    if (commaIdx > 0) {
      base.rua = first.slice(0, commaIdx).trim();
      base.numero = first.slice(commaIdx + 1).trim();
    } else {
      base.rua = first;
    }
  }

  if (parts.length === 1) {
    base.bairro = parts[0];
  } else if (parts.length >= 2) {
    base.complemento = parts[0];
    base.bairro = parts[1];
  }
  return base;
}

function composeStructuredAddressDraft(d: StructuredAddressDraft): string {
  const base = composeAddressFromParts({
    logradouro: d.rua,
    numero: d.numero,
    complemento: d.complemento,
    bairro: d.bairro,
    cidade: d.cidade,
    uf: d.uf,
    cep: d.cep,
  });
  const ref = d.referencia.trim();
  if (!ref) return base;
  return base ? `${base} - Ref.: ${ref}` : `Ref.: ${ref}`;
}

interface ActiveAddressChoice {
  mode: 'SAVED';
  addressId?: string;
  endereco: string;
  lat: number;
  lng: number;
}

function getActiveAddressChoiceKey(clienteId?: number | null): string {
  return `btmfood_active_address_choice_v1_${clienteId ?? 'guest'}`;
}

function readActiveAddressChoice(clienteId?: number | null): ActiveAddressChoice | null {
  try {
    const raw = window.localStorage.getItem(getActiveAddressChoiceKey(clienteId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      mode?: unknown;
      addressId?: unknown;
      endereco?: unknown;
      lat?: unknown;
      lng?: unknown;
    };
    if (
      parsed &&
      parsed.mode === 'SAVED' &&
      typeof parsed.endereco === 'string' &&
      typeof parsed.lat === 'number' &&
      typeof parsed.lng === 'number' &&
      Number.isFinite(parsed.lat) &&
      Number.isFinite(parsed.lng)
    ) {
      return {
        mode: 'SAVED',
        addressId: typeof parsed.addressId === 'string' ? parsed.addressId : undefined,
        endereco: parsed.endereco,
        lat: parsed.lat,
        lng: parsed.lng,
      };
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeActiveAddressChoice(
  clienteId: number | null | undefined,
  choice: ActiveAddressChoice
): void {
  try {
    window.localStorage.setItem(
      getActiveAddressChoiceKey(clienteId),
      JSON.stringify(choice)
    );
  } catch {
    // ignore storage errors
  }
}

interface ClienteAppProps {
  data: BootstrapData;
  busy: boolean;
  userEmail: string;
  userName: string;
  userPhotoUrl?: string;
  maintenanceConfig?: MaintenanceConfig;
  customSessionTargetId?: number | null;
  menuSignal?: PortalMenuSignal | null;
  isGuestMode?: boolean;
  onRequireLogin?: () => void;
  onCartSummaryChange?: (summary: { itemCount: number; total: number }) => void;
  apiFetch: <T>(url: string, options?: RequestInit) => Promise<T>;
  onNotify?: (type: 'ok' | 'err', text: string) => void;
  onSignOut: () => void;
  onOpenSupport: (nome: string) => void;
  onRefresh: () => Promise<void>;
  onCalculatePedido: (payload: {
    lojaId: number;
    clienteId?: number | null;
    destinoLat?: number;
    destinoLng?: number;
    itens: Array<{
      id?: string;
      nome: string;
      qtd: number;
      preco?: number;
      montagemEscolha?: string;
      opcoesIds?: string[];
    }>;
    tipoEntrega: TipoEntrega;
    cupomCodigo?: string;
    usarCreditos?: boolean;
    estradaDeChao?: boolean;
  }) => Promise<ClientPricingQuote>;
  onCreatePedido: (payload: {
    lojaId: number;
    clienteId?: number | null;
    clienteNome: string;
    enderecoEntrega: string;
    destinoLat?: number;
    destinoLng?: number;
    itens: Array<{
      id?: string;
      nome: string;
      qtd: number;
      preco: number;
      montagemEscolha?: string;
      opcoesIds?: string[];
    }>;
    formaPagamento: 'PIX' | 'DINHEIRO' | 'CARTAO';
    parcelasCartao?: number;
    tipoEntrega: TipoEntrega;
    cupomCodigo?: string;
    status?: 'AGUARDANDO_CONFIRMACAO' | 'NOVO';
    usarCreditos?: boolean;
    pixChaveUsada?: string;
    cidadeCliente?: string;
    clientRequestId?: string;
  }) => Promise<Pedido | null>;
  onCreateCliente: (payload: {
    nome: string;
    telefone: string;
    cpf: string;
    email: string;
    enderecoPadrao: string;
    fotoUrl?: string;
    lat?: number;
    lng?: number;
    estradaDeChao?: boolean;
    cidadeCapital?: boolean;
  }) => Promise<Cliente | void>;
  onUpdateCliente: (
    id: number,
    payload: {
      nome?: string;
      telefone?: string;
      cpf?: string;
      email?: string;
      fotoUrl?: string;
      enderecoPadrao?: string;
      lat?: number;
      lng?: number;
      estradaDeChao?: boolean;
      cidadeCapital?: boolean;
    }
  ) => Promise<Cliente | void>;
  onVerifyEmailCode: (payload: {
    email: string;
    tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    targetId: number;
    code: string;
  }) => Promise<boolean>;
  onResendEmailCode: (payload: {
    email: string;
    tipo: 'CLIENTE' | 'ENTREGADOR' | 'LOJA' | 'ADM';
    targetId: number;
    nome?: string;
  }) => Promise<boolean>;
}

const HEAVY_RAIN_DIRT_ROAD_MSG =
  'Está chovendo muito na sua região e sua estrada é de chão. O veículo não consegue chegar aí agora. Tente novamente quando a chuva passar ou escolha outro endereço em Estrada pavimentada.';

const ALLOWED_PROFILE_PHOTO_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

function isSafeClientPhotoSrc(src?: string | null): boolean {
  const s = String(src ?? '').trim();
  if (!s) return false;
  return (
    /^https:\/\//i.test(s) ||
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(s)
  );
}

function getClientInitials(name?: string | null): string {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  const b64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  return Math.ceil((b64.length * 3) / 4);
}

function compressProfilePhotoToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const mime = String(file.type || '').toLowerCase();
    if (!ALLOWED_PROFILE_PHOTO_MIME_TYPES.has(mime)) {
      reject(
        new Error('Formato inválido. Envie uma imagem JPG, PNG ou WEBP.')
      );
      return;
    }
    const reader = new FileReader();
    reader.onerror = () =>
      reject(new Error('Não foi possível ler o arquivo selecionado.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () =>
        reject(
          new Error('Arquivo inválido. Selecione uma imagem JPG, PNG ou WEBP.')
        );
      img.onload = () => {
        const renderAt = (maxSide: number, quality: number): string => {
          const scale = Math.min(
            1,
            maxSide / Math.max(img.width, img.height, 1)
          );
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Não foi possível processar a imagem.');
          }
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          return canvas.toDataURL('image/jpeg', quality);
        };

        try {
          const maxBytes = 195 * 1024; // Abaixo de 200 KB
          const qualities = [0.86, 0.78, 0.7, 0.62, 0.54, 0.45, 0.36];
          for (const q of qualities) {
            const candidate = renderAt(512, q);
            if (estimateDataUrlBytes(candidate) <= maxBytes) {
              resolve(candidate);
              return;
            }
          }
          for (const side of [384, 320, 256]) {
            for (const q of [0.74, 0.6, 0.48]) {
              const candidate = renderAt(side, q);
              if (estimateDataUrlBytes(candidate) <= maxBytes) {
                resolve(candidate);
                return;
              }
            }
          }
          resolve(renderAt(256, 0.45));
        } catch (err) {
          reject(
            err instanceof Error
              ? err
              : new Error('Erro ao comprimir a foto de perfil.')
          );
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

const StoreSquarePhoto: React.FC<{
  src: string;
  alt: string;
  ativa: boolean;
}> = ({ src, alt, ativa }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full h-[54%] sm:h-[58%] bg-[#FFF0E6] overflow-hidden shrink-0 border-b-[3px] ${
        ativa ? 'border-emerald-500' : 'border-red-500'
      }`}
    >
      {failed || !src ? (
        <div
          className={`w-full h-full bg-gradient-to-br from-[#FF6A00] to-emerald-600 flex flex-col items-center justify-center text-white p-3 ${
            ativa ? '' : 'grayscale-[65%] opacity-75'
          }`}
        >
          <div
            className={`p-0.5 rounded-2xl border-[3px] mb-1.5 shadow-sm bg-white ${
              ativa ? 'border-emerald-500' : 'border-red-500'
            }`}
          >
            <img
              src={BTMFOOD_LOGO_URL}
              alt={alt}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-contain p-1 bg-[#FF6A00]"
            />
          </div>
          <span className="text-xs font-bold text-center opacity-95 line-clamp-1">
            {alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            ativa ? '' : 'grayscale-[65%] opacity-75'
          }`}
        />
      )}

      <span
        className={`absolute top-2 right-2 sm:top-3 sm:right-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[10px] sm:text-xs font-extrabold tracking-wide shadow-sm ${
          ativa ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
        }`}
      >
        {ativa ? 'Loja aberta' : 'Loja fechada'}
      </span>
    </div>
  );
};

const StoreListLogo: React.FC<{
  src: string;
  alt: string;
  ativa: boolean;
}> = ({ src, alt, ativa }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-[3px] shrink-0 border-[3px] shadow-xs ${
        ativa
          ? 'border-emerald-500 ring-2 ring-emerald-500/25 bg-white'
          : 'border-red-500 ring-2 ring-red-500/25 bg-white'
      }`}
    >
      <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF0E6]">
        {failed || !src ? (
          <img
            src={BTMFOOD_LOGO_URL}
            alt={alt}
            className={`w-full h-full object-contain p-1.5 bg-[#FF6A00] ${
              ativa ? '' : 'grayscale-[65%] opacity-70'
            }`}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${
              ativa ? '' : 'grayscale-[65%] opacity-70'
            }`}
          />
        )}
      </div>
    </div>
  );
};

const MenuItemSquarePhoto: React.FC<{ src: string; alt: string }> = ({
  src,
  alt,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-24 h-24 sm:w-28 sm:h-28 aspect-square rounded-2xl bg-[#FFF0E6] border border-[#FFD6BA] flex items-center justify-center shrink-0 p-2">
        <img
          src={BTMFOOD_LOGO_URL}
          alt={alt}
          className="w-14 h-14 rounded-xl object-contain p-1 bg-[#FF6A00] shadow-xs"
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-24 h-24 sm:w-28 sm:h-28 aspect-square rounded-2xl object-cover shrink-0 border border-[#FFD6BA]"
    />
  );
};

export const ClienteApp: React.FC<ClienteAppProps> = ({
  data,
  busy,
  userEmail,
  userName,
  userPhotoUrl = '',
  maintenanceConfig = EMPTY_MAINTENANCE_CONFIG,
  customSessionTargetId = null,
  menuSignal = null,
  isGuestMode = false,
  onRequireLogin,
  onCartSummaryChange,
  apiFetch,
  onNotify,
  onRefresh,
  onCalculatePedido,
  onCreatePedido,
  onCreateCliente,
  onUpdateCliente,
  onVerifyEmailCode,
  onResendEmailCode,
  onOpenSupport,
}) => {
  const showBackButtons = isAiStudioEditMode();
  const requireAuthOrRun = useCallback(
    (action: () => void) => {
      if (isGuestMode) {
        onRequireLogin?.();
        return;
      }
      action();
    },
    [isGuestMode, onRequireLogin]
  );

  const platformRules = useMemo(
    () => parseGfoodPlatformRules(data.configuracoes),
    [data.configuracoes]
  );

  const deliveryRules = useMemo(
    () => parseDeliveryPricingRules(data.configuracoes),
    [data.configuracoes]
  );

  const formasPagamentoAceitas = useMemo(
    () => parseCaixaAjusteFinanceiro(data.configuracoes).formasPagamentoAceitas,
    [data.configuracoes]
  );

  const visibleLojas = useMemo(
    () => data.lojas.filter((l) => l.aprovadoAdm !== false),
    [data.lojas]
  );

  const [search, setSearch] = useState('');
  const [supportChatOpen, setSupportChatOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedMenuCategory, setSelectedMenuCategory] = useState('Todos');
  const [selectedLoja, setSelectedLoja] = useState<Loja | null>(
    visibleLojas.find((l) => l.ativa) ?? visibleLojas[0] ?? null
  );

  const myCliente = useMemo(() => {
    if (customSessionTargetId) {
      return data.clientes.find((c) => c.id === customSessionTargetId) ?? null;
    }
    const emailNorm = userEmail.trim().toLowerCase();
    if (emailNorm) {
      const byEmail = data.clientes.find(
        (c) => (c.email || '').trim().toLowerCase() === emailNorm
      );
      if (byEmail) return byEmail;
    }
    const authUid = auth.currentUser?.uid?.trim() || '';
    if (authUid) {
      return (
        data.clientes.find(
          (c) =>
            String((c as { uid?: string }).uid || '').trim() === authUid ||
            String((c as { authUid?: string }).authUid || '').trim() === authUid
        ) ?? null
      );
    }
    return null;
  }, [data.clientes, customSessionTargetId, userEmail]);

  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [highlightedOrderId, setHighlightedOrderId] = useState<number | null>(
    null
  );
  const [selectedClienteId, setSelectedClienteId] = useState<number>(
    myCliente?.id ?? 0
  );
  const [customEndereco, setCustomEndereco] = useState<string>(
    myCliente?.enderecoPadrao ?? ''
  );
  const [estradaDeChaoDraft, setEstradaDeChaoDraft] = useState<boolean>(
    Boolean(myCliente?.estradaDeChao)
  );
  const [cidadeCapitalDraft, setCidadeCapitalDraft] = useState<boolean>(
    Boolean(myCliente?.cidadeCapital)
  );

  const [clientGpsCoords, setClientGpsCoords] = useState<{
    lat: number;
    lng: number;
  }>({
    lat: ALEGRE_ES_CENTER.lat - 0.0025,
    lng: ALEGRE_ES_CENTER.lng - 0.0025,
  });
  const [gpsStatus, setGpsStatus] = useState<
    'requesting' | 'granted' | 'denied' | 'simulated'
  >('requesting');
  const [gpsDetectedCity, setGpsDetectedCity] = useState<string | null>(null);
  const [outsideAddressConfirmModal, setOutsideAddressConfirmModal] = useState<{
    currentCity: string;
    deliveryCity: string;
    orderStatus: 'AGUARDANDO_CONFIRMACAO' | 'NOVO';
  } | null>(null);
  const gpsDetectedCityRef = useRef<string | null>(null);
  const lastResolvedGpsCoordsRef = useRef<{ lat: number; lng: number } | null>(null);
  const visibleLojasRef = useRef<Loja[]>(visibleLojas);
  const customEnderecoRef = useRef<string>(customEndereco);
  useEffect(() => {
    clearLegacyManualRegionStorage();
  }, []);
  useEffect(() => {
    gpsDetectedCityRef.current = gpsDetectedCity;
  }, [gpsDetectedCity]);
  useEffect(() => {
    visibleLojasRef.current = visibleLojas;
  }, [visibleLojas]);
  useEffect(() => {
    customEnderecoRef.current = customEndereco;
  }, [customEndereco]);

  const applyDetectedGpsCity = useCallback((city: string | null) => {
    const cleaned = String(city || '').trim();
    if (!cleaned) return;
    setGpsDetectedCity(cleaned);
  }, []);

  const [destinoCoords, setDestinoCoords] = useState<{
    lat: number;
    lng: number;
  }>({
    lat: ALEGRE_ES_CENTER.lat - 0.0025,
    lng: ALEGRE_ES_CENTER.lng - 0.0025,
  });
  const [formaPagamento, setFormaPagamento] = useState<
    'PIX' | 'DINHEIRO' | 'CARTAO'
  >('PIX');
  const [parcelasCartao, setParcelasCartao] = useState<number>(1);
  const [cardMode, setCardMode] = useState<'CREDITO' | 'DEBITO'>('CREDITO');
  const [savedCards, setSavedCards] = useState<SavedMercadoPagoCard[]>([]);
  const [savedCardsLoading, setSavedCardsLoading] = useState(false);
  const [savingNewCard, setSavingNewCard] = useState(false);
  const [deletingCardId, setDeletingCardId] = useState<string | null>(null);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [showAddCardForm, setShowAddCardForm] = useState(false);
  const [cardForm, setCardForm] = useState({
    numero: '',
    nome: '',
    validade: '',
    cvv: '',
    cpf: '',
    apelido: '',
  });
  const [cardFormError, setCardFormError] = useState<string | null>(null);
  const [usarCreditos, setUsarCreditos] = useState(false);
  const [mpPublicConfig, setMpPublicConfig] =
    useState<MercadoPagoPublicConfig | null>(null);
  const [orderPaymentModal, setOrderPaymentModal] = useState<{
    pedidoId: number;
    lojaNome: string;
    valor: number;
    tab: 'PIX' | 'CARTAO';
    cardMode: 'CREDITO' | 'DEBITO';
    parcelas: number;
    payment: OrderMercadoPagoPayment | null;
    loading: boolean;
    approved: boolean;
    error: string | null;
  } | null>(null);
  const [orderCardForm, setOrderCardForm] = useState({
    numero: '',
    nome: '',
    validade: '',
    cvv: '',
    cpf: '',
  });
  const [orderUseNewCard, setOrderUseNewCard] = useState(false);
  const [orderSelectedSavedCardId, setOrderSelectedSavedCardId] = useState<
    string | null
  >(null);
  const [orderSavedCardCvv, setOrderSavedCardCvv] = useState('');
  const [saveCardForFuture, setSaveCardForFuture] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);
  const { requestClienteEmailChangeOtp, confirmClienteEmailChange } = useAuth();
  const [profileForm, setProfileForm] = useState({
    nome: '',
    telefone: '',
    cpf: '',
    email: userEmail || '',
    enderecoPadrao: '',
    estradaDeChao: false,
  });
  const [profilePinCoords, setProfilePinCoords] =
    useState<PinCoords>(ALEGRE_ES_CENTER);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState<string | null>(null);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState<string>(
    userPhotoUrl || ''
  );
  const [profilePhotoBusy, setProfilePhotoBusy] = useState(false);
  const [profilePhotoError, setProfilePhotoError] = useState<string | null>(null);
  const [profilePhotoMenuOpen, setProfilePhotoMenuOpen] = useState(false);
  const profilePhotoInputRef = useRef<HTMLInputElement | null>(null);
  const [emailChangeModalOpen, setEmailChangeModalOpen] = useState(false);
  const [emailChangeStep, setEmailChangeStep] = useState<'credentials' | 'code'>(
    'credentials'
  );
  const [emailChangeNewEmail, setEmailChangeNewEmail] = useState('');
  const [emailChangePassword, setEmailChangePassword] = useState('');
  const [emailChangeCode, setEmailChangeCode] = useState('');
  const [emailChangeChallengeToken, setEmailChangeChallengeToken] = useState('');
  const [emailChangeCooldown, setEmailChangeCooldown] = useState(0);
  const [emailChangeBusy, setEmailChangeBusy] = useState(false);
  const [emailChangeError, setEmailChangeError] = useState<string | null>(null);
  const emailChangeCodeInputRef = useRef<HTMLInputElement | null>(null);
  const [isProtectedAdminEmailAsync, setIsProtectedAdminEmailAsync] = useState(false);

  const isProtectedAdminEmail = useMemo(() => {
    const candidateEmail = (myCliente?.email || userEmail || auth.currentUser?.email || '')
      .trim()
      .toLowerCase();
    return (
      isProtectedAdminEmailAsync ||
      isProtectedAdminEmailSync(candidateEmail, null, {
        colaboradores: data.colaboradores,
        socios: data.socios,
      })
    );
  }, [
    isProtectedAdminEmailAsync,
    myCliente?.email,
    userEmail,
    data.colaboradores,
    data.socios,
  ]);

  useEffect(() => {
    let active = true;
    const candidateEmail = (myCliente?.email || userEmail || auth.currentUser?.email || '')
      .trim()
      .toLowerCase();
    if (!candidateEmail && !auth.currentUser) {
      setIsProtectedAdminEmailAsync(false);
      return () => {
        active = false;
      };
    }
    void isProtectedAdminEmailAccount(auth.currentUser?.uid || '', candidateEmail).then(
      (protectedFlag) => {
        if (active) setIsProtectedAdminEmailAsync(protectedFlag);
      }
    );
    return () => {
      active = false;
    };
  }, [myCliente?.email, userEmail]);

  useEffect(() => {
    if (!emailChangeModalOpen || emailChangeStep !== 'code') return;
    const timer = window.setTimeout(() => {
      emailChangeCodeInputRef.current?.focus();
    }, 50);
    return () => window.clearTimeout(timer);
  }, [emailChangeModalOpen, emailChangeStep]);
  const [checkoutCpfError, setCheckoutCpfError] = useState<string | null>(null);
  const [pendingVerify, setPendingVerify] =
    useState<PendingEmailVerification | null>(null);
  const [viewMode, setViewMode] = useState<'cardapio' | 'pedidos'>('cardapio');
  const [storeMenuOpen, setStoreMenuOpen] = useState(false);
  const [activeMenuScreen, setActiveMenuScreen] = useState<
    'none' | 'perfil' | 'enderecos' | 'cartoes'
  >('none');
  const [bagModalOpen, setBagModalOpen] = useState(false);
  const [promoPageCategory, setPromoPageCategory] = useState<
    null | 'COMBOS_LANCHES' | 'PIZZAS_MARMITAS_DOCES' | 'TODAS'
  >(null);
  const [promoSubFilter, setPromoSubFilter] = useState<'TODOS' | PromoSubCategory>(
    'TODOS'
  );

  useEffect(() => {
    setPromoSubFilter('TODOS');
  }, [promoPageCategory]);
  const [selectedProductModal, setSelectedProductModal] = useState<{
    loja: Loja;
    item: MenuItem;
    precoAntigo?: number;
  } | null>(null);
  const [closedFeaturedNotice, setClosedFeaturedNotice] = useState<{
    lojaNome: string;
    itemNome: string;
    title: string;
    message: string;
  } | null>(null);
  const [productModalQty, setProductModalQty] = useState(1);

  useEffect(() => {
    if (selectedProductModal) {
      setProductModalQty(1);
    }
  }, [selectedProductModal]);
  const [showBalance, setShowBalance] = useState(true);
  const [savedAddresses, setSavedAddresses] = useState<SavedClientAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [addressMode, setAddressMode] = useState<'SAVED'>('SAVED');
  const addressModeRef = useRef<'SAVED'>('SAVED');
  useEffect(() => {
    addressModeRef.current = addressMode;
  }, [addressMode]);
  const [addressPickerOpen, setAddressPickerOpen] = useState(false);
  const [addressQuickAddOpen, setAddressQuickAddOpen] = useState(false);
  const [quickAddrApelido, setQuickAddrApelido] = useState('');
  const [quickAddrText, setQuickAddrText] = useState('');
  const [quickAddrEstrada, setQuickAddrEstrada] = useState(false);
  const [quickAddrBusy, setQuickAddrBusy] = useState(false);
  const [quickAddrPinCoords, setQuickAddrPinCoords] = useState<PinCoords>(
    ALEGRE_ES_CENTER
  );
  const [quickAddrPinMoved, setQuickAddrPinMoved] = useState(false);
  const [quickAddrRealLocationOk, setQuickAddrRealLocationOk] = useState(false);
  const [quickAddrLocationSource, setQuickAddrLocationSource] = useState<
    'gps' | 'cep' | 'address' | 'pin' | null
  >(null);
  const [enderecosEditorOpen, setEnderecosEditorOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | 'NEW'>('NEW');
  const [addressApelidoDraft, setAddressApelidoDraft] = useState('');
  const [addressDraft, setAddressDraft] = useState('');
  const [structuredAddr, setStructuredAddr] = useState<StructuredAddressDraft>(
    emptyStructuredAddressDraft
  );
  const [addrCepBusy, setAddrCepBusy] = useState(false);
  const [addrCepError, setAddrCepError] = useState<string | null>(null);
  const addrGeocodeTimerRef = useRef<number | null>(null);
  const addrGeocodeSeqRef = useRef(0);
  const [editAddrPinCoords, setEditAddrPinCoords] = useState<PinCoords>(
    ALEGRE_ES_CENTER
  );
  const [editAddrPinMoved, setEditAddrPinMoved] = useState(false);
  const [editAddrRealLocationOk, setEditAddrRealLocationOk] = useState(false);
  const [editAddrLocationSource, setEditAddrLocationSource] = useState<
    'gps' | 'cep' | 'address' | 'pin' | null
  >(null);
  const [addressSavedMsg, setAddressSavedMsg] = useState<string | null>(null);
  const [addressWeatherCheck, setAddressWeatherCheck] = useState<{
    loading: boolean;
    heavyRain: boolean;
    summary: string;
  } | null>(null);
  const [tipoEntrega, setTipoEntrega] = useState<TipoEntrega>('ENTREGA');
  const [cupomInput, setCupomInput] = useState('');
  const [appliedCupom, setAppliedCupom] = useState('');
  const [serverQuote, setServerQuote] = useState<ClientPricingQuote | null>(
    null
  );
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [storeRouteDistances, setStoreRouteDistances] = useState<
    Record<number, StoreRouteDistanceEntry>
  >({});
  const [storeRoutesLoading, setStoreRoutesLoading] = useState(false);
  const [storeRouteErrors, setStoreRouteErrors] = useState<Record<number, string>>({});
  const [storeRouteOriginKey, setStoreRouteOriginKey] = useState<string>('');
  const [waitingDriverNotice, setWaitingDriverNotice] = useState(false);
  const [quoteCheckTick, setQuoteCheckTick] = useState(0);
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderConfirmedBanner, setOrderConfirmedBanner] = useState<{
    lojaNome: string;
    total: number;
    pagoComSaldo: boolean;
  } | null>(null);
  const menuSectionRef = useRef<HTMLDivElement | null>(null);

  // Customization modal ("Cliente monta")
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [customObs, setCustomObs] = useState('');

  // Wallet top-up modal (PIX / Cartão + Cartão Presente BTM 9 dígitos)
  const [addBalanceOpen, setAddBalanceOpen] = useState(false);
  const [addBalanceValue, setAddBalanceValue] = useState('50');
  const [topUpCustomMode, setTopUpCustomMode] = useState(false);
  const [topUpMethod, setTopUpMethod] = useState<'PIX' | 'CREDITO' | 'DEBITO'>('PIX');
  const [topUpStep, setTopUpStep] = useState<'SELECT' | 'PIX' | 'CARD'>('SELECT');
  const [pendingTopUpPix, setPendingTopUpPix] = useState<WalletTopUpPayment | null>(null);
  const [topUpCopiedPixKey, setTopUpCopiedPixKey] = useState(false);
  const [topUpCopiedPixCode, setTopUpCopiedPixCode] = useState(false);
  const [topUpUseSavedCardId, setTopUpUseSavedCardId] = useState<string | null>(null);
  const [topUpCardForm, setTopUpCardForm] = useState({
    numero: '',
    nome: '',
    validade: '',
    cvv: '',
  });
  const [topUpError, setTopUpError] = useState<string | null>(null);
  const [topUpSuccessMsg, setTopUpSuccessMsg] = useState<string | null>(null);
  const [addBalanceBusy, setAddBalanceBusy] = useState(false);
  const [giftCodeInput, setGiftCodeInput] = useState('');
  const [giftCodeBusy, setGiftCodeBusy] = useState(false);
  const [giftCodeError, setGiftCodeError] = useState<string | null>(null);
  const [giftCodeSuccess, setGiftCodeSuccess] = useState<string | null>(null);

  // Confirm receipt ("Recebi minha entrega") + 1..5 stars (loja + entregador) + optional tip modal
  const [ratingModalOrderId, setRatingModalOrderId] = useState<number | null>(null);
  const [storeRatingStars, setStoreRatingStars] = useState<number>(5);
  const [ratingStars, setRatingStars] = useState<number>(5);
  const [tipValue, setTipValue] = useState<string>('0');
  const [ratingBusy, setRatingBusy] = useState(false);
  const ratingBusyRef = useRef(false);
  const autoConfirmInFlightRef = useRef<Set<number>>(new Set());
  const submittingOrderRef = useRef(false);
  const orderRequestIdRef = useRef<string | null>(null);
  const [confirmCancelOrderId, setConfirmCancelOrderId] = useState<number | null>(null);
  const [cancellingOrderId, setCancellingOrderId] = useState<number | null>(null);

  useEffect(() => {
    if (confirmCancelOrderId === null) return;
    const currentOrder = data.pedidos.find(
      (item) => item.id === confirmCancelOrderId
    );
    if (!currentOrder || !canClienteCancelPedido(currentOrder)) {
      setConfirmCancelOrderId(null);
    }
  }, [confirmCancelOrderId, data.pedidos]);

  const handleCancelOrderByCliente = useCallback(
    async (pedido: Pedido) => {
      const latestPedido =
        data.pedidos.find((item) => item.id === pedido.id) ?? pedido;

      if (latestPedido.status === 'ENTREGUE') {
        console.warn(BLOCKED_DELIVERED_CANCEL_LOG, {
          pedidoId: latestPedido.id,
        });
        // Registra a tentativa bloqueada também no backend/auditoria
        void apiFetch(`/api/pedidos/${latestPedido.id}/cancelar`, {
          method: 'POST',
          body: JSON.stringify({
            motivo: BLOCKED_DELIVERED_CANCEL_LOG,
          }),
        }).catch(() => {});
        onNotify?.(
          'err',
          `${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`
        );
        setConfirmCancelOrderId(null);
        return;
      }

      if (!canClienteCancelPedido(latestPedido)) {
        onNotify?.(
          'err',
          latestPedido.coletadoLojaEm || latestPedido.entregadorOrigem === 'PROPRIO'
            ? 'Não é possível cancelar: o entregador já saiu para entrega.'
            : latestPedido.status === 'EM_ENTREGA'
            ? 'Não é possível cancelar: o entregador já está indo buscar seu pedido na loja.'
            : 'Não é possível cancelar: a loja já aceitou este pedido.'
        );
        setConfirmCancelOrderId(null);
        return;
      }
      if (cancellingOrderId === latestPedido.id) return;
      setCancellingOrderId(latestPedido.id);
      try {
        await apiFetch<Pedido>(`/api/pedidos/${latestPedido.id}/cancelar`, {
          method: 'POST',
          body: JSON.stringify({
            motivo: 'Cancelado pelo cliente antes da loja aceitar o pedido',
          }),
        });
        setConfirmCancelOrderId(null);
        await onRefresh();
        const usedCred = Number(latestPedido.creditoUsado || 0);
        onNotify?.(
          'ok',
          usedCred > 0
            ? `Pedido #${latestPedido.id} cancelado. O Saldo BTM de ${formatBRL(usedCred)} foi devolvido à sua conta.`
            : `Pedido #${latestPedido.id} cancelado com sucesso.`
        );
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : 'Não foi possível cancelar este pedido.';
        onNotify?.('err', msg);
      } finally {
        setCancellingOrderId(null);
      }
    },
    [apiFetch, cancellingOrderId, data.pedidos, onNotify, onRefresh]
  );

  const openDeliveryRatingModal = useCallback((pedido: Pedido) => {
    setRatingModalOrderId(pedido.id);
    setStoreRatingStars(
      pedido.avaliacaoLoja && pedido.avaliacaoLoja >= 1 ? pedido.avaliacaoLoja : 5
    );
    setRatingStars(
      pedido.avaliacaoEntregador && pedido.avaliacaoEntregador >= 1
        ? pedido.avaliacaoEntregador
        : 5
    );
    setTipValue('0');
  }, []);

  useEffect(() => {
    if (usarCreditos && !formasPagamentoAceitas.saldo) {
      setUsarCreditos(false);
    }
    const isDinheiroValid = tipoEntrega === 'RETIRADA';
    const isCurrentValid =
      (formaPagamento === 'PIX' && formasPagamentoAceitas.pix) ||
      (formaPagamento === 'CARTAO' && formasPagamentoAceitas.cartao) ||
      (formaPagamento === 'DINHEIRO' && isDinheiroValid);
    if (!isCurrentValid) {
      if (formasPagamentoAceitas.pix) {
        setFormaPagamento('PIX');
      } else if (formasPagamentoAceitas.cartao) {
        setFormaPagamento('CARTAO');
      } else if (isDinheiroValid) {
        setFormaPagamento('DINHEIRO');
      }
    }
  }, [tipoEntrega, formaPagamento, formasPagamentoAceitas, usarCreditos]);

  const detectCityFromCoords = useCallback(
    async (coords: { lat: number; lng: number }): Promise<string | null> => {
      try {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 4500);
        const resp = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(
            String(coords.lat)
          )}&lon=${encodeURIComponent(String(coords.lng))}&zoom=12&addressdetails=1`,
          { signal: controller.signal }
        );
        window.clearTimeout(timer);
        if (resp.ok) {
          const json = (await resp.json()) as {
            address?: {
              city?: string;
              town?: string;
              village?: string;
              municipality?: string;
            };
          };
          const a = json?.address;
          const cityName = (a?.city || a?.town || a?.municipality || a?.village || '').trim();
          if (cityName) return cityName;
        }
      } catch {
        // fallback para cidade conhecida mais próxima
      }
      let bestLabel: string | null = null;
      let bestDist = Infinity;
      for (const entry of Object.values(REGIONAL_CITY_COORDS)) {
        const d = haversineKm(coords.lat, coords.lng, entry.lat, entry.lng);
        if (d < bestDist) {
          bestDist = d;
          bestLabel = entry.label;
        }
      }
      if (bestLabel && bestDist <= 30) {
        return bestLabel;
      }
      const nearestStore = [...visibleLojasRef.current]
        .filter((l) => isValidNonZeroCoords(l.lat, l.lng) && Boolean(l.cidade?.trim()))
        .map((l) => ({
          city: l.cidade!.trim(),
          d: haversineKm(coords.lat, coords.lng, l.lat, l.lng),
        }))
        .sort((a, b) => a.d - b.d)[0];
      if (nearestStore && nearestStore.d <= 25) {
        return nearestStore.city;
      }
      return null;
    },
    []
  );

  const requestClientGps = useCallback(
    (applyToDestination = false) => {
      if (!navigator.geolocation) {
        setGpsStatus('denied');
        return;
      }
      setGpsStatus('requesting');
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setClientGpsCoords(coords);
          if (applyToDestination) {
            setDestinoCoords(coords);
          }
          setGpsStatus('granted');
          lastResolvedGpsCoordsRef.current = coords;
          void detectCityFromCoords(coords).then((city) => {
            if (city) applyDetectedGpsCity(city);
          });
        },
        () => {
          setGpsStatus('denied');
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
      );
    },
    [detectCityFromCoords, applyDetectedGpsCity]
  );

  // Atualiza GPS automaticamente ao abrir o app e ao mudar de cidade
  useEffect(() => {
    requestClientGps(false);
    if (!navigator.geolocation || typeof navigator.geolocation.watchPosition !== 'function') {
      return;
    }
    let watchDetectInFlight = false;
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setClientGpsCoords(coords);
        setGpsStatus('granted');
        const prev = lastResolvedGpsCoordsRef.current;
        const movedEnough =
          !prev || haversineKm(prev.lat, prev.lng, coords.lat, coords.lng) >= 1.5;
        if ((!gpsDetectedCityRef.current || movedEnough) && !watchDetectInFlight) {
          watchDetectInFlight = true;
          lastResolvedGpsCoordsRef.current = coords;
          void detectCityFromCoords(coords)
            .then((city) => {
              if (city) applyDetectedGpsCity(city);
            })
            .finally(() => {
              watchDetectInFlight = false;
            });
        }
      },
      () => {
        // mantém última localização válida sem interromper o uso
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 15000 }
    );
    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [requestClientGps, detectCityFromCoords, applyDetectedGpsCity]);

  useEffect(() => {
    if (myCliente) {
      setSelectedClienteId(myCliente.id);
      if (!customEndereco) {
        setCustomEndereco(myCliente.enderecoPadrao);
      }
    }
  }, [myCliente, customEndereco]);

  const openPerfilScreen = useCallback(() => {
    if (isGuestMode) {
      onRequireLogin?.();
      return;
    }
    setProfileError(null);
    setProfileSuccessMsg(null);
    setProfilePhotoError(null);
    setProfilePhotoMenuOpen(false);
    const rawAuthEmail = auth.currentUser?.email?.trim().toLowerCase() || '';
    const realLoginEmail =
      rawAuthEmail && !isPortalScopedAuthEmail(rawAuthEmail) ? rawAuthEmail : '';
    const syncedUserEmail = userEmail.trim().toLowerCase();
    const preferredEmail =
      realLoginEmail ||
      (syncedUserEmail && !isPortalScopedAuthEmail(syncedUserEmail)
        ? syncedUserEmail
        : '');

    if (myCliente) {
      setProfileForm({
        nome: myCliente.nome,
        telefone: myCliente.telefone,
        cpf: myCliente.cpf ? maskCpf(myCliente.cpf) : '',
        email: preferredEmail || myCliente.email || userEmail || '',
        enderecoPadrao: myCliente.enderecoPadrao,
        estradaDeChao: Boolean(myCliente.estradaDeChao),
      });
      setProfilePhotoPreview(myCliente.fotoUrl || userPhotoUrl || '');
      const hasValidSaved = isValidNonZeroCoords(myCliente.lat, myCliente.lng);
      setProfilePinCoords(
        hasValidSaved
          ? { lat: Number(myCliente.lat), lng: Number(myCliente.lng) }
          : clientGpsCoords
      );
    } else {
      setProfileForm({
        nome: userName || '',
        telefone: '',
        cpf: '',
        email: preferredEmail || userEmail || '',
        enderecoPadrao: customEndereco || '',
        estradaDeChao: estradaDeChaoDraft,
      });
      setProfilePhotoPreview(userPhotoUrl || '');
      setProfilePinCoords(clientGpsCoords);
    }
    setActiveMenuScreen('perfil');
  }, [isGuestMode, onRequireLogin, myCliente, userName, userEmail, userPhotoUrl, customEndereco, estradaDeChaoDraft, clientGpsCoords]);

  useEffect(() => {
    if (myCliente?.fotoUrl !== undefined) {
      setProfilePhotoPreview(myCliente.fotoUrl || '');
    }
  }, [myCliente?.fotoUrl]);

  useEffect(() => {
    if (emailChangeCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setEmailChangeCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [emailChangeCooldown]);

  const openEnderecosScreen = useCallback((openNewEditor = false) => {
    if (isGuestMode) {
      onRequireLogin?.();
      return;
    }
    const activeAddr =
      savedAddresses.find((a) => a.id === selectedAddressId) ??
      savedAddresses[0] ??
      null;
    setAddrCepError(null);
    if (openNewEditor) {
      setEditingAddressId('NEW');
      setAddressApelidoDraft('');
      setAddressDraft('');
      setStructuredAddr(emptyStructuredAddressDraft());
      setEstradaDeChaoDraft(Boolean(myCliente?.estradaDeChaoTravada));
      setEditAddrPinCoords(destinoCoords);
      setEditAddrPinMoved(false);
      setEditAddrRealLocationOk(false);
      setEditAddrLocationSource(null);
    } else if (activeAddr) {
      const kind = detectAddressKind(activeAddr);
      setEditingAddressId(activeAddr.id);
      setAddressApelidoDraft(
        kind === 'CASA' ? 'Casa' : kind === 'TRABALHO' ? 'Trabalho' : activeAddr.apelido
      );
      setAddressDraft(activeAddr.endereco);
      setStructuredAddr(parseAddressIntoDraft(activeAddr.endereco));
      setEstradaDeChaoDraft(Boolean(activeAddr.estradaDeChao));
      setEditAddrPinCoords({ lat: activeAddr.lat, lng: activeAddr.lng });
      setEditAddrPinMoved(false);
      const hasValidSavedRealLoc =
        isValidNonZeroCoords(activeAddr.lat, activeAddr.lng) &&
        !isLegacyStorePlaceholderCoords({
          lat: activeAddr.lat,
          lng: activeAddr.lng,
          endereco: activeAddr.endereco,
        });
      setEditAddrRealLocationOk(hasValidSavedRealLoc);
      setEditAddrLocationSource(null);
    } else {
      setEditingAddressId('casa');
      setAddressApelidoDraft('Casa');
      setAddressDraft('');
      setStructuredAddr(emptyStructuredAddressDraft());
      setEstradaDeChaoDraft(Boolean(myCliente?.estradaDeChao));
      setEditAddrPinCoords(destinoCoords);
      setEditAddrPinMoved(false);
      setEditAddrRealLocationOk(false);
      setEditAddrLocationSource(null);
    }
    setCidadeCapitalDraft(false);
    setAddressSavedMsg(null);
    setEnderecosEditorOpen(openNewEditor);
    setActiveMenuScreen('enderecos');
  }, [isGuestMode, onRequireLogin, savedAddresses, selectedAddressId, myCliente, destinoCoords]);

  const lastProcessedMenuTickRef = useRef<number | null>(null);
  const openPerfilScreenRef = useRef(openPerfilScreen);
  const openEnderecosScreenRef = useRef(openEnderecosScreen);
  openPerfilScreenRef.current = openPerfilScreen;
  openEnderecosScreenRef.current = openEnderecosScreen;

  const closeMenuModalToHome = useCallback(() => {
    setActiveMenuScreen('none');
    setProfileError(null);
    setViewMode('cardapio');
  }, []);

  useEffect(() => {
    if (!menuSignal) return;
    if (lastProcessedMenuTickRef.current === menuSignal.tick) return;
    lastProcessedMenuTickRef.current = menuSignal.tick;

    if (menuSignal.tick < 0) {
      setViewMode('cardapio');
      setStoreMenuOpen(false);
      setActiveMenuScreen('none');
      setBagModalOpen(false);
      setPromoPageCategory(null);
      setSelectedProductModal(null);
      setProfileError(null);
      setSearch('');
      setSelectedCategory('Todas');
      return;
    }
    if (menuSignal.type === 'PERFIL') {
      setBagModalOpen(false);
      openPerfilScreenRef.current();
    } else if (menuSignal.type === 'ENDERECO') {
      setBagModalOpen(false);
      openEnderecosScreenRef.current();
    } else if (menuSignal.type === 'CARTOES') {
      setBagModalOpen(false);
      setShowAddCardForm(false);
      setCardFormError(null);
      setActiveMenuScreen('cartoes');
    } else if (menuSignal.type === 'SACOLA') {
      setActiveMenuScreen('none');
      setBagModalOpen(true);
    } else if (menuSignal.type === 'CHAT') {
      setBagModalOpen(false);
      setActiveMenuScreen('none');
      setSupportChatOpen(true);
    } else if (menuSignal.type === 'PEDIDOS') {
      setBagModalOpen(false);
      setActiveMenuScreen('none');
      setViewMode('pedidos');
      if (menuSignal.pedidoId && menuSignal.pedidoId > 0) {
        const targetId = menuSignal.pedidoId;
        setHighlightedOrderId(targetId);
        window.setTimeout(() => {
          const el = document.getElementById(`pedido-card-${targetId}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 180);
        window.setTimeout(() => {
          setHighlightedOrderId((cur) => (cur === targetId ? null : cur));
        }, 6500);
      }
    }
  }, [menuSignal?.type, menuSignal?.tick, menuSignal?.pedidoId]);

  useEffect(() => {
    if (activeMenuScreen === 'none') return;
    const handleEsc = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        closeMenuModalToHome();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeMenuScreen, closeMenuModalToHome]);

  const activeCliente = useMemo(
    () =>
      myCliente ??
      (selectedClienteId > 0
        ? data.clientes.find((c) => c.id === selectedClienteId) ?? null
        : null),
    [myCliente, data.clientes, selectedClienteId]
  );

  const isEstradaDeChaoTravada = Boolean(
    activeCliente?.estradaDeChaoTravada || myCliente?.estradaDeChaoTravada
  );

  const persistSavedAddresses = useCallback(
    (list: SavedClientAddress[], clienteId?: number | null) => {
      const normalized = list.map((item) => {
        const kind = detectAddressKind(item);
        return {
          ...item,
          tipo: kind,
          apelido:
            kind === 'CASA'
              ? 'Casa'
              : kind === 'TRABALHO'
              ? 'Trabalho'
              : item.apelido.trim() || 'Outro local',
        };
      });
      setSavedAddresses(normalized);
      const targetId = clienteId ?? activeCliente?.id ?? myCliente?.id;
      try {
        localStorage.setItem(
          getClientAddressesStorageKey(targetId),
          JSON.stringify(normalized)
        );
      } catch {
        // ignore storage quota errors
      }
      if (targetId && apiFetch) {
        void apiFetch(`/api/clientes/${targetId}/flags`, {
          method: 'PATCH',
          body: JSON.stringify({ enderecosSalvos: normalized }),
        }).catch(() => {});
      }
    },
    [activeCliente?.id, myCliente?.id, apiFetch]
  );

  useEffect(() => {
    const cli = activeCliente ?? myCliente;
    if (!cli) return;
    const key = getClientAddressesStorageKey(cli.id);
    let parsed: SavedClientAddress[] = [];
    const cloudList = Array.isArray(cli.enderecosSalvos) ? cli.enderecosSalvos : [];
    const sourceRawList: unknown[] = (() => {
      if (cloudList.length > 0) return cloudList;
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr)) return arr;
        }
      } catch {
        // ignore parse error
      }
      return [];
    })();

    parsed = sourceRawList
      .filter(
        (item): item is Record<string, unknown> =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as Record<string, unknown>).endereco === 'string' &&
          String((item as Record<string, unknown>).endereco).trim().length > 0
      )
      .map((item, idx) => {
        const rawId =
          typeof item.id === 'string' && item.id ? item.id : `addr-${idx + 1}`;
        const rawApelido =
          typeof item.apelido === 'string' && item.apelido.trim()
            ? item.apelido.trim()
            : `Endereço ${idx + 1}`;
        const rawTipo =
          item.tipo === 'CASA' || item.tipo === 'TRABALHO' || item.tipo === 'OUTRO'
            ? (item.tipo as ClientAddressKind)
            : undefined;
        const kind = detectAddressKind({
          id: rawId,
          tipo: rawTipo,
          apelido: rawApelido,
        });
        return {
          id: kind === 'CASA' ? 'casa' : kind === 'TRABALHO' ? 'trabalho' : rawId,
          tipo: kind,
          apelido:
            kind === 'CASA'
              ? 'Casa'
              : kind === 'TRABALHO'
              ? 'Trabalho'
              : rawApelido,
          endereco: String(item.endereco).trim(),
          estradaDeChao: Boolean(item.estradaDeChao),
          lat:
            typeof item.lat === 'number' && Number.isFinite(item.lat)
              ? item.lat
              : cli.lat ?? ALEGRE_ES_CENTER.lat,
          lng:
            typeof item.lng === 'number' && Number.isFinite(item.lng)
              ? item.lng
              : cli.lng ?? ALEGRE_ES_CENTER.lng,
        };
      });

    // Deduplica Casa / Trabalho preservando o mais recente caso exista legado duplicado
    const deduped: SavedClientAddress[] = [];
    for (const item of parsed) {
      if (item.tipo === 'CASA' || item.tipo === 'TRABALHO') {
        const idx = deduped.findIndex((x) => x.tipo === item.tipo);
        if (idx >= 0) {
          deduped[idx] = item;
        } else {
          deduped.push(item);
        }
      } else {
        deduped.push(item);
      }
    }
    parsed = deduped;

    if (parsed.length === 0 && cli.enderecoPadrao?.trim()) {
      const initial: SavedClientAddress = {
        id: 'casa',
        tipo: 'CASA',
        apelido: 'Casa',
        endereco: cli.enderecoPadrao.trim(),
        estradaDeChao: Boolean(cli.estradaDeChao),
        lat: cli.lat ?? ALEGRE_ES_CENTER.lat,
        lng: cli.lng ?? ALEGRE_ES_CENTER.lng,
      };
      parsed = [initial];
      try {
        localStorage.setItem(key, JSON.stringify(parsed));
      } catch {
        // ignore
      }
    }

    const savedChoice = readActiveAddressChoice(cli.id);
    const matched =
      (savedChoice?.mode === 'SAVED' && savedChoice.addressId
        ? parsed.find((a) => a.id === savedChoice.addressId)
        : null) ??
      parsed.find(
        (a) =>
          cli.enderecoPadrao &&
          a.endereco.trim().toLowerCase() === cli.enderecoPadrao.trim().toLowerCase()
      ) ??
      parsed[0];

    if (cli.estradaDeChaoTravada && matched && !matched.estradaDeChao) {
      parsed = parsed.map((a) =>
        a.id === matched.id ? { ...a, estradaDeChao: true } : a
      );
      try {
        localStorage.setItem(key, JSON.stringify(parsed));
      } catch {
        // ignore
      }
    }

    setSavedAddresses(parsed);
    if (matched) {
      const resolved = resolveCoordsForAddressText(
        matched.endereco || cli.enderecoPadrao,
        visibleLojas,
        { lat: matched.lat, lng: matched.lng }
      );
      setAddressMode('SAVED');
      setSelectedAddressId(matched.id);
      setCustomEndereco(matched.endereco || cli.enderecoPadrao);
      setDestinoCoords({ lat: resolved.lat, lng: resolved.lng });
      setEstradaDeChaoDraft(
        cli.estradaDeChaoTravada ? true : Boolean(matched.estradaDeChao)
      );
    } else {
      setAddressMode('SAVED');
      setSelectedAddressId('');
      setCustomEndereco('');
    }
    setCidadeCapitalDraft(false);
  }, [activeCliente?.id, myCliente?.id, activeCliente?.estradaDeChaoTravada]);

  const handleSelectSavedAddress = useCallback(
    async (
      addr: SavedClientAddress,
      options?: { preserveFreight?: boolean }
    ) => {
      const preserveFreight = Boolean(options?.preserveFreight);
      const effectiveEstradaDeChao = isEstradaDeChaoTravada
        ? true
        : Boolean(addr.estradaDeChao);
      const hasValidSavedCoords = isValidNonZeroCoords(addr.lat, addr.lng);
      const resolved = hasValidSavedCoords
        ? { lat: addr.lat, lng: addr.lng, matched: false }
        : resolveCoordsForAddressText(
            addr.endereco,
            visibleLojas,
            { lat: addr.lat, lng: addr.lng }
          );
      const nextLat = hasValidSavedCoords
        ? addr.lat
        : resolved.matched
        ? resolved.lat
        : addr.lat;
      const nextLng = hasValidSavedCoords
        ? addr.lng
        : resolved.matched
        ? resolved.lng
        : addr.lng;
      setAddressMode('SAVED');
      setSelectedAddressId(addr.id);
      setCustomEndereco(addr.endereco);
      setEstradaDeChaoDraft(effectiveEstradaDeChao);
      setCidadeCapitalDraft(false);
      setEditingAddressId(addr.id);
      setAddressApelidoDraft(addr.apelido);
      setAddressDraft(addr.endereco);
      setAddressPickerOpen(false);
      setAddressQuickAddOpen(false);

      // Dentro da sacola, manter o frete já calculado sem sobrescrever as coordenadas salvas do cliente
      if (preserveFreight) {
        onNotify?.('ok', `Endereço alterado para ${addr.apelido}!`);
        return;
      }

      setDestinoCoords({ lat: nextLat, lng: nextLng });

      const targetCli = activeCliente ?? myCliente;
      writeActiveAddressChoice(targetCli?.id, {
        mode: 'SAVED',
        addressId: addr.id,
        endereco: addr.endereco,
        lat: nextLat,
        lng: nextLng,
      });

      setQuoteCheckTick((t) => t + 1);
      onNotify?.('ok', `Endereço alterado para ${addr.apelido}!`);

      if (targetCli) {
        try {
          await apiFetch(`/api/clientes/${targetCli.id}/flags`, {
            method: 'PATCH',
            body: JSON.stringify({
              estradaDeChao: effectiveEstradaDeChao,
              cidadeCapital: false,
              enderecoPadrao: addr.endereco,
              lat: nextLat,
              lng: nextLng,
            }),
          });
          await onRefresh();
          setQuoteCheckTick((t) => t + 1);
        } catch (err: unknown) {
          onNotify?.(
            'err',
            err instanceof Error
              ? err.message
              : 'Erro ao trocar endereço selecionado.'
          );
        }
      }
    },
    [
      activeCliente,
      myCliente,
      isEstradaDeChaoTravada,
      visibleLojas,
      apiFetch,
      onRefresh,
      onNotify,
    ]
  );

  const handleSaveQuickAddress = useCallback(async () => {
    const cleaned = quickAddrText.trim();
    if (!cleaned || quickAddrBusy) return;
    if (
      !quickAddrRealLocationOk ||
      !isValidNonZeroCoords(quickAddrPinCoords.lat, quickAddrPinCoords.lng)
    ) {
      onNotify?.(
        'err',
        'Confirme o ponto exato no mapa (pelo CEP ou tocando no mapa) antes de salvar.'
      );
      return;
    }
    setQuickAddrBusy(true);
    try {
      const rawLabel = quickAddrApelido.trim();
      const detectedKind = detectAddressKind({ apelido: rawLabel || 'Casa' });
      const apelidoClean =
        detectedKind === 'CASA'
          ? 'Casa'
          : detectedKind === 'TRABALHO'
          ? 'Trabalho'
          : rawLabel || `Endereço ${savedAddresses.length + 1}`;
      const effectiveEstrada = isEstradaDeChaoTravada ? true : quickAddrEstrada;
      const newId =
        detectedKind === 'CASA'
          ? 'casa'
          : detectedKind === 'TRABALHO'
          ? 'trabalho'
          : `addr-${Date.now()}`;
      const newAddr: SavedClientAddress = {
        id: newId,
        tipo: detectedKind,
        apelido: apelidoClean,
        endereco: cleaned,
        estradaDeChao: effectiveEstrada,
        lat: quickAddrPinCoords.lat,
        lng: quickAddrPinCoords.lng,
      };
      const targetCli = activeCliente ?? myCliente;
      const nextList =
        detectedKind === 'CASA' || detectedKind === 'TRABALHO'
          ? savedAddresses.some((a) => detectAddressKind(a) === detectedKind)
            ? savedAddresses.map((a) =>
                detectAddressKind(a) === detectedKind ? newAddr : a
              )
            : [...savedAddresses, newAddr]
          : [...savedAddresses, newAddr];
      persistSavedAddresses(nextList, targetCli?.id);
      setQuickAddrApelido('');
      setQuickAddrText('');
      setQuickAddrEstrada(false);
      setQuickAddrPinMoved(false);
      setQuickAddrRealLocationOk(false);
      setQuickAddrLocationSource(null);
      setAddressQuickAddOpen(false);
      await handleSelectSavedAddress(newAddr);
    } finally {
      setQuickAddrBusy(false);
    }
  }, [
    quickAddrText,
    quickAddrApelido,
    quickAddrEstrada,
    quickAddrBusy,
    quickAddrPinCoords,
    quickAddrRealLocationOk,
    savedAddresses,
    isEstradaDeChaoTravada,
    activeCliente,
    myCliente,
    persistSavedAddresses,
    handleSelectSavedAddress,
    onNotify,
  ]);

  const activeSavedAddress = useMemo(
    () => savedAddresses.find((a) => a.id === selectedAddressId) ?? null,
    [savedAddresses, selectedAddressId]
  );

  const clientMaxRadiusKm = useMemo(
    () =>
      Math.max(
        1,
        platformRules.coberturaEntregaKm ||
          (activeCliente?.cidadeCapital || cidadeCapitalDraft
            ? platformRules.raioClienteCapitalKm
            : platformRules.raioClientePadraoKm)
      ),
    [activeCliente?.cidadeCapital, cidadeCapitalDraft, platformRules]
  );

  const activeClienteHasValidCpf = useMemo(
    () => Boolean(activeCliente && isValidCpf(activeCliente.cpf)),
    [activeCliente]
  );

  const activeClienteHasVerifiedEmail = useMemo(
    () => Boolean(activeCliente),
    [activeCliente]
  );

  useEffect(() => {
    if (
      activeClienteHasValidCpf &&
      activeClienteHasVerifiedEmail &&
      checkoutCpfError
    ) {
      setCheckoutCpfError(null);
    }
  }, [activeClienteHasValidCpf, activeClienteHasVerifiedEmail, checkoutCpfError]);

  const [liveSaldoCreditos, setLiveSaldoCreditos] = useState<number | null>(null);

  const refreshLiveClienteSaldo = useCallback(async () => {
    if (!activeCliente?.id) {
      setLiveSaldoCreditos(null);
      return;
    }
    try {
      const fresh = await fetchFreshClienteSaldoFromFirestore(activeCliente.id);
      if (fresh.docId) {
        setLiveSaldoCreditos(Math.max(0, fresh.saldoBTM));
      }
    } catch {
      // mantém fallback do estado atual se offline
    }
  }, [activeCliente?.id]);

  useEffect(() => {
    void refreshLiveClienteSaldo();
  }, [refreshLiveClienteSaldo, bagModalOpen, addBalanceOpen, viewMode, activeMenuScreen]);

  const clienteSaldoCreditos = useMemo(() => {
    if (liveSaldoCreditos !== null) {
      return Math.max(0, liveSaldoCreditos);
    }
    const raw = activeCliente?.saldoCreditos ?? activeCliente?.saldoBTM ?? 0;
    return fromCents(Math.max(0, toCents(raw)));
  }, [liveSaldoCreditos, activeCliente?.saldoCreditos, activeCliente?.saldoBTM]);

  const pixConfig = useMemo(
    () => getPlatformPixConfig(data.configuracoes),
    [data.configuracoes]
  );

  useEffect(() => {
    if (activeCliente && !customEndereco) {
      setCustomEndereco(activeCliente.enderecoPadrao);
      setDestinoCoords({ lat: activeCliente.lat, lng: activeCliente.lng });
    }
  }, [activeCliente, customEndereco]);

  const categories = useMemo(() => {
    const set = new Set<string>(['Todas']);
    for (const l of visibleLojas) set.add(l.categoria);
    return Array.from(set);
  }, [visibleLojas]);

  const selectedDeliveryCityLabel = useMemo(() => {
    const selectedAddrText = (
      activeSavedAddress?.endereco ||
      customEndereco ||
      activeCliente?.enderecoPadrao ||
      ''
    ).trim();
    if (selectedAddrText) {
      const fromAddr = extractCityFromAddressText(
        selectedAddrText,
        visibleLojas
      );
      if (fromAddr) return fromAddr;
      const matchesDefaultAddr =
        !customEndereco.trim() ||
        customEndereco.trim() === (activeCliente?.enderecoPadrao || '').trim();
      if (matchesDefaultAddr && activeCliente?.cidade?.trim()) {
        return activeCliente.cidade.trim();
      }
    }
    return '';
  }, [
    activeSavedAddress?.endereco,
    customEndereco,
    activeCliente?.enderecoPadrao,
    activeCliente?.cidade,
    visibleLojas,
  ]);

  const activeAddressCityNorm = useMemo(() => {
    if (selectedDeliveryCityLabel) {
      return normalizeCityText(selectedDeliveryCityLabel);
    }
    if (gpsDetectedCity?.trim()) {
      return normalizeCityText(gpsDetectedCity);
    }
    return '';
  }, [selectedDeliveryCityLabel, gpsDetectedCity]);

  const activeRegionDisplayLabel = useMemo(() => {
    if (selectedDeliveryCityLabel) return selectedDeliveryCityLabel;
    if (gpsDetectedCity?.trim()) return gpsDetectedCity.trim();
    return customEndereco || 'sua região atual';
  }, [selectedDeliveryCityLabel, gpsDetectedCity, customEndereco]);

  const clientMaintenance = useMemo(() => {
    const knownCities = data.lojas
      .filter((l) => Boolean(l.cidade?.trim()))
      .map((l) => ({
        cityName: l.cidade!.trim(),
        stateCode: (l.estado || '').trim(),
      }));
    return resolveMaintenanceForLocation(maintenanceConfig, {
      city: selectedDeliveryCityLabel || gpsDetectedCity,
      state: activeCliente?.estado || '',
      addressText: customEndereco || activeCliente?.enderecoPadrao || '',
      knownCities,
    });
  }, [
    maintenanceConfig,
    data.lojas,
    selectedDeliveryCityLabel,
    gpsDetectedCity,
    activeCliente?.estado,
    activeCliente?.enderecoPadrao,
    customEndereco,
  ]);

  // Chave estável da origem atual do cliente + coordenadas individuais de cada loja
  const currentOriginRouteKey = useMemo(() => {
    if (!isValidRouteCoord(destinoCoords.lat, destinoCoords.lng)) return '';
    return `${Number(destinoCoords.lat).toFixed(4)},${Number(destinoCoords.lng).toFixed(4)}`;
  }, [destinoCoords.lat, destinoCoords.lng]);

  const storesRouteCoordSignature = useMemo(() => {
    return visibleLojas
      .map(
        (l) =>
          `${l.id}:${Number(l.lat || 0).toFixed(5)},${Number(l.lng || 0).toFixed(5)}`
      )
      .sort()
      .join('|');
  }, [visibleLojas]);

  // Calcula a distância REAL pela rota rodoviária do cliente até CADA loja separadamente (Google Routes API / OSRM)
  useEffect(() => {
    if (!currentOriginRouteKey || visibleLojas.length === 0) {
      setStoreRouteDistances({});
      setStoreRouteErrors({});
      setStoreRoutesLoading(false);
      setStoreRouteOriginKey(currentOriginRouteKey);
      return;
    }

    const origin = { lat: Number(destinoCoords.lat), lng: Number(destinoCoords.lng) };
    const cachedImmediate: Record<number, StoreRouteDistanceEntry> = {};
    const pendingStores: Array<{ id: number; lat: number; lng: number }> = [];
    const immediateErrors: Record<number, string> = {};

    for (const l of visibleLojas) {
      if (!isValidRouteCoord(l.lat, l.lng)) {
        immediateErrors[l.id] = 'Loja sem localização válida no mapa.';
        continue;
      }
      const cached = getCachedStoreRouteDistance(origin, {
        lat: Number(l.lat),
        lng: Number(l.lng),
      });
      if (cached) {
        cachedImmediate[l.id] = cached;
      } else {
        pendingStores.push({ id: l.id, lat: Number(l.lat), lng: Number(l.lng) });
      }
    }

    // Limpa distâncias antigas da origem anterior imediatamente para não mostrar frete chutado
    setStoreRouteDistances(cachedImmediate);
    setStoreRouteErrors(immediateErrors);
    setStoreRouteOriginKey(currentOriginRouteKey);

    if (pendingStores.length === 0) {
      setStoreRoutesLoading(false);
      return;
    }

    const controller = new AbortController();
    let cancelled = false;
    setStoreRoutesLoading(true);

    void fetchStoreRouteDistances(origin, pendingStores, controller.signal)
      .then((res) => {
        if (cancelled) return;
        setStoreRouteDistances((prev) => ({ ...prev, ...res.distances }));
        setStoreRouteErrors((prev) => ({ ...prev, ...res.errors }));
      })
      .catch(() => {
        if (cancelled) return;
        const errMap: Record<number, string> = {};
        for (const s of pendingStores) {
          errMap[s.id] = 'Não foi possível calcular a rota rodoviária.';
        }
        setStoreRouteErrors((prev) => ({ ...prev, ...errMap }));
      })
      .finally(() => {
        if (!cancelled) {
          setStoreRoutesLoading(false);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [currentOriginRouteKey, storesRouteCoordSignature]);

  const activeRouteDistancesForOrigin = useMemo(() => {
    if (storeRouteOriginKey !== currentOriginRouteKey) {
      return {} as Record<number, StoreRouteDistanceEntry>;
    }
    return storeRouteDistances;
  }, [storeRouteOriginKey, currentOriginRouteKey, storeRouteDistances]);

  const lojasComDistanciaSemCategoria = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visibleLojas
      .filter((l) => {
        if (!q) return true;
        return (
          l.nome.toLowerCase().includes(q) ||
          l.categoria.toLowerCase().includes(q) ||
          l.cardapio.some(
            (item) =>
              !item.pausado &&
              (item.nome.toLowerCase().includes(q) ||
                item.descricao.toLowerCase().includes(q) ||
                (item.categoriaCardapio || '').toLowerCase().includes(q))
          )
        );
      })
      .map((loja) => {
        const routeHit = activeRouteDistancesForOrigin[loja.id] ?? null;
        const routeError =
          storeRouteOriginKey === currentOriginRouteKey
            ? storeRouteErrors[loja.id]
            : undefined;
        const routeLoading =
          routeHit === null &&
          !routeError &&
          Boolean(currentOriginRouteKey) &&
          (storeRoutesLoading || storeRouteOriginKey !== currentOriginRouteKey);
        return {
          loja,
          distKm: routeHit ? routeHit.distanceKm : null,
          routeLoading,
          routeError,
        };
      })
      .sort((a, b) => {
        if (a.loja.ativa !== b.loja.ativa) return a.loja.ativa ? -1 : 1;
        const da = a.distKm ?? Number.POSITIVE_INFINITY;
        const db = b.distKm ?? Number.POSITIVE_INFINITY;
        if (da !== db) return da - db;
        return a.loja.id - b.loja.id;
      });
  }, [
    visibleLojas,
    search,
    activeRouteDistancesForOrigin,
    storeRouteOriginKey,
    currentOriginRouteKey,
    storeRouteErrors,
    storeRoutesLoading,
  ]);

  const matchesUserRegion = useCallback(
    (item: { loja: Loja; distKm: number | null; routeLoading: boolean }) => {
      const storeCityRaw = (item.loja.cidade || '').trim();
      if (activeAddressCityNorm && storeCityRaw) {
        if (!areSameCity(storeCityRaw, activeAddressCityNorm)) {
          return false;
        }
      }
      // Enquanto a rota real ainda está calculando, mantém a loja visível exibindo "Calculando frete..."
      if (item.distKm === null) {
        return true;
      }
      const storeMaxKm = getEffectiveLojaCoverageKm(
        item.loja,
        platformRules,
        clientMaxRadiusKm
      );
      return item.distKm <= storeMaxKm;
    },
    [activeAddressCityNorm, clientMaxRadiusKm, platformRules]
  );

  const lojasBaseDentroRaio = useMemo(
    () => {
      if (isGuestMode) return lojasComDistanciaSemCategoria;
      return lojasComDistanciaSemCategoria.filter(matchesUserRegion);
    },
    [isGuestMode, lojasComDistanciaSemCategoria, matchesUserRegion]
  );

  const lojasComDistancia = useMemo(() => {
    return lojasComDistanciaSemCategoria.filter(({ loja: l }) => {
      return (
        selectedCategory === 'Todas' || l.categoria === selectedCategory
      );
    });
  }, [lojasComDistanciaSemCategoria, selectedCategory]);

  const lojasDentroRaio = useMemo(
    () => {
      if (isGuestMode) return lojasComDistancia;
      return lojasComDistancia.filter(matchesUserRegion);
    },
    [isGuestMode, lojasComDistancia, matchesUserRegion]
  );

  const lojasForaRaioCount = useMemo(
    () =>
      lojasComDistancia.filter((item) => {
        if (item.distKm === null) return false;
        const storeMaxKm = getEffectiveLojaCoverageKm(
          item.loja,
          platformRules,
          clientMaxRadiusKm
        );
        return item.distKm > storeMaxKm;
      }).length,
    [lojasComDistancia, clientMaxRadiusKm, platformRules]
  );

  const currentLoja = useMemo(() => {
    if (lojasBaseDentroRaio.length === 0) return null;
    if (selectedLoja) {
      const match = lojasBaseDentroRaio.find(
        (item) => item.loja.id === selectedLoja.id
      );
      if (match) return match.loja;
    }
    return lojasBaseDentroRaio[0]?.loja ?? null;
  }, [lojasBaseDentroRaio, selectedLoja]);

  const currentLojaDistKm = useMemo<number | null>(() => {
    if (!currentLoja) return null;
    const hit = activeRouteDistancesForOrigin[currentLoja.id];
    return hit ? hit.distanceKm : null;
  }, [currentLoja, activeRouteDistancesForOrigin]);

  const currentLojaRouteError = useMemo<string | undefined>(() => {
    if (!currentLoja || storeRouteOriginKey !== currentOriginRouteKey) return undefined;
    return storeRouteErrors[currentLoja.id];
  }, [currentLoja, storeRouteOriginKey, currentOriginRouteKey, storeRouteErrors]);

  const currentLojaRouteLoading = useMemo<boolean>(() => {
    if (!currentLoja || tipoEntrega === 'RETIRADA') return false;
    if (currentLojaDistKm !== null) return false;
    if (currentLojaRouteError) return false;
    return Boolean(currentOriginRouteKey);
  }, [
    currentLoja,
    tipoEntrega,
    currentLojaDistKm,
    currentLojaRouteError,
    currentOriginRouteKey,
  ]);

  const getStoreFreightInfo = useCallback(
    (
      targetLoja: Loja | null | undefined,
      options?: {
        distKm?: number | null;
        tipo?: TipoEntrega;
        subtotal?: number;
      }
    ): CustomerStoreFreightInfo & {
      isCalculating?: boolean;
      routeUnavailable?: boolean;
    } => {
      const tipo = options?.tipo ?? 'ENTREGA';
      const isRetirada = tipo === 'RETIRADA' || Boolean(targetLoja?.somenteRetirada);
      if (isRetirada || !targetLoja) {
        return calculateCustomerStoreFreight({
          loja: targetLoja,
          distanciaKm: 0,
          rules: deliveryRules,
          platformRules,
          tipoEntrega: tipo,
          subtotal: options?.subtotal ?? 0,
        });
      }

      const routeEntry = activeRouteDistancesForOrigin[targetLoja.id] ?? null;
      const resolvedDist =
        options?.distKm !== undefined &&
        options?.distKm !== null &&
        Number.isFinite(options.distKm)
          ? options.distKm
          : routeEntry
          ? routeEntry.distanceKm
          : null;

      if (resolvedDist === null) {
        const hasErr = Boolean(
          storeRouteOriginKey === currentOriginRouteKey &&
            storeRouteErrors[targetLoja.id]
        );
        return {
          valorFrete: 0,
          isGratis: false,
          isRetirada: false,
          foraAreaEntrega: false,
          distanciaKm: 0,
          freteGratisAcimaDe: null,
          freteGratisAcimaLabel: null,
          labelCurta: hasErr ? 'Rota indisponível' : 'Calculando frete...',
          labelLinha: hasErr ? 'Rota indisponível' : 'Calculando frete...',
          isCalculating: !hasErr,
          routeUnavailable: hasErr,
        };
      }

      return calculateCustomerStoreFreight({
        loja: targetLoja,
        distanciaKm: resolvedDist,
        rules: deliveryRules,
        platformRules,
        tipoEntrega: tipo,
        subtotal: options?.subtotal ?? 0,
      });
    },
    [
      activeRouteDistancesForOrigin,
      storeRouteOriginKey,
      currentOriginRouteKey,
      storeRouteErrors,
      deliveryRules,
      platformRules,
    ]
  );

  const cartKey = useMemo(() => JSON.stringify(cartEntries), [cartEntries]);

  useEffect(() => {
    if (!currentLoja) {
      setServerQuote(null);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && currentLojaDistKm === null) {
      setServerQuote(null);
      setQuoteLoading(currentLojaRouteLoading);
      setQuoteError(currentLojaRouteError ?? null);
      return;
    }
    let cancelled = false;
    setQuoteLoading(true);
    setQuoteError(null);

    const payloadItems = cartEntries.map((c) => ({
      id: c.item.id,
      nome: c.item.nome,
      qtd: c.qtd,
      preco: c.precoUnitario,
      montagemEscolha: c.montagemEscolha,
      opcoesIds: c.opcoesIds,
    }));

    void onCalculatePedido({
      lojaId: currentLoja.id,
      clienteId: activeCliente?.id ?? null,
      destinoLat: destinoCoords.lat,
      destinoLng: destinoCoords.lng,
      itens: payloadItems,
      tipoEntrega,
      cupomCodigo: appliedCupom,
      usarCreditos,
      estradaDeChao: estradaDeChaoDraft,
    })
      .then((quote) => {
        if (!cancelled) {
          setServerQuote(quote);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setQuoteError(
            err instanceof Error
              ? err.message
              : 'Erro ao calcular valores no servidor.'
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setQuoteLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    currentLoja?.id,
    currentLojaDistKm,
    currentLojaRouteLoading,
    currentLojaRouteError,
    cartKey,
    destinoCoords.lat,
    destinoCoords.lng,
    tipoEntrega,
    appliedCupom,
    usarCreditos,
    activeCliente?.id,
    activeCliente?.estradaDeChao,
    activeCliente?.cidadeCapital,
    estradaDeChaoDraft,
    platformRules.chovendoAgora,
    quoteCheckTick,
    onCalculatePedido,
  ]);

  // Consulta Open-Meteo em tempo real ao selecionar "Estrada de chão" na tela Meu Endereço
  useEffect(() => {
    if (activeMenuScreen !== 'enderecos' || !estradaDeChaoDraft) {
      setAddressWeatherCheck(null);
      return;
    }
    let cancelled = false;
    setAddressWeatherCheck({
      loading: true,
      heavyRain: false,
      summary: 'Consultando previsão do tempo (Open-Meteo)...',
    });
    void apiFetch<{
      heavyRain?: boolean;
      summary?: string;
    }>(
      `/api/clima?lat=${encodeURIComponent(String(clientGpsCoords.lat))}&lng=${encodeURIComponent(String(clientGpsCoords.lng))}`
    )
      .then((res) => {
        if (!cancelled) {
          setAddressWeatherCheck({
            loading: false,
            heavyRain: Boolean(res?.heavyRain) || platformRules.chovendoAgora,
            summary:
              res?.summary || 'Sem previsão de chuva forte nas próximas 2 horas.',
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAddressWeatherCheck(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [
    activeMenuScreen,
    estradaDeChaoDraft,
    clientGpsCoords.lat,
    clientGpsCoords.lng,
    platformRules.chovendoAgora,
    apiFetch,
  ]);

  const localAvailableDrivers = useMemo(
    () =>
      getAvailableDriversForStore(
        currentLoja ?? undefined,
        data.entregadores,
        [],
        platformRules,
        currentLojaDistKm
      ),
    [currentLoja, data.entregadores, platformRules, currentLojaDistKm]
  );

  const availableDriversCount = serverQuote
    ? serverQuote.entregadoresDisponiveis
    : localAvailableDrivers.length;

  const noDriversAvailable = Boolean(
    currentLoja && availableDriversCount === 0
  );

  const localWeightEval = useMemo(
    () =>
      evaluateOrderWeightRules({
        loja: currentLoja,
        itens: cartEntries.map((c) => ({ qtd: c.qtd, pesoKg: c.pesoUnitarioKg })),
        tipoEntrega,
        maxAppSupermarketKg: platformRules.limitePesoSupermercadoKg,
        restrictedCategories: platformRules.categoriasLimitePeso,
      }),
    [currentLoja, cartEntries, tipoEntrega, platformRules]
  );

  const pesoTotalKg = serverQuote?.pesoTotalKg ?? localWeightEval.pesoTotalKg;
  const pesoLimiteKg =
    serverQuote?.pesoLimiteKg !== undefined
      ? serverQuote.pesoLimiteKg
      : localWeightEval.limitePesoKg;
  const pesoExcedido =
    serverQuote?.pesoExcedido ?? localWeightEval.pesoExcedido;
  const pesoModo = serverQuote?.pesoModo ?? localWeightEval.modoPeso;
  const pesoMensagem = serverQuote?.pesoMensagem ?? localWeightEval.mensagem;

  const localCartSubtotal = useMemo(
    () =>
      Math.round(
        cartEntries.reduce(
          (acc, entry) => acc + entry.precoUnitario * entry.qtd,
          0
        ) * 100
      ) / 100,
    [cartEntries]
  );

  const localCurrentLojaFreight = useMemo(
    () =>
      getStoreFreightInfo(currentLoja, {
        distKm: currentLojaDistKm,
        tipo: tipoEntrega,
        subtotal: localCartSubtotal,
      }),
    [
      getStoreFreightInfo,
      currentLoja,
      currentLojaDistKm,
      tipoEntrega,
      localCartSubtotal,
    ]
  );

  const serverQuoteMatchesCurrent = Boolean(
    serverQuote && serverQuote.tipoEntrega === tipoEntrega
  );
  const subtotal =
    serverQuoteMatchesCurrent && (serverQuote?.subtotal ?? 0) > 0
      ? serverQuote!.subtotal
      : localCartSubtotal;
  const taxaEntrega =
    tipoEntrega === 'RETIRADA'
      ? 0
      : serverQuoteMatchesCurrent && serverQuote
      ? serverQuote.taxaEntrega
      : localCurrentLojaFreight.valorFrete;
  const descontoCupom = serverQuoteMatchesCurrent
    ? serverQuote?.descontoCupom ?? 0
    : 0;
  const total =
    cartEntries.length === 0
      ? 0
      : Math.max(
          0,
          Math.round((subtotal + taxaEntrega - descontoCupom) * 100) / 100
        );
  const creditoAplicado = serverQuote?.creditoAplicado ?? 0;
  const valorPagarFinal = serverQuote?.valorPagarFinal ?? total;
  const isCurrentFreteCalculating =
    tipoEntrega === 'ENTREGA' &&
    (currentLojaRouteLoading ||
      Boolean(localCurrentLojaFreight.isCalculating) ||
      (quoteLoading && !serverQuoteMatchesCurrent));
  const distanciaKm =
    serverQuoteMatchesCurrent && serverQuote && serverQuote.distanciaKm > 0
      ? serverQuote.distanciaKm
      : currentLojaDistKm ?? 0;
  const currentLojaMaxRadiusKm = useMemo(
    () =>
      getEffectiveLojaCoverageKm(
        currentLoja,
        platformRules,
        clientMaxRadiusKm
      ),
    [currentLoja, platformRules, clientMaxRadiusKm]
  );
  const foraAreaEntrega =
    !isCurrentFreteCalculating &&
    (Boolean(serverQuote?.foraAreaEntrega) ||
      localCurrentLojaFreight.foraAreaEntrega ||
      (tipoEntrega === 'ENTREGA' &&
        currentLojaDistKm !== null &&
        distanciaKm > currentLojaMaxRadiusKm));
  const bloqueadoClimaEstradaChao =
    tipoEntrega === 'ENTREGA' &&
    estradaDeChaoDraft &&
    (Boolean(serverQuote?.bloqueadoClimaEstradaChao) ||
      platformRules.chovendoAgora);

  const loadSavedCards = useCallback(async (): Promise<SavedMercadoPagoCard[]> => {
    if (isGuestMode || !activeCliente?.email) {
      setSavedCards([]);
      setSelectedCardId(null);
      setOrderSelectedSavedCardId(null);
      return [];
    }
    try {
      window.localStorage.removeItem(
        getLegacySavedCardsStorageKey(activeCliente.id)
      );
    } catch {
      // ignore storage errors
    }
    setSavedCardsLoading(true);
    try {
      const res = await apiFetch<{
        mode: MercadoPagoMode;
        cards: SavedMercadoPagoCard[];
      }>('/api/mercadopago/customer/cards', {
        method: 'GET',
      });
      const cards = Array.isArray(res.cards) ? res.cards : [];
      setSavedCards(cards);
      setSelectedCardId((prev) =>
        prev && cards.some((c) => c.id === prev) ? prev : cards[0]?.id ?? null
      );
      setOrderSelectedSavedCardId((prev) =>
        prev && cards.some((c) => c.id === prev) ? prev : cards[0]?.id ?? null
      );
      return cards;
    } catch {
      return [];
    } finally {
      setSavedCardsLoading(false);
    }
  }, [activeCliente?.email, activeCliente?.id, apiFetch, isGuestMode]);

  useEffect(() => {
    void loadSavedCards();
  }, [loadSavedCards]);

  const toggleAddCardForm = () => {
    setShowAddCardForm((wasOpen) => {
      const nextOpen = !wasOpen;
      if (nextOpen) {
        setCardForm((prev) => ({
          ...prev,
          nome: prev.nome || activeCliente?.nome?.toUpperCase() || '',
          cpf:
            prev.cpf ||
            (activeCliente?.cpf ? maskCpf(activeCliente.cpf) : ''),
        }));
        void ensureMercadoPagoSecurityLoaded();
      }
      return nextOpen;
    });
    setCardFormError(null);
  };

  const handleSaveNewCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingNewCard || !activeCliente?.email) return;

    const digits = cardForm.numero.replace(/\D/g, '');
    const holder = cardForm.nome.trim().toUpperCase();
    const expiry = cardForm.validade.trim();
    const cvvDigits = cardForm.cvv.replace(/\D/g, '');
    const cpfDigits = stripDocumentDigits(
      cardForm.cpf || activeCliente.cpf || ''
    );
    const apelido = cardForm.apelido.trim();

    if (digits.length < 13 || digits.length > 16) {
      setCardFormError('Informe um número de cartão válido (13 a 16 dígitos).');
      return;
    }
    if (holder.length < 3) {
      setCardFormError('Informe o nome impresso no cartão.');
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      setCardFormError('Informe a validade no formato MM/AA.');
      return;
    }
    if (cvvDigits.length < 3 || cvvDigits.length > 4) {
      setCardFormError('Informe o CVV com 3 ou 4 dígitos.');
      return;
    }
    if (!isValidCpf(cpfDigits)) {
      setCardFormError('Informe um CPF válido do titular do cartão (11 dígitos).');
      return;
    }

    setSavingNewCard(true);
    setCardFormError(null);
    try {
      const cfg = (await loadMpPublicConfig()) ?? mpPublicConfig;
      if (!cfg?.publicKey) {
        throw new Error(
          cfg?.configError
            ? `Não foi possível conectar ao servidor de pagamento do Mercado Pago (${cfg.configError}). Tente novamente em instantes.`
            : 'Chave pública do Mercado Pago não configurada para o ambiente atual. Verifique no painel ADM ou tente novamente em instantes.'
        );
      }

      const tokenized = await tokenizeCardWithMercadoPago({
        publicKey: cfg.publicKey,
        cardNumber: digits,
        cardholderName: holder,
        expiryMmYy: expiry,
        securityCode: cvvDigits,
        cpf: cpfDigits,
        cardMode: 'CREDITO',
      });

      const res = await apiFetch<{
        mode: MercadoPagoMode;
        card: SavedMercadoPagoCard;
        cards: SavedMercadoPagoCard[];
      }>('/api/mercadopago/customer/cards', {
        method: 'POST',
        body: JSON.stringify({
          cardToken: tokenized.cardToken,
          paymentMethodId: tokenized.paymentMethodId,
          issuerId: tokenized.issuerId,
          holderName: holder,
          cpf: cpfDigits,
          phone: String(activeCliente.telefone || '').trim(),
          apelido,
        }),
      });

      const nextCards = Array.isArray(res.cards) ? res.cards : [];
      setSavedCards(nextCards);
      setSelectedCardId(res.card?.id ?? nextCards[0]?.id ?? null);
      setOrderSelectedSavedCardId(res.card?.id ?? nextCards[0]?.id ?? null);
      setCardForm({
        numero: '',
        nome: '',
        validade: '',
        cvv: '',
        cpf: '',
        apelido: '',
      });
      setCardFormError(null);
      setShowAddCardForm(false);
      onNotify?.('ok', 'Cartão salvo com segurança no Mercado Pago!');
    } catch (err: unknown) {
      const msg = toFriendlyClientError(
        err,
        'Não foi possível salvar o cartão no Mercado Pago. Confira os dados e tente novamente.',
        'ClienteApp:saveCard'
      );
      setCardForm((prev) => ({ ...prev, cvv: '' }));
      setCardFormError(msg);
      onNotify?.('err', msg);
    } finally {
      setSavingNewCard(false);
    }
  };

  const handleRemoveSavedCard = async (cardId: string) => {
    if (deletingCardId) return;
    setDeletingCardId(cardId);
    try {
      const res = await apiFetch<{
        mode: MercadoPagoMode;
        deletedCardId: string;
        cards: SavedMercadoPagoCard[];
      }>(`/api/mercadopago/customer/cards/${encodeURIComponent(cardId)}`, {
        method: 'DELETE',
      });
      const nextCards = Array.isArray(res.cards) ? res.cards : [];
      setSavedCards(nextCards);
      if (selectedCardId === cardId) {
        setSelectedCardId(nextCards[0]?.id ?? null);
      }
      if (orderSelectedSavedCardId === cardId) {
        setOrderSelectedSavedCardId(nextCards[0]?.id ?? null);
      }
      onNotify?.('ok', 'Cartão removido da sua carteira.');
    } catch (err: unknown) {
      const msg = toFriendlyClientError(
        err,
        'Não foi possível excluir o cartão agora. Tente novamente.',
        'ClienteApp:removeCard'
      );
      onNotify?.('err', msg);
    } finally {
      setDeletingCardId(null);
    }
  };

  const selectedCard = useMemo(
    () => savedCards.find((c) => c.id === selectedCardId) ?? savedCards[0] ?? null,
    [savedCards, selectedCardId]
  );

  const cartItemCount = useMemo(
    () => cartEntries.reduce((acc, entry) => acc + entry.qtd, 0),
    [cartEntries]
  );

  const detectedCityLabel = useMemo(() => {
    const fromAddr = extractCityFromAddressText(
      customEndereco || activeCliente?.enderecoPadrao || '',
      visibleLojas
    );
    if (fromAddr) return fromAddr;
    const nearestStoreCity = lojasBaseDentroRaio[0]?.loja?.cidade?.trim();
    if (nearestStoreCity) return nearestStoreCity;
    if (activeCliente?.cidade?.trim()) return activeCliente.cidade.trim();
    return 'Alegre';
  }, [
    customEndereco,
    activeCliente?.enderecoPadrao,
    activeCliente?.cidade,
    visibleLojas,
    lojasBaseDentroRaio,
  ]);

  const subtotalEfetivo = subtotal;
  const totalBaseEfetivo =
    cartEntries.length === 0
      ? 0
      : Math.max(
          0,
          Math.round((subtotalEfetivo + taxaEntrega - descontoCupom) * 100) / 100
        );

  const totalExibidoCheckout = totalBaseEfetivo;
  const creditoAplicadoEfetivo =
    usarCreditos && clienteSaldoCreditos > 0
      ? fromCents(
          Math.min(toCents(clienteSaldoCreditos), toCents(totalExibidoCheckout))
        )
      : 0;
  const valorRestantePagar = fromCents(
    Math.max(0, toCents(totalExibidoCheckout) - toCents(creditoAplicadoEfetivo))
  );
  const saldoRestanteAposPedido = fromCents(
    Math.max(0, toCents(clienteSaldoCreditos) - toCents(creditoAplicadoEfetivo))
  );

  const cardChargeBase = usarCreditos ? valorRestantePagar : totalExibidoCheckout;
  const maxCardInstallments = useMemo(
    () =>
      getMaxCardInstallmentsForAmount(
        cardChargeBase,
        platformRules.valorMinParcelamentoCartao
      ),
    [cardChargeBase, platformRules.valorMinParcelamentoCartao]
  );

  useEffect(() => {
    if (cardMode === 'DEBITO' && parcelasCartao !== 1) {
      setParcelasCartao(1);
      return;
    }
    if (parcelasCartao > maxCardInstallments) {
      setParcelasCartao(maxCardInstallments);
    }
  }, [cardMode, parcelasCartao, maxCardInstallments]);

  const cardInstallmentOptions = useMemo(
    () =>
      CARD_INSTALLMENT_RATES.filter((item) => item.parcelas <= maxCardInstallments).map(
        (item) =>
          computeCardInstallmentDetails(
            cardChargeBase,
            item.parcelas,
            platformRules.valorMinParcelamentoCartao
          )
      ),
    [cardChargeBase, maxCardInstallments, platformRules.valorMinParcelamentoCartao]
  );

  const selectedCardInstallment = useMemo(() => {
    if (formaPagamento !== 'CARTAO' || cardMode === 'DEBITO') {
      return computeCardInstallmentDetails(
        cardChargeBase,
        1,
        platformRules.valorMinParcelamentoCartao
      );
    }
    return computeCardInstallmentDetails(
      cardChargeBase,
      parcelasCartao,
      platformRules.valorMinParcelamentoCartao
    );
  }, [
    formaPagamento,
    cardMode,
    cardChargeBase,
    parcelasCartao,
    platformRules.valorMinParcelamentoCartao,
  ]);

  const bagDisplayTotal =
    cartItemCount === 0
      ? 0
      : totalExibidoCheckout;

  useEffect(() => {
    onCartSummaryChange?.({
      itemCount: cartItemCount,
      total: bagDisplayTotal,
    });
  }, [cartItemCount, bagDisplayTotal, onCartSummaryChange]);

  const handleRemoveCartEntry = (cartKeyToRemove: string) => {
    setCartEntries((prev) => prev.filter((c) => c.cartKey !== cartKeyToRemove));
  };

  const handleGoToPaymentFromBag = () => {
    setBagModalOpen(false);
    setActiveMenuScreen('none');
    setPromoPageCategory(null);
    setSelectedProductModal(null);
    setViewMode('cardapio');
    if (currentLoja) {
      setStoreMenuOpen(true);
    }
    window.setTimeout(() => {
      document
        .getElementById('cliente-checkout-panel')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  };

  const handleAddItemFromStore = (
    loja: Loja,
    item: MenuItem,
    goToCheckout = false,
    options?: { openBag?: boolean; qty?: number }
  ) => {
    if (isGuestMode) {
      setSelectedProductModal(null);
      setPromoPageCategory(null);
      onRequireLogin?.();
      return;
    }
    const qtyToAdd = Math.max(1, Math.floor(Number(options?.qty ?? 1) || 1));
    const itemKey = String(item.id || `${loja.id}:${item.nome}`);
    const isDifferentStore = Boolean(currentLoja && currentLoja.id !== loja.id);
    setSelectedLoja(loja);
    setViewMode('cardapio');
    setPromoPageCategory(null);
    setSelectedProductModal(null);

    if (
      item.modoMontagem === 'CLIENTE_MONTA' &&
      Array.isArray(item.opcoesMontagem) &&
      item.opcoesMontagem.length > 0
    ) {
      if (isDifferentStore) {
        setCartEntries([]);
      }
      setStoreMenuOpen(true);
      setCustomizingItem(item);
      setSelectedOptionIds([]);
      setCustomObs('');
      return;
    }

    setCartEntries((prev) => {
      const base = isDifferentStore ? [] : prev;
      const existing = base.find((c) => c.cartKey === itemKey);
      if (existing) {
        return base.map((c) =>
          c.cartKey === itemKey ? { ...c, qtd: c.qtd + qtyToAdd } : c
        );
      }
      return [
        ...base,
        {
          cartKey: itemKey,
          item,
          qtd: qtyToAdd,
          precoUnitario: Number(item.preco) || 0,
          pesoUnitarioKg: Number(item.pesoKg ?? 0) || 0,
        },
      ];
    });

    onNotify?.(
      'ok',
      qtyToAdd > 1
        ? `${qtyToAdd}x "${item.nome}" adicionados à sua sacola!`
        : `"${item.nome}" adicionado à sua sacola!`
    );

    if (goToCheckout) {
      setBagModalOpen(false);
      setStoreMenuOpen(true);
      window.setTimeout(() => {
        document
          .getElementById('cliente-checkout-panel')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else if (options?.openBag) {
      setBagModalOpen(true);
    }
  };

  const promoCatalogItems = useMemo(() => {
    const sourceStores = lojasBaseDentroRaio.map((x) => x.loja);
    const list: Array<{
      loja: Loja;
      item: MenuItem;
      precoAntigo: number;
      precoNovo: number;
      subCategory: PromoSubCategory | null;
      bucket: 'COMBOS_LANCHES' | 'PIZZAS_MARMITAS_DOCES' | null;
    }> = [];

    for (const loja of sourceStores) {
      const menu = Array.isArray(loja.cardapio) ? loja.cardapio : [];
      for (const item of menu) {
        if (item.pausado) continue;
        const precoNovo = Number(item.preco) || 0;
        if (precoNovo <= 0) continue;
        const subCategory = resolvePromoSubCategory(item);
        const bucket: 'COMBOS_LANCHES' | 'PIZZAS_MARMITAS_DOCES' | null =
          subCategory === 'COMBOS' || subCategory === 'LANCHES'
            ? 'COMBOS_LANCHES'
            : subCategory === 'PIZZAS' ||
              subCategory === 'MARMITAS' ||
              subCategory === 'DOCES'
            ? 'PIZZAS_MARMITAS_DOCES'
            : null;
        const precoAntigo = Math.round(precoNovo * 1.18 * 100) / 100;
        list.push({ loja, item, precoAntigo, precoNovo, subCategory, bucket });
      }
    }
    return list;
  }, [lojasBaseDentroRaio]);

  const visiblePromoItems = useMemo(() => {
    if (!promoPageCategory) return [];
    if (promoPageCategory === 'TODAS') {
      return promoCatalogItems.filter((entry) => entry.bucket !== null);
    }
    return promoCatalogItems.filter((entry) => {
      if (entry.bucket !== promoPageCategory) return false;
      if (promoSubFilter !== 'TODOS' && entry.subCategory !== promoSubFilter) {
        return false;
      }
      return true;
    });
  }, [promoPageCategory, promoSubFilter, promoCatalogItems]);

  const featuredProducts = useMemo(
    () => promoCatalogItems.slice(0, 8),
    [promoCatalogItems]
  );

  const loadMpPublicConfig = useCallback(async (): Promise<MercadoPagoPublicConfig | null> => {
    try {
      const cfg = await apiFetch<MercadoPagoPublicConfig>('/api/mercadopago/public-config');
      setMpPublicConfig(cfg);
      return cfg;
    } catch {
      return null;
    }
  }, [apiFetch]);

  useEffect(() => {
    void loadMpPublicConfig();
  }, [loadMpPublicConfig]);

  useEffect(() => {
    if (orderPaymentModal || addBalanceOpen || activeMenuScreen === 'cartoes') {
      void loadMpPublicConfig();
    }
    if (orderPaymentModal || activeMenuScreen === 'cartoes') {
      void ensureMercadoPagoSecurityLoaded();
      void loadSavedCards();
    }
  }, [
    orderPaymentModal?.pedidoId,
    addBalanceOpen,
    activeMenuScreen,
    loadMpPublicConfig,
    loadSavedCards,
  ]);

  const handleCopyPixCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback silencioso
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const generateOrderPix = useCallback(
    async (pedidoId: number) => {
      setOrderPaymentModal((prev) =>
        prev && prev.pedidoId === pedidoId
          ? { ...prev, tab: 'PIX', loading: true, error: null }
          : prev
      );
      try {
        const res = await apiFetch<{
          pedido: Pedido;
          payment: OrderMercadoPagoPayment;
        }>(`/api/pedidos/${pedidoId}/pagamento/pix`, {
          method: 'POST',
          body: JSON.stringify({}),
        });
        const isOrderCancelledOrClosed =
          res.pedido.status === 'CANCELADO' ||
          res.pedido.status === 'DEVOLVIDO' ||
          res.pedido.status === 'NAO_DEVOLVIDO';
        const isApproved =
          !isOrderCancelledOrClosed &&
          (res.payment?.status === 'APROVADO' ||
            Boolean(res.pedido.pixConfirmado) ||
            res.pedido.status !== 'AGUARDANDO_CONFIRMACAO');
        setOrderPaymentModal((prev) =>
          prev && prev.pedidoId === pedidoId
            ? {
                ...prev,
                tab: 'PIX',
                valor: res.payment?.valor || prev.valor,
                payment: res.payment,
                loading: false,
                approved: isApproved,
                error: isOrderCancelledOrClosed
                  ? 'Este pedido foi cancelado.'
                  : res.payment?.status === 'RECUSADO' ||
                    res.payment?.status === 'CANCELADO'
                  ? res.payment.rejectionMessage ||
                    'Pagamento recusado ou expirado. Gere um novo PIX.'
                  : null,
              }
            : prev
        );
        if (isApproved) {
          await onRefresh();
          onNotify?.(
            'ok',
            'Pagamento Aprovado! Seu pedido foi enviado para a loja.'
          );
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Não foi possível gerar o código PIX agora.';
        setOrderPaymentModal((prev) =>
          prev && prev.pedidoId === pedidoId
            ? { ...prev, loading: false, error: msg }
            : prev
        );
      }
    },
    [apiFetch, onNotify, onRefresh]
  );

  const syncOrderPaymentStatus = useCallback(
    async (pedidoId: number, manual = false) => {
      if (manual) {
        setOrderPaymentModal((prev) =>
          prev && prev.pedidoId === pedidoId
            ? { ...prev, loading: true, error: null }
            : prev
        );
      }
      try {
        const res = await apiFetch<{
          pedido: Pedido;
          payment: OrderMercadoPagoPayment | null;
          approvedNow: boolean;
        }>(`/api/pedidos/${pedidoId}/pagamento/status`, {
          method: 'GET',
        });
        const isOrderCancelledOrClosed =
          res.pedido.status === 'CANCELADO' ||
          res.pedido.status === 'DEVOLVIDO' ||
          res.pedido.status === 'NAO_DEVOLVIDO';
        const isApproved =
          !isOrderCancelledOrClosed &&
          (res.payment?.status === 'APROVADO' ||
            Boolean(res.pedido.pixConfirmado) ||
            res.pedido.status !== 'AGUARDANDO_CONFIRMACAO');

        if (isOrderCancelledOrClosed) {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedidoId
              ? {
                  ...prev,
                  payment: res.payment ?? prev.payment,
                  loading: false,
                  approved: false,
                  error: 'Este pedido foi cancelado.',
                }
              : prev
          );
          await onRefresh();
          return;
        }

        if (isApproved) {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedidoId
              ? {
                  ...prev,
                  payment: res.payment ?? prev.payment,
                  loading: false,
                  approved: true,
                  error: null,
                }
              : prev
          );
          await onRefresh();
          onNotify?.(
            'ok',
            'Pagamento Aprovado! Seu pedido foi enviado para a loja.'
          );
          return;
        }

        if (
          res.payment &&
          (res.payment.status === 'RECUSADO' ||
            res.payment.status === 'CANCELADO')
        ) {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedidoId
              ? {
                  ...prev,
                  payment: res.payment,
                  loading: false,
                  error:
                    res.payment?.rejectionMessage ||
                    'Pagamento recusado. Tente novamente com outro cartão ou PIX.',
                }
              : prev
          );
          return;
        }

        setOrderPaymentModal((prev) =>
          prev && prev.pedidoId === pedidoId
            ? {
                ...prev,
                payment: res.payment ?? prev.payment,
                loading: false,
                error: manual
                  ? 'Aguardando confirmação do pagamento. Assim que for concluído, o pedido é aprovado automaticamente.'
                  : prev.error,
              }
            : prev
        );
      } catch (err: unknown) {
        if (manual) {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedidoId
              ? {
                  ...prev,
                  loading: false,
                  error:
                    err instanceof Error
                      ? err.message
                      : 'Não foi possível verificar o status do pagamento.',
                }
              : prev
          );
        }
      }
    },
    [apiFetch, onNotify, onRefresh]
  );

  // Polling automático a cada 3.5s enquanto o pagamento do pedido estiver PENDENTE no Mercado Pago
  useEffect(() => {
    if (
      !orderPaymentModal ||
      orderPaymentModal.approved ||
      !orderPaymentModal.payment ||
      orderPaymentModal.payment.status !== 'PENDENTE'
    ) {
      return;
    }
    const targetId = orderPaymentModal.pedidoId;
    const timer = window.setInterval(() => {
      void syncOrderPaymentStatus(targetId, false);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [orderPaymentModal, syncOrderPaymentStatus]);

  const openOrderPaymentModalForOrder = useCallback(
    async (pedido: Pedido, preferredTab?: 'PIX' | 'CARTAO') => {
      const lojaObj = data.lojas.find((item) => item.id === pedido.lojaId);
      const restante = Math.max(
        0,
        Number(pedido.valorTotal) - Number(pedido.creditoUsado || 0)
      );
      const tab: 'PIX' | 'CARTAO' =
        preferredTab ?? (pedido.formaPagamento === 'CARTAO' ? 'CARTAO' : 'PIX');

      setOrderCardForm({
        numero: '',
        nome: activeCliente?.nome?.toUpperCase() || '',
        validade: '',
        cvv: '',
        cpf: activeCliente?.cpf ? maskCpf(activeCliente.cpf) : '',
      });
      setOrderUseNewCard(false);
      setOrderSavedCardCvv('');
      setSaveCardForFuture(true);
      setOrderSelectedSavedCardId(selectedCardId || savedCards[0]?.id || null);
      const valorModal = restante > 0 ? restante : Number(pedido.valorTotal);
      const maxModalParcelas = getMaxCardInstallmentsForAmount(
        valorModal,
        platformRules.valorMinParcelamentoCartao
      );
      setOrderPaymentModal({
        pedidoId: pedido.id,
        lojaNome: lojaObj?.nome || `Loja #${pedido.lojaId}`,
        valor: valorModal,
        tab,
        cardMode: 'CREDITO',
        parcelas: Math.max(1, Math.min(maxModalParcelas, Number(pedido.parcelasCartao || 1))),
        payment: null,
        loading: true,
        approved: false,
        error: null,
      });

      try {
        const res = await apiFetch<{
          pedido: Pedido;
          payment: OrderMercadoPagoPayment | null;
          approvedNow: boolean;
        }>(`/api/pedidos/${pedido.id}/pagamento/status`, {
          method: 'GET',
        });

        const isOrderCancelledOrClosed =
          res.pedido.status === 'CANCELADO' ||
          res.pedido.status === 'DEVOLVIDO' ||
          res.pedido.status === 'NAO_DEVOLVIDO';
        const isApproved =
          !isOrderCancelledOrClosed &&
          (res.payment?.status === 'APROVADO' ||
            Boolean(res.pedido.pixConfirmado) ||
            res.pedido.status !== 'AGUARDANDO_CONFIRMACAO');

        if (isOrderCancelledOrClosed) {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedido.id
              ? {
                  ...prev,
                  payment: res.payment,
                  loading: false,
                  approved: false,
                  error: 'Este pedido foi cancelado.',
                }
              : prev
          );
          return;
        }

        if (isApproved) {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedido.id
              ? {
                  ...prev,
                  payment: res.payment,
                  loading: false,
                  approved: true,
                  error: null,
                }
              : prev
          );
          await onRefresh();
          return;
        }

        if (
          tab === 'PIX' &&
          (!res.payment ||
            res.payment.metodo !== 'PIX' ||
            res.payment.status !== 'PENDENTE' ||
            !res.payment.qrCode)
        ) {
          await generateOrderPix(pedido.id);
          return;
        }

        setOrderPaymentModal((prev) =>
          prev && prev.pedidoId === pedido.id
            ? {
                ...prev,
                payment: res.payment,
                loading: false,
                error:
                  res.payment &&
                  (res.payment.status === 'RECUSADO' ||
                    res.payment.status === 'CANCELADO')
                    ? res.payment.rejectionMessage ||
                      'Pagamento recusado. Tente novamente.'
                    : null,
              }
            : prev
        );
      } catch {
        if (tab === 'PIX') {
          await generateOrderPix(pedido.id);
        } else {
          setOrderPaymentModal((prev) =>
            prev && prev.pedidoId === pedido.id
              ? { ...prev, loading: false }
              : prev
          );
        }
      }
    },
    [activeCliente, apiFetch, data.lojas, generateOrderPix, onRefresh]
  );

  const handleSubmitOrderCardPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderPaymentModal || !activeCliente) return;

    const chosenSavedCard =
      savedCards.find((c) => c.id === orderSelectedSavedCardId) ??
      selectedCard ??
      savedCards[0] ??
      null;
    const isUsingSavedCard = Boolean(chosenSavedCard) && !orderUseNewCard;

    if (isUsingSavedCard) {
      const savedCvvDigits = orderSavedCardCvv.replace(/\D/g, '');
      if (savedCvvDigits.length < 3 || savedCvvDigits.length > 4) {
        setOrderPaymentModal((prev) =>
          prev
            ? {
                ...prev,
                error: 'Informe o CVV (3 ou 4 dígitos) do cartão salvo para confirmar.',
              }
            : prev
        );
        return;
      }
    }

    setOrderPaymentModal((prev) =>
      prev ? { ...prev, loading: true, error: null } : prev
    );

    // Captura temporária em memória apenas para o fluxo opcional de salvar cartão após aprovação
    const rawNewCardSnapshot = isUsingSavedCard
      ? null
      : {
          numero: orderCardForm.numero,
          nome: orderCardForm.nome,
          validade: orderCardForm.validade,
          cvv: orderCardForm.cvv,
          cpf: stripDocumentDigits(orderCardForm.cpf || activeCliente.cpf || ''),
          shouldSave: saveCardForFuture,
        };

    try {
      const cfg = (await loadMpPublicConfig()) ?? mpPublicConfig;
      if (!cfg?.publicKey) {
        throw new Error(
          cfg?.configError
            ? `Não foi possível carregar a chave de pagamento do Mercado Pago no servidor (${cfg.configError}). Tente novamente ou pague com PIX.`
            : 'Chave pública (Public Key) do Mercado Pago não configurada para o modo atual. Tente novamente ou pague com PIX.'
        );
      }

      let res: {
        pedido: Pedido;
        payment: OrderMercadoPagoPayment;
      };

      if (isUsingSavedCard && chosenSavedCard) {
        const tokenizedSaved = await tokenizeSavedCardWithMercadoPago({
          publicKey: cfg.publicKey,
          cardId: chosenSavedCard.id,
          securityCode: orderSavedCardCvv,
        });

        res = await apiFetch<{
          pedido: Pedido;
          payment: OrderMercadoPagoPayment;
        }>(`/api/pedidos/${orderPaymentModal.pedidoId}/pagamento/cartao`, {
          method: 'POST',
          body: JSON.stringify({
            cardToken: tokenizedSaved.cardToken,
            paymentMethodId: chosenSavedCard.paymentMethodId,
            issuerId: chosenSavedCard.issuerId,
            savedCardId: chosenSavedCard.id,
            installments:
              orderPaymentModal.cardMode === 'CREDITO'
                ? orderPaymentModal.parcelas
                : 1,
            payerCpf: stripDocumentDigits(activeCliente.cpf || ''),
            payerName: String(
              chosenSavedCard.holderName || activeCliente.nome || ''
            ).trim(),
            payerEmail: String(activeCliente.email || '').trim(),
            payerPhone: String(activeCliente.telefone || '').trim(),
            payerAddress: String(activeCliente.enderecoPadrao || '').trim(),
            payerCity: String(activeCliente.cidade || '').trim(),
            payerState: String(activeCliente.estado || '').trim(),
            deviceSessionId:
              tokenizedSaved.deviceSessionId ||
              getMercadoPagoDeviceSessionId() ||
              undefined,
          }),
        });

        // Nunca manter CVV em memória após envio
        setOrderSavedCardCvv('');
      } else {
        const cpfUsado = rawNewCardSnapshot?.cpf || '';
        const tokenized = await tokenizeCardWithMercadoPago({
          publicKey: cfg.publicKey,
          cardNumber: orderCardForm.numero,
          cardholderName: orderCardForm.nome,
          expiryMmYy: orderCardForm.validade,
          securityCode: orderCardForm.cvv,
          cpf: cpfUsado,
          cardMode: orderPaymentModal.cardMode,
        });

        res = await apiFetch<{
          pedido: Pedido;
          payment: OrderMercadoPagoPayment;
        }>(`/api/pedidos/${orderPaymentModal.pedidoId}/pagamento/cartao`, {
          method: 'POST',
          body: JSON.stringify({
            cardToken: tokenized.cardToken,
            paymentMethodId: tokenized.paymentMethodId,
            issuerId: tokenized.issuerId,
            installments:
              orderPaymentModal.cardMode === 'CREDITO'
                ? orderPaymentModal.parcelas
                : 1,
            payerCpf: cpfUsado,
            payerName: String(
              orderCardForm.nome || activeCliente.nome || ''
            ).trim(),
            payerEmail: String(activeCliente.email || '').trim(),
            payerPhone: String(activeCliente.telefone || '').trim(),
            payerAddress: String(activeCliente.enderecoPadrao || '').trim(),
            payerCity: String(activeCliente.cidade || '').trim(),
            payerState: String(activeCliente.estado || '').trim(),
            deviceSessionId:
              tokenized.deviceSessionId ||
              getMercadoPagoDeviceSessionId() ||
              undefined,
          }),
        });

        // Nunca manter CVV em memória após envio
        setOrderCardForm((prev) => ({ ...prev, cvv: '' }));
      }

      const isOrderCancelledOrClosed =
        res.pedido.status === 'CANCELADO' ||
        res.pedido.status === 'DEVOLVIDO' ||
        res.pedido.status === 'NAO_DEVOLVIDO';
      const isApproved =
        !isOrderCancelledOrClosed &&
        res.payment?.status === 'APROVADO' &&
        (Boolean(res.pedido.pixConfirmado) ||
          res.pedido.status !== 'AGUARDANDO_CONFIRMACAO');

      if (isApproved) {
        if (rawNewCardSnapshot) {
          setOrderCardForm((prev) => ({
            ...prev,
            numero: '',
            validade: '',
            cvv: '',
          }));
        }

        // Se o cliente marcou "Salvar cartão para próximas compras", gera token novo e salva no customer do Mercado Pago
        if (
          rawNewCardSnapshot &&
          rawNewCardSnapshot.shouldSave &&
          cfg.publicKey
        ) {
          try {
            const saveTokenized = await tokenizeCardWithMercadoPago({
              publicKey: cfg.publicKey,
              cardNumber: rawNewCardSnapshot.numero,
              cardholderName: rawNewCardSnapshot.nome,
              expiryMmYy: rawNewCardSnapshot.validade,
              securityCode: rawNewCardSnapshot.cvv,
              cpf: rawNewCardSnapshot.cpf,
              cardMode: orderPaymentModal.cardMode,
            });
            const savedRes = await apiFetch<{
              mode: MercadoPagoMode;
              card: SavedMercadoPagoCard;
              cards: SavedMercadoPagoCard[];
            }>('/api/mercadopago/customer/cards', {
              method: 'POST',
              body: JSON.stringify({
                cardToken: saveTokenized.cardToken,
                paymentMethodId: saveTokenized.paymentMethodId,
                issuerId: saveTokenized.issuerId,
                holderName: rawNewCardSnapshot.nome,
                cpf: rawNewCardSnapshot.cpf,
                phone: String(activeCliente.telefone || '').trim(),
                apelido: '',
              }),
            });
            if (Array.isArray(savedRes.cards)) {
              setSavedCards(savedRes.cards);
              if (savedRes.card?.id) {
                setSelectedCardId(savedRes.card.id);
                setOrderSelectedSavedCardId(savedRes.card.id);
              }
            }
          } catch {
            // Não impede a aprovação do pedido se o salvamento opcional falhar
          }
        }

        setOrderPaymentModal((prev) =>
          prev
            ? {
                ...prev,
                payment: res.payment,
                loading: false,
                approved: true,
                error: null,
              }
            : prev
        );
        await onRefresh();
        onNotify?.(
          'ok',
          'Pagamento Aprovado! Seu pedido foi enviado para a loja.'
        );
        return;
      }

      if (
        res.payment.status === 'RECUSADO' ||
        res.payment.status === 'CANCELADO'
      ) {
        const msg =
          res.payment.rejectionMessage ||
          'Pagamento recusado pelo emissor do cartão. Tente outro cartão ou pague com PIX.';
        setOrderPaymentModal((prev) =>
          prev
            ? {
                ...prev,
                payment: res.payment,
                loading: false,
                error: msg,
              }
            : prev
        );
        onNotify?.('err', msg);
        return;
      }

      // Em análise (in_process) — polling automático assume
      setOrderPaymentModal((prev) =>
        prev
          ? {
              ...prev,
              payment: res.payment,
              loading: false,
              error: null,
            }
          : prev
      );
    } catch (err: unknown) {
      const msg = toFriendlyClientError(
        err,
        'Não foi possível concluir o pagamento com cartão. Confira os dados ou tente novamente em instantes.',
        'ClienteApp:orderCardPayment'
      );
      setOrderCardForm((prev) => ({ ...prev, cvv: '' }));
      setOrderSavedCardCvv('');
      setOrderPaymentModal((prev) =>
        prev ? { ...prev, loading: false, error: msg } : prev
      );
      onNotify?.('err', msg);
    }
  };

  const handleSelectLoja = (loja: Loja) => {
    if (currentLoja && currentLoja.id !== loja.id) {
      setCartEntries([]);
      setAppliedCupom('');
      setCupomInput('');
    }
    setSelectedLoja(loja);
    setTipoEntrega('ENTREGA');
    setWaitingDriverNotice(false);
    setViewMode('cardapio');
    setStoreMenuOpen(true);
    window.setTimeout(() => {
      menuSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  const handleOpenAddMenuItem = (item: MenuItem) => {
    if (isGuestMode) {
      setSelectedProductModal(null);
      setPromoPageCategory(null);
      onRequireLogin?.();
      return;
    }
    if (
      item.modoMontagem === 'CLIENTE_MONTA' &&
      Array.isArray(item.opcoesMontagem) &&
      item.opcoesMontagem.length > 0
    ) {
      setCustomizingItem(item);
      setSelectedOptionIds([]);
      setCustomObs('');
      return;
    }
    setCartEntries((prev) => {
      const existing = prev.find((c) => c.cartKey === item.id);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === item.id ? { ...c, qtd: c.qtd + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartKey: item.id,
          item,
          qtd: 1,
          precoUnitario: Number(item.preco) || 0,
          pesoUnitarioKg: Number(item.pesoKg ?? 0) || 0,
        },
      ];
    });
  };

  const handleConfirmCustomize = () => {
    if (isGuestMode) {
      setCustomizingItem(null);
      onRequireLogin?.();
      return;
    }
    if (!customizingItem) return;
    const opts = (customizingItem.opcoesMontagem ?? []).filter((o) =>
      selectedOptionIds.includes(o.id)
    );
    const extraPrice = opts.reduce((s, o) => s + (Number(o.precoAdicional) || 0), 0);
    const extraWeight = opts.reduce((s, o) => s + (Number(o.pesoKg) || 0), 0);
    const parts = [
      ...opts.map((o) => o.nome),
      ...(customObs.trim() ? [`Obs: ${customObs.trim()}`] : []),
    ];
    const escolha = parts.length > 0 ? parts.join(' + ') : 'Montado padrão';
    const key = `${customizingItem.id}::${[...selectedOptionIds].sort().join(',')}::${customObs.trim()}`;

    setCartEntries((prev) => {
      const existing = prev.find((c) => c.cartKey === key);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === key ? { ...c, qtd: c.qtd + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartKey: key,
          item: customizingItem,
          qtd: 1,
          montagemEscolha: escolha,
          opcoesIds: selectedOptionIds,
          precoUnitario: (Number(customizingItem.preco) || 0) + extraPrice,
          pesoUnitarioKg: (Number(customizingItem.pesoKg ?? 0) || 0) + extraWeight,
        },
      ];
    });
    setCustomizingItem(null);
    setSelectedOptionIds([]);
    setCustomObs('');
  };

  const handleChangeEntryQtd = (cartKeyToUpdate: string, delta: number) => {
    if (isGuestMode) {
      onRequireLogin?.();
      return;
    }
    setCartEntries((prev) =>
      prev
        .map((c) =>
          c.cartKey === cartKeyToUpdate
            ? { ...c, qtd: Math.max(0, c.qtd + delta) }
            : c
        )
        .filter((c) => c.qtd > 0)
    );
  };

  const handleChangeBaseItemQtd = (itemId: string, delta: number) => {
    if (isGuestMode) {
      onRequireLogin?.();
      return;
    }
    if (delta > 0) {
      const menuItem = currentLoja?.cardapio.find((m) => m.id === itemId);
      if (menuItem) handleOpenAddMenuItem(menuItem);
      return;
    }
    setCartEntries((prev) => {
      const idx = prev.findIndex((c) => c.item.id === itemId);
      if (idx === -1) return prev;
      return prev
        .map((c, i) => (i === idx ? { ...c, qtd: Math.max(0, c.qtd - 1) } : c))
        .filter((c) => c.qtd > 0);
    });
  };


  const handleProfilePhotoFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setProfilePhotoError(null);
    setProfilePhotoMenuOpen(false);

    const previousPhoto = profilePhotoPreview;
    setProfilePhotoBusy(true);
    try {
      const compressedDataUrl = await compressProfilePhotoToDataUrl(file);
      setProfilePhotoPreview(compressedDataUrl);
      if (myCliente) {
        await apiFetch<Cliente>(`/api/clientes/${myCliente.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ fotoUrl: compressedDataUrl }),
        });
        await onRefresh();
        onNotify?.('ok', 'Foto de perfil atualizada!');
      }
    } catch (err: unknown) {
      setProfilePhotoPreview(previousPhoto);
      setProfilePhotoError(
        err instanceof Error
          ? err.message
          : 'Não foi possível salvar a foto de perfil.'
      );
    } finally {
      setProfilePhotoBusy(false);
    }
  };

  const handleRemoveProfilePhoto = async () => {
    setProfilePhotoError(null);
    setProfilePhotoMenuOpen(false);
    const previousPhoto = profilePhotoPreview;
    setProfilePhotoPreview('');
    if (!myCliente) return;

    setProfilePhotoBusy(true);
    try {
      await apiFetch<Cliente>(`/api/clientes/${myCliente.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ fotoUrl: '' }),
      });
      await onRefresh();
      onNotify?.('ok', 'Foto de perfil removida.');
    } catch (err: unknown) {
      setProfilePhotoPreview(previousPhoto);
      setProfilePhotoError(
        err instanceof Error
          ? err.message
          : 'Não foi possível remover a foto agora.'
      );
    } finally {
      setProfilePhotoBusy(false);
    }
  };

  const openEmailChangeModal = () => {
    if (isProtectedAdminEmail) {
      setProfileError(ADMIN_EMAIL_LOCKED_MSG);
      return;
    }
    setEmailChangeStep('credentials');
    setEmailChangeNewEmail('');
    setEmailChangePassword('');
    setEmailChangeCode('');
    setEmailChangeChallengeToken('');
    setEmailChangeCooldown(0);
    setEmailChangeError(null);
    setEmailChangeModalOpen(true);
  };

  const handleRequestEmailChangeCode = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isProtectedAdminEmail) {
      setEmailChangeError(ADMIN_EMAIL_LOCKED_MSG);
      return;
    }
    setEmailChangeError(null);
    const currentEmailClean = (myCliente?.email || userEmail || profileForm.email)
      .trim()
      .toLowerCase();
    const newEmailClean = emailChangeNewEmail.trim().toLowerCase();

    if (!newEmailClean || !isValidEmail(newEmailClean)) {
      setEmailChangeError('Digite um novo e-mail válido.');
      return;
    }
    if (newEmailClean === currentEmailClean) {
      setEmailChangeError('Esse já é o e-mail da sua conta');
      return;
    }
    if (!emailChangePassword) {
      setEmailChangeError('Digite sua senha atual para continuar.');
      return;
    }

    setEmailChangeBusy(true);
    try {
      const res = await requestClienteEmailChangeOtp({
        currentEmail: currentEmailClean,
        newEmail: newEmailClean,
        currentPassword: emailChangePassword,
      });
      if (!res.ok) {
        if (res.retryAfterSeconds && res.retryAfterSeconds > 0) {
          setEmailChangeCooldown(res.retryAfterSeconds);
        }
        setEmailChangeError(
          res.error || 'Não foi possível enviar agora, tente novamente'
        );
        return;
      }
      setEmailChangeChallengeToken(res.challengeToken || '');
      setEmailChangeCooldown(res.resendCooldownSeconds ?? 60);
      setEmailChangeStep('code');
      setEmailChangeCode('');
      setEmailChangeError(null);
      window.setTimeout(() => {
        emailChangeCodeInputRef.current?.focus();
      }, 50);
    } finally {
      setEmailChangeBusy(false);
    }
  };

  const handleConfirmEmailChangeCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isProtectedAdminEmail) {
      setEmailChangeError(ADMIN_EMAIL_LOCKED_MSG);
      return;
    }
    setEmailChangeError(null);
    const cleanCode = emailChangeCode.replace(/\D/g, '').slice(0, 4);
    if (cleanCode.length !== 4) {
      setEmailChangeError('Digite o código de 4 dígitos enviado para o novo e-mail.');
      return;
    }

    const currentEmailClean = (myCliente?.email || userEmail || profileForm.email)
      .trim()
      .toLowerCase();
    const newEmailClean = emailChangeNewEmail.trim().toLowerCase();

    setEmailChangeBusy(true);
    try {
      const res = await confirmClienteEmailChange({
        clienteId: myCliente?.id ?? null,
        currentEmail: currentEmailClean,
        newEmail: newEmailClean,
        currentPassword: emailChangePassword,
        code: cleanCode,
        challengeToken: emailChangeChallengeToken || undefined,
        nome: myCliente?.nome || userName || undefined,
      });
      if (!res.ok) {
        setEmailChangeError(
          res.error || 'Código incorreto ou vencido. Verifique e tente novamente.'
        );
        return;
      }

      const confirmedEmail = res.newEmail || newEmailClean;
      setProfileForm((f) => ({ ...f, email: confirmedEmail }));
      setEmailChangeModalOpen(false);
      setEmailChangePassword('');
      setEmailChangeCode('');
      setProfileSuccessMsg('E-mail atualizado com sucesso');
      onNotify?.('ok', 'E-mail atualizado com sucesso');
      await onRefresh();
    } finally {
      setEmailChangeBusy(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSuccessMsg(null);

    if (myCliente) {
      if (!profileForm.telefone.trim() || !profileForm.enderecoPadrao.trim()) {
        setProfileError('Preencha telefone e endereço.');
        return;
      }
      const updated = await onUpdateCliente(myCliente.id, {
        telefone: profileForm.telefone.trim(),
        enderecoPadrao: profileForm.enderecoPadrao.trim(),
        estradaDeChao: Boolean(myCliente.estradaDeChao),
        cidadeCapital: false,
      });
      if (updated) {
        setCustomEndereco(updated.enderecoPadrao);
        setProfileError(null);
        setActiveMenuScreen('none');
      }
      return;
    }

    if (
      !profileForm.nome.trim() ||
      !profileForm.telefone.trim() ||
      !profileForm.enderecoPadrao.trim()
    ) {
      setProfileError('Preencha nome, e-mail, telefone e endereço.');
      return;
    }

    const emailClean = profileForm.email.trim().toLowerCase();
    if (!isValidEmail(emailClean)) {
      setProfileError('E-mail obrigatório e válido.');
      return;
    }

    const cpfDigits = stripDocumentDigits(profileForm.cpf);
    if (!cpfDigits || !isValidCpf(cpfDigits)) {
      setProfileError(
        'CPF obrigatório para pedir. Informe um CPF válido no formato 000.000.000-00.'
      );
      return;
    }

    const duplicate = data.clientes.some(
      (c) => stripDocumentDigits(c.cpf) === cpfDigits
    );
    if (duplicate) {
      setProfileError('Este CPF já está cadastrado');
      return;
    }

    const formattedCpf = maskCpf(cpfDigits);
    const created = await onCreateCliente({
      nome: profileForm.nome.trim(),
      telefone: profileForm.telefone.trim(),
      cpf: formattedCpf,
      email: emailClean,
      ...(profilePhotoPreview ? { fotoUrl: profilePhotoPreview } : {}),
      enderecoPadrao: profileForm.enderecoPadrao.trim(),
      lat: profilePinCoords.lat,
      lng: profilePinCoords.lng,
      estradaDeChao: profileForm.estradaDeChao,
      cidadeCapital: false,
    });
    if (created && created.id) {
      setSelectedClienteId(created.id);
      setCustomEndereco(created.enderecoPadrao);
      setEstradaDeChaoDraft(Boolean(created.estradaDeChao));
      setCidadeCapitalDraft(false);
      setQuoteCheckTick((t) => t + 1);
      setProfileError(null);
      setActiveMenuScreen('none');
    }
  };

  const submitOrder = async (orderStatus?: 'AGUARDANDO_CONFIRMACAO' | 'NOVO') => {
    if (submittingOrder || submittingOrderRef.current) return;
    if (clientMaintenance.inMaintenance) {
      setCheckoutCpfError(clientMaintenance.message);
      onNotify?.('err', clientMaintenance.message);
      return;
    }
    if (!currentLoja || cartEntries.length === 0) {
      onNotify?.('err', 'Adicione pelo menos um item à sacola antes de finalizar.');
      return;
    }
    const storeMaintCheck = resolveMaintenanceForLocation(maintenanceConfig, {
      city: currentLoja.cidade,
      state: currentLoja.estado,
      addressText: currentLoja.endereco,
    });
    if (storeMaintCheck.inMaintenance) {
      setCheckoutCpfError(storeMaintCheck.message);
      onNotify?.('err', storeMaintCheck.message);
      return;
    }
    if (!currentLoja.ativa) {
      const msg = 'Esta loja está fechada no momento.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (bloqueadoClimaEstradaChao) {
      const msg = serverQuote?.mensagemClima || HEAVY_RAIN_DIRT_ROAD_MSG;
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (pesoExcedido) {
      setCheckoutCpfError(pesoMensagem);
      onNotify?.('err', pesoMensagem);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && isCurrentFreteCalculating) {
      const msg = 'Aguarde terminar o cálculo do frete pela rota real antes de finalizar.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && currentLojaRouteError) {
      setCheckoutCpfError(currentLojaRouteError);
      onNotify?.('err', currentLojaRouteError);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && foraAreaEntrega) {
      const msg = `Fora da área de entrega (acima de ${currentLojaMaxRadiusKm} km).`;
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && noDriversAvailable) {
      const msg =
        'Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (usarCreditos && !formasPagamentoAceitas.saldo) {
      const msg = 'Pagamento com Saldo BTM está temporariamente desativado.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (valorRestantePagar > 0) {
      if (formaPagamento === 'PIX' && !formasPagamentoAceitas.pix) {
        const msg = 'Pagamento via Pix está temporariamente desativado.';
        setCheckoutCpfError(msg);
        onNotify?.('err', msg);
        return;
      }
      if (formaPagamento === 'CARTAO' && !formasPagamentoAceitas.cartao) {
        const msg = 'Pagamento via Cartão está temporariamente desativado.';
        setCheckoutCpfError(msg);
        onNotify?.('err', msg);
        return;
      }
    }
    if (formaPagamento === 'DINHEIRO' && tipoEntrega !== 'RETIRADA' && valorRestantePagar > 0) {
      const msg = 'Pagamento em dinheiro disponível somente para retirada na loja.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (!activeCliente || !isValidCpf(activeCliente.cpf)) {
      const msg = 'CPF obrigatório para pedir. Cadastre seu CPF em "Meu Cadastro".';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }


    const nome = activeCliente.nome || 'Cliente BTMFood';
    const selectedSavedForOrder =
      tipoEntrega === 'ENTREGA'
        ? savedAddresses.find((a) => a.id === selectedAddressId) ?? null
        : null;
    if (tipoEntrega === 'ENTREGA' && !selectedSavedForOrder) {
      const msg =
        'Selecione um endereço salvo (ou cadastre um em Meus Endereços) antes de finalizar o pedido.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    const endereco =
      tipoEntrega === 'RETIRADA'
        ? 'Retirar no local'
        : selectedSavedForOrder!.endereco.trim();
    if (!endereco) {
      const msg = 'Informe seu endereço de entrega antes de finalizar o pedido.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }

    const orderDestLat =
      tipoEntrega === 'ENTREGA' &&
      selectedSavedForOrder &&
      isValidNonZeroCoords(selectedSavedForOrder.lat, selectedSavedForOrder.lng)
        ? selectedSavedForOrder.lat
        : destinoCoords.lat;
    const orderDestLng =
      tipoEntrega === 'ENTREGA' &&
      selectedSavedForOrder &&
      isValidNonZeroCoords(selectedSavedForOrder.lat, selectedSavedForOrder.lng)
        ? selectedSavedForOrder.lng
        : destinoCoords.lng;

    const lojaNomeAtual = currentLoja.nome;
    const totalAtual = totalExibidoCheckout;
    const pagoIntegralComSaldo = usarCreditos && valorRestantePagar <= 0;
    const precisaPagarNoMercadoPago =
      !pagoIntegralComSaldo &&
      (formaPagamento === 'PIX' || formaPagamento === 'CARTAO') &&
      valorRestantePagar > 0;
    const cardModeSelecionado = cardMode;
    const parcelasSelecionadas =
      formaPagamento === 'CARTAO' && cardMode === 'CREDITO'
        ? Math.max(1, Math.min(maxCardInstallments, parcelasCartao))
        : 1;

    const resolvedCustomerCity =
      extractCityFromAddressText(endereco, visibleLojas) ||
      activeCliente.cidade?.trim() ||
      '';
    const currentStoreCity = (currentLoja.cidade || '').trim();
    if (
      currentStoreCity &&
      resolvedCustomerCity &&
      !areSameCity(currentStoreCity, resolvedCustomerCity)
    ) {
      onNotify?.(
        'err',
        `Esta loja atende exclusivamente a cidade de ${currentStoreCity}. Pedidos de ${resolvedCustomerCity} não podem ser enviados para outra cidade.`
      );
      return;
    }

    submittingOrderRef.current = true;
    setSubmittingOrder(true);
    setCheckoutCpfError(null);
    if (!orderRequestIdRef.current) {
      orderRequestIdRef.current = `req_${activeCliente.id}_${currentLoja.id}_${Date.now()}_${Math.floor(Math.random() * 9000 + 1000)}`;
    }
    const currentClientRequestId = orderRequestIdRef.current;
    try {
      const createdPedido = await onCreatePedido({
        lojaId: currentLoja.id,
        clienteId: activeCliente.id,
        clienteNome: nome,
        enderecoEntrega: endereco,
        destinoLat: orderDestLat,
        destinoLng: orderDestLng,
        itens: cartEntries.map((c) => ({
          id: c.item.id,
          nome: c.item.nome,
          qtd: c.qtd,
          preco: c.precoUnitario,
          montagemEscolha: c.montagemEscolha,
          opcoesIds: c.opcoesIds,
        })),
        formaPagamento,
        parcelasCartao: parcelasSelecionadas,
        tipoEntrega,
        cupomCodigo: appliedCupom,
        status: pagoIntegralComSaldo
          ? 'NOVO'
          : precisaPagarNoMercadoPago
          ? 'AGUARDANDO_CONFIRMACAO'
          : orderStatus,
        usarCreditos: usarCreditos && clienteSaldoCreditos > 0,
        pixChaveUsada: '',
        cidadeCliente: resolvedCustomerCity,
        clientRequestId: currentClientRequestId,
      });

      if (createdPedido) {
        orderRequestIdRef.current = null;
        if (
          createdPedido.saldoDepoisPedido !== undefined &&
          createdPedido.saldoDepoisPedido !== null &&
          String(createdPedido.saldoDepoisPedido).trim() !== ''
        ) {
          setLiveSaldoCreditos(
            fromCents(Math.max(0, toCents(createdPedido.saldoDepoisPedido)))
          );
        }
        const valorPagarPedido = Math.max(
          0,
          Math.round(
            (Number(createdPedido.valorTotal || 0) -
              Number(createdPedido.creditoUsado || 0)) *
              100
          ) / 100
        );
        setCartEntries([]);
        setUsarCreditos(false);
        setAppliedCupom('');
        setCupomInput('');
        setParcelasCartao(1);
        setWaitingDriverNotice(false);
        setBagModalOpen(false);
        setCheckoutCpfError(null);
        setViewMode('pedidos');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        void refreshLiveClienteSaldo();
        void onRefresh();

        if (precisaPagarNoMercadoPago && valorPagarPedido > 0) {
          const tabInicial: 'PIX' | 'CARTAO' =
            formaPagamento === 'CARTAO' ? 'CARTAO' : 'PIX';
          setOrderCardForm({
            numero: '',
            nome: activeCliente.nome?.toUpperCase() || '',
            validade: '',
            cvv: '',
            cpf: activeCliente.cpf ? maskCpf(activeCliente.cpf) : '',
          });
          setOrderUseNewCard(false);
          setOrderSavedCardCvv('');
          setSaveCardForFuture(true);
          setOrderSelectedSavedCardId(selectedCardId || savedCards[0]?.id || null);
          setOrderPaymentModal({
            pedidoId: createdPedido.id,
            lojaNome: lojaNomeAtual,
            valor: valorPagarPedido,
            tab: tabInicial,
            cardMode: cardModeSelecionado,
            parcelas: parcelasSelecionadas,
            payment: null,
            loading: tabInicial === 'PIX',
            approved: false,
            error: null,
          });
          if (tabInicial === 'PIX') {
            void generateOrderPix(createdPedido.id);
          }
        } else {
          setOrderConfirmedBanner({
            lojaNome: lojaNomeAtual,
            total: Number(createdPedido.valorTotal || totalAtual),
            pagoComSaldo: pagoIntegralComSaldo,
          });
        }
      }
    } finally {
      submittingOrderRef.current = false;
      setSubmittingOrder(false);
    }
  };

  const handleCheckout = async () => {
    if (isGuestMode) {
      onRequireLogin?.();
      return;
    }
    if (submittingOrderRef.current || submittingOrder) return;
    if (!currentLoja || cartEntries.length === 0) {
      onNotify?.('err', 'Adicione pelo menos um item à sacola antes de finalizar.');
      return;
    }
    if (!currentLoja.ativa) {
      const msg = 'Esta loja está fechada no momento.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (bloqueadoClimaEstradaChao) {
      const msg = serverQuote?.mensagemClima || HEAVY_RAIN_DIRT_ROAD_MSG;
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (pesoExcedido) {
      setCheckoutCpfError(pesoMensagem);
      onNotify?.('err', pesoMensagem);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && isCurrentFreteCalculating) {
      const msg = 'Calculando frete pela rota real... Aguarde um instante.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && currentLojaRouteError) {
      const msg =
        'Não foi possível calcular a rota até esta loja. Verifique seu endereço ou escolha Retirar no local.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && foraAreaEntrega) {
      const msg = `Fora da área de entrega (acima de ${currentLojaMaxRadiusKm} km).`;
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (tipoEntrega === 'ENTREGA' && noDriversAvailable) {
      const msg =
        'Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    if (!activeCliente || !isValidCpf(activeCliente.cpf)) {
      const msg = 'CPF obrigatório para pedir. Cadastre seu CPF em "Meu Cadastro".';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }


    const selectedSavedForCheck =
      tipoEntrega === 'ENTREGA'
        ? savedAddresses.find((a) => a.id === selectedAddressId) ?? null
        : null;
    if (tipoEntrega === 'ENTREGA' && !selectedSavedForCheck) {
      const msg =
        'Selecione um endereço salvo (ou cadastre um em Meus Endereços) antes de finalizar o pedido.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }
    const endereco =
      tipoEntrega === 'RETIRADA'
        ? 'Retirar no local'
        : selectedSavedForCheck!.endereco.trim();
    if (!endereco) {
      const msg = 'Informe seu endereço de entrega antes de finalizar o pedido.';
      setCheckoutCpfError(msg);
      onNotify?.('err', msg);
      return;
    }

    const pendingOrderStatus: 'AGUARDANDO_CONFIRMACAO' | 'NOVO' =
      usarCreditos && valorRestantePagar <= 0
        ? 'NOVO'
        : formaPagamento === 'DINHEIRO'
        ? 'NOVO'
        : 'AGUARDANDO_CONFIRMACAO';

    if (tipoEntrega === 'ENTREGA') {
      let currentLocationCity: string | null =
        gpsStatus === 'granted' && gpsDetectedCity?.trim()
          ? gpsDetectedCity.trim()
          : null;

      if (
        !currentLocationCity &&
        gpsStatus === 'granted' &&
        isValidNonZeroCoords(clientGpsCoords.lat, clientGpsCoords.lng)
      ) {
        currentLocationCity = await detectCityFromCoords(clientGpsCoords);
        if (currentLocationCity) applyDetectedGpsCity(currentLocationCity);
      } else if (
        !currentLocationCity &&
        gpsStatus === 'requesting' &&
        typeof navigator !== 'undefined' &&
        navigator.geolocation
      ) {
        const quickCoords = await new Promise<{ lat: number; lng: number } | null>(
          (resolve) => {
            navigator.geolocation.getCurrentPosition(
              (pos) =>
                resolve({
                  lat: pos.coords.latitude,
                  lng: pos.coords.longitude,
                }),
              () => resolve(null),
              { enableHighAccuracy: false, timeout: 2500, maximumAge: 60000 }
            );
          }
        );
        if (quickCoords) {
          setClientGpsCoords(quickCoords);
          setGpsStatus('granted');
          currentLocationCity = await detectCityFromCoords(quickCoords);
          if (currentLocationCity) applyDetectedGpsCity(currentLocationCity);
        }
      }

      if (currentLocationCity) {
        let deliveryCity: string | null =
          extractCityFromAddressText(endereco, visibleLojas) || null;
        if (!deliveryCity) {
          const addrCoords =
            selectedSavedForCheck &&
            isValidNonZeroCoords(selectedSavedForCheck.lat, selectedSavedForCheck.lng)
              ? { lat: selectedSavedForCheck.lat, lng: selectedSavedForCheck.lng }
              : null;
          if (addrCoords) {
            deliveryCity = await detectCityFromCoords(addrCoords);
          }
        }
        if (!deliveryCity && activeCliente.cidade?.trim()) {
          deliveryCity = activeCliente.cidade.trim();
        }

        if (deliveryCity && !areSameCity(currentLocationCity, deliveryCity)) {
          setOutsideAddressConfirmModal({
            currentCity: currentLocationCity,
            deliveryCity,
            orderStatus: pendingOrderStatus,
          });
          return;
        }
      }
    }

    await submitOrder(pendingOrderStatus);
  };

  const handleSaveWeatherFlags = async (next: {
    estradaDeChao?: boolean;
    cidadeCapital?: boolean;
  }) => {
    const newEstrada = next.estradaDeChao ?? estradaDeChaoDraft;
    const newCapital = next.cidadeCapital ?? cidadeCapitalDraft;
    setEstradaDeChaoDraft(newEstrada);
    setCidadeCapitalDraft(newCapital);
    if (activeCliente) {
      try {
        await apiFetch(`/api/clientes/${activeCliente.id}/flags`, {
          method: 'PATCH',
          body: JSON.stringify({
            estradaDeChao: newEstrada,
            cidadeCapital: newCapital,
          }),
        });
        await onRefresh();
        setQuoteCheckTick((t) => t + 1);
      } catch (err: unknown) {
        onNotify?.(
          'err',
          err instanceof Error ? err.message : 'Erro ao atualizar região.'
        );
      }
    }
  };

  const resetAddBalanceModal = useCallback(() => {
    setTopUpMethod('PIX');
    setTopUpStep('SELECT');
    setPendingTopUpPix(null);
    setTopUpError(null);
    setTopUpSuccessMsg(null);
    setTopUpCopiedPixKey(false);
    setTopUpCopiedPixCode(false);
    setTopUpCardForm({ numero: '', nome: '', validade: '', cvv: '' });
    setGiftCodeError(null);
    setGiftCodeSuccess(null);
  }, []);

  const parsedTopUpAmount = useMemo(() => {
    const v = Number(String(addBalanceValue || '').replace(',', '.'));
    return Number.isFinite(v) && v > 0 ? Math.round(v * 100) / 100 : 0;
  }, [addBalanceValue]);

  const handleStartPaidTopUp = async () => {
    if (!activeCliente) {
      setTopUpError('Cadastre ou selecione seu perfil de cliente antes de adicionar saldo.');
      return;
    }
    if (!Number.isFinite(parsedTopUpAmount) || parsedTopUpAmount < 1 || parsedTopUpAmount > 5000) {
      setTopUpError('Informe um valor válido entre R$ 1,00 e R$ 5.000,00.');
      return;
    }
    setTopUpError(null);
    setTopUpSuccessMsg(null);

    if (topUpMethod === 'CREDITO' || topUpMethod === 'DEBITO') {
      const defaultSaved = selectedCardId || savedCards[0]?.id || null;
      setTopUpUseSavedCardId(defaultSaved);
      setTopUpCardForm({ numero: '', nome: '', validade: '', cvv: '' });
      setTopUpStep('CARD');
      return;
    }

    setAddBalanceBusy(true);
    try {
      const res = await apiFetch<{ payment: WalletTopUpPayment; novoSaldo?: string }>(
        '/api/carteira/recargas',
        {
          method: 'POST',
          body: JSON.stringify({
            clienteId: activeCliente.id,
            valor: parsedTopUpAmount,
            metodo: 'PIX',
          }),
        }
      );
      if (res.payment.status === 'APROVADO') {
        await refreshLiveClienteSaldo();
        await onRefresh();
        onNotify?.(
          'ok',
          `Pagamento PIX aprovado! +${formatBRL(res.payment.valor)} adicionados ao seu Saldo BTM.`
        );
        resetAddBalanceModal();
        setAddBalanceOpen(false);
        return;
      }
      setPendingTopUpPix(res.payment);
      setTopUpStep('PIX');
    } catch (err: unknown) {
      setTopUpError(
        err instanceof Error ? err.message : 'Erro ao gerar código PIX.'
      );
    } finally {
      setAddBalanceBusy(false);
    }
  };

  const checkTopUpPixStatus = useCallback(
    async (manual = false) => {
      if (!activeCliente || !pendingTopUpPix || pendingTopUpPix.status !== 'PENDENTE') return;
      if (manual) {
        setAddBalanceBusy(true);
        setTopUpError(null);
      }
      try {
        const res = await apiFetch<{
          payment: WalletTopUpPayment;
          novoSaldo?: string;
          creditedNow: boolean;
        }>(
          `/api/carteira/recargas/${encodeURIComponent(
            pendingTopUpPix.id
          )}/status?clienteId=${activeCliente.id}`
        );
        if (res.payment.status === 'APROVADO') {
          await refreshLiveClienteSaldo();
          await onRefresh();
          onNotify?.(
            'ok',
            `Pagamento PIX aprovado! +${formatBRL(
              res.payment.valor
            )} adicionados automaticamente ao seu Saldo BTM.`
          );
          resetAddBalanceModal();
          setAddBalanceOpen(false);
          return;
        }
        if (res.payment.status === 'RECUSADO' || res.payment.status === 'CANCELADO') {
          setPendingTopUpPix(res.payment);
          setTopUpError('Este pagamento PIX foi cancelado ou recusado.');
          return;
        }
        if (manual) {
          setTopUpError('Pagamento ainda pendente. Assim que pagar, o saldo entra sozinho.');
        }
      } catch (err: unknown) {
        if (manual) {
          setTopUpError(
            err instanceof Error ? err.message : 'Não foi possível verificar o pagamento PIX.'
          );
        }
      } finally {
        if (manual) {
          setAddBalanceBusy(false);
        }
      }
    },
    [activeCliente, apiFetch, onNotify, onRefresh, pendingTopUpPix, refreshLiveClienteSaldo, resetAddBalanceModal]
  );

  // Polling automático a cada 4 segundos enquanto o QR Code do Mercado Pago estiver aberto
  useEffect(() => {
    if (
      !addBalanceOpen ||
      topUpStep !== 'PIX' ||
      !pendingTopUpPix ||
      pendingTopUpPix.status !== 'PENDENTE'
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      void checkTopUpPixStatus(false);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [addBalanceOpen, topUpStep, pendingTopUpPix, checkTopUpPixStatus]);

  const handlePayTopUpCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCliente) return;
    setTopUpError(null);
    setAddBalanceBusy(true);

    try {
      const cfg = (await loadMpPublicConfig()) ?? mpPublicConfig;
      if (!cfg?.publicKey) {
        throw new Error(
          'Pagamento com cartão temporariamente indisponível. Tente novamente ou pague com PIX.'
        );
      }

      const cpfDigits = stripDocumentDigits(activeCliente.cpf || '');
      if (cpfDigits.length !== 11) {
        throw new Error(
          'CPF válido obrigatório em "Meu Cadastro" para pagar com cartão.'
        );
      }

      const tokenized = await tokenizeCardWithMercadoPago({
        publicKey: cfg.publicKey,
        cardNumber: topUpCardForm.numero,
        cardholderName: topUpCardForm.nome,
        expiryMmYy: topUpCardForm.validade,
        securityCode: topUpCardForm.cvv,
        cpf: cpfDigits,
        cardMode: topUpMethod === 'DEBITO' ? 'DEBITO' : 'CREDITO',
      });

      const res = await apiFetch<{ payment: WalletTopUpPayment; novoSaldo?: string }>(
        '/api/carteira/recargas',
        {
          method: 'POST',
          body: JSON.stringify({
            clienteId: activeCliente.id,
            valor: parsedTopUpAmount,
            metodo: topUpMethod,
            cardToken: tokenized.cardToken,
            paymentMethodId: tokenized.paymentMethodId,
            issuerId: tokenized.issuerId,
            installments: 1,
            payerCpf: cpfDigits,
            deviceSessionId:
              tokenized.deviceSessionId || getMercadoPagoDeviceSessionId() || undefined,
          }),
        }
      );

      setTopUpCardForm((prev) => ({ ...prev, cvv: '' }));

      if (res.payment.status === 'APROVADO') {
        await refreshLiveClienteSaldo();
        await onRefresh();
        onNotify?.(
          'ok',
          `Pagamento Aprovado! +${formatBRL(parsedTopUpAmount)} adicionados ao seu Saldo BTM.`
        );
        resetAddBalanceModal();
        setAddBalanceOpen(false);
        return;
      }

      if (res.payment.status === 'PENDENTE') {
        onNotify?.(
          'ok',
          'Pagamento em processamento. Assim que for aprovado, seu saldo será creditado automaticamente.'
        );
        resetAddBalanceModal();
        setAddBalanceOpen(false);
        return;
      }

      setTopUpError(
        'Pagamento recusado. Confira os dados do cartão e tente novamente.'
      );
    } catch (err: unknown) {
      setTopUpCardForm((prev) => ({ ...prev, cvv: '' }));
      setTopUpError(
        err instanceof Error
          ? err.message
          : 'Pagamento recusado no cartão. Tente novamente.'
      );
    } finally {
      setAddBalanceBusy(false);
    }
  };

  const handleRedeemGiftCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCliente) {
      setGiftCodeError('Cadastre ou selecione seu perfil de cliente antes de resgatar um código.');
      return;
    }
    const cleanCode = giftCodeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleanCode.length !== 9) {
      setGiftCodeError('Código inválido');
      setGiftCodeSuccess(null);
      return;
    }
    setGiftCodeBusy(true);
    setGiftCodeError(null);
    setGiftCodeSuccess(null);
    try {
      const res = await apiFetch<{ codigo: string; valor: number; novoSaldo: string }>(
        '/api/cartoes-presente/resgatar',
        {
          method: 'POST',
          body: JSON.stringify({
            codigo: cleanCode,
            clienteId: activeCliente.id,
          }),
        }
      );
      if (res.novoSaldo !== undefined) {
        setLiveSaldoCreditos(fromCents(Math.max(0, toCents(res.novoSaldo))));
      }
      await refreshLiveClienteSaldo();
      await onRefresh();
      const msg = `Cartão presente ${res.codigo} resgatado! +${formatBRL(res.valor)} adicionados ao seu Saldo BTM.`;
      setGiftCodeInput('');
      setGiftCodeSuccess(msg);
      onNotify?.('ok', msg);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Código inválido';
      setGiftCodeError(msg);
    } finally {
      setGiftCodeBusy(false);
    }
  };

  const handleConfirmReceiveOrder = async () => {
    if (!ratingModalOrderId || ratingBusyRef.current) return;
    const modalOrder =
      data.pedidos.find((p) => p.id === ratingModalOrderId) ?? null;
    const isRetiradaModal = modalOrder?.tipoEntrega === 'RETIRADA';

    if (storeRatingStars < 1 || storeRatingStars > 5) {
      onNotify?.('err', 'Dê de 1 a 5 estrelas para a loja.');
      return;
    }
    if (!isRetiradaModal && (ratingStars < 1 || ratingStars > 5)) {
      onNotify?.('err', 'Dê de 1 a 5 estrelas para o entregador.');
      return;
    }

    const gorjetaCents = isRetiradaModal
      ? 0
      : Math.max(0, toCents(tipValue.replace(',', '.')));
    const gorjetaVal = fromCents(gorjetaCents);
    if (gorjetaCents > 0) {
      const saldoDispCents = Math.max(0, toCents(clienteSaldoCreditos));
      if (saldoDispCents < gorjetaCents) {
        onNotify?.(
          'err',
          `Saldo insuficiente na carteira (${formatBRL(
            clienteSaldoCreditos
          )}) para enviar gorjeta de ${formatBRL(gorjetaVal)}. Adicione saldo via Pix ou Cartão.`
        );
        return;
      }
    }

    ratingBusyRef.current = true;
    setRatingBusy(true);
    try {
      const updatedOrder = await apiFetch<Pedido>(
        `/api/pedidos/${ratingModalOrderId}/receber-avaliar-gorjeta`,
        {
          method: 'POST',
          body: JSON.stringify({
            clienteId: activeCliente?.id ?? null,
            avaliacaoLoja: storeRatingStars,
            avaliacaoEntregador: isRetiradaModal ? null : ratingStars,
            gorjetaValor: gorjetaVal,
            gorjetaForma: gorjetaCents > 0 ? 'SALDO' : '',
          }),
        }
      );
      if (
        updatedOrder?.saldoDepoisGorjeta !== undefined &&
        updatedOrder?.saldoDepoisGorjeta !== null &&
        String(updatedOrder.saldoDepoisGorjeta).trim() !== ''
      ) {
        setLiveSaldoCreditos(
          fromCents(Math.max(0, toCents(updatedOrder.saldoDepoisGorjeta)))
        );
      }
      await refreshLiveClienteSaldo();
      await onRefresh();
      const tipMsg =
        gorjetaCents > 0
          ? ` Gorjeta de ${formatBRL(gorjetaVal)} descontada do saldo e enviada ao entregador${
              updatedOrder?.saldoDepoisGorjeta
                ? ` (saldo restante: ${formatBRL(updatedOrder.saldoDepoisGorjeta)})`
                : ''
            }.`
          : '';
      onNotify?.(
        'ok',
        `Recebimento confirmado e avaliação enviada!${tipMsg}`
      );
      setRatingModalOrderId(null);
      setStoreRatingStars(5);
      setRatingStars(5);
      setTipValue('0');
    } catch (err: unknown) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Erro ao confirmar recebimento.'
      );
    } finally {
      ratingBusyRef.current = false;
      setRatingBusy(false);
    }
  };

  const clientOrders = useMemo(() => {
    if (!activeCliente) return [];
    return data.pedidos.filter((p) => p.clienteId === activeCliente.id);
  }, [data.pedidos, activeCliente]);

  const lojaById = useMemo(() => {
    const map: Record<number, Loja> = {};
    for (const l of data.lojas) map[l.id] = l;
    return map;
  }, [data.lojas]);

  const entregadorById = useMemo(() => {
    const map: Record<number, Entregador> = {};
    for (const e of data.entregadores) map[e.id] = e;
    return map;
  }, [data.entregadores]);

  const [deliveryClockNowMs, setDeliveryClockNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const refreshClock = () => setDeliveryClockNowMs(Date.now());
    const intervalId = window.setInterval(refreshClock, 60_000);
    window.addEventListener('focus', refreshClock);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', refreshClock);
    };
  }, []);

  // Após 3 horas da entrega sem o cliente apertar "Recebi minha entrega",
  // o próprio app conclui automaticamente como entregue e remove o aviso pendente.
  useEffect(() => {
    const expiredDelivered = clientOrders.filter(
      (p) =>
        p.status === 'ENTREGUE' &&
        !p.clienteConfirmouRecebimento &&
        isDeliveryAutoConfirmedByApp(p, deliveryClockNowMs)
    );
    if (expiredDelivered.length === 0) return;

    let cancelled = false;
    (async () => {
      let anyUpdated = false;
      for (const order of expiredDelivered) {
        if (autoConfirmInFlightRef.current.has(order.id)) continue;
        autoConfirmInFlightRef.current.add(order.id);
        try {
          await apiFetch(`/api/pedidos/${order.id}/auto-confirmar-entrega`, {
            method: 'POST',
          });
          anyUpdated = true;
        } catch {
          autoConfirmInFlightRef.current.delete(order.id);
        }
      }
      if (anyUpdated && !cancelled) {
        await onRefresh();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [clientOrders, deliveryClockNowMs, onRefresh]);

  const pendingDeliveryConfirmOrders = useMemo(
    () =>
      clientOrders.filter(
        (p) =>
          p.status === 'ENTREGUE' &&
          !p.clienteConfirmouRecebimento &&
          !isDeliveryAutoConfirmedByApp(p, deliveryClockNowMs)
      ),
    [clientOrders, deliveryClockNowMs]
  );

  const mySupportTickets = useMemo(() => {
    const myNameNorm = (activeCliente?.nome || userName || '').trim().toLowerCase();
    const myEmailNorm = userEmail.trim().toLowerCase();
    return [...(data.chamadosSuporte ?? [])]
      .filter((c) => {
        if (c.origem !== 'CLIENTE') return false;
        const rem = String(c.remetenteNome ?? '').trim().toLowerCase();
        if (myNameNorm && rem === myNameNorm) return true;
        if (myEmailNorm && rem.includes(myEmailNorm)) return true;
        return false;
      })
      .sort((a, b) => a.id - b.id);
  }, [data.chamadosSuporte, activeCliente?.nome, userName, userEmail]);

  const clientSupportContext = useMemo(() => {
    const lojaById = new Map<number, string>(
      data.lojas.map((l) => [l.id, l.nome])
    );
    return {
      origem: 'CLIENTE' as const,
      nome:
        (activeCliente?.nome || userName || 'Cliente BTMFood').trim() ||
        'Cliente BTMFood',
      saldoCarteira: activeCliente?.saldoCreditos,
      pedidosRecentes: clientOrders.slice(0, 5).map((p) => ({
        id: p.id,
        status: p.status,
        statusLabel: formatOrderStatusLabel(p.status, p),
        lojaNome: lojaById.get(p.lojaId),
        valorTotal: p.valorTotal,
        formaPagamento: p.formaPagamento,
        tipoEntrega: p.tipoEntrega,
        pixConfirmado: Boolean(p.pixConfirmado),
        createdAt: p.createdAt,
      })),
    };
  }, [activeCliente?.nome, activeCliente?.saldoCreditos, userName, clientOrders, data.lojas]);

  const handleSubmitClientSupportTicket = async (
    payload: SupportTicketSubmission
  ) => {
    const created = await apiFetch<ChamadoSuporte>('/api/suporte', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    await onRefresh();
    return created;
  };

  return (
    <div className="pb-4">
      {/* 1. TOPO Laranja contínuo com o cabeçalho, compacto e sem espaço vazio */}
      <div className="bg-[#FF6A00] pt-0.5 pb-1.5 sm:pb-2 px-2 sm:px-4 rounded-b-xl shadow-sm shadow-[#FF6A00]/15">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl p-1.5 sm:p-2 space-y-1 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
          {/* Barra de busca */}
          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 text-[#FF6A00] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="O que você quer pedir hoje?"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (storeMenuOpen) setStoreMenuOpen(false);
                if (viewMode !== 'cardapio') setViewMode('cardapio');
              }}
              className="w-full h-8 sm:h-9 pl-8 pr-7 rounded-lg bg-[#FFF8F3] border border-[#FFD6BA] text-xs sm:text-sm font-medium text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:border-[#FF6A00] focus:bg-white transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-4.5 h-4.5 rounded-full bg-[#FFE3D1] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFD6BA]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Atalhos rápidos: Lojas e Meus Pedidos */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setViewMode('cardapio');
                setStoreMenuOpen(false);
              }}
              className={`inline-flex h-7 sm:h-9 px-2.5 sm:px-3 rounded-lg text-xs font-bold transition-colors items-center justify-center whitespace-nowrap ${
                viewMode === 'cardapio' && !storeMenuOpen
                  ? 'bg-[#FF6A00] text-white shadow-xs'
                  : 'bg-[#FFF0E6] text-[#FF6A00] hover:bg-[#FFE3D1]'
              }`}
            >
              Lojas
            </button>

            <button
              type="button"
              onClick={() => requireAuthOrRun(() => setViewMode('pedidos'))}
              className={`h-7 sm:h-9 px-2 sm:px-3 rounded-lg text-xs font-bold transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap ${
                viewMode === 'pedidos'
                  ? 'bg-[#FF6A00] text-white shadow-xs'
                  : 'bg-[#FFF0E6] text-[#FF6A00] hover:bg-[#FFE3D1]'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Meus Pedidos</span>
              {!isGuestMode && (
                <span className="font-mono-num">({clientOrders.length})</span>
              )}
            </button>
          </div>
        </div>

        {/* Seletor de endereço + Etiqueta compacta da Região */}
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() =>
              requireAuthOrRun(() => {
                setAddressQuickAddOpen(false);
                setAddressPickerOpen(true);
              })
            }
            className="w-full h-7 sm:h-8 flex items-center justify-between gap-1.5 px-2 sm:px-2.5 rounded-lg bg-[#FFF8F3] hover:bg-[#FFF0E6] border border-[#FFD6BA] hover:border-[#FF6A00] text-left transition-all cursor-pointer group"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
              <span className="text-[11px] sm:text-xs font-extrabold text-neutral-900 truncate">
                {isGuestMode
                  ? 'Faça seu login para escolher ou cadastrar seu endereço'
                  : activeSavedAddress?.endereco ||
                    'Escolher ou cadastrar endereço salvo'}
              </span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Barra limpa: Saldo BTM + Adicionar saldo (somente quando logado) */}
        {!isGuestMode && (
          <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2 pt-1 border-t border-[#FFF0E6]">
            <div className="flex flex-wrap items-center gap-1 min-w-0">
              {!myCliente && (
                <button
                  type="button"
                  onClick={openPerfilScreen}
                  className="px-2 py-0.5 rounded-md bg-[#FF6A00] text-white text-[11px] font-bold hover:bg-[#E55F00] transition-colors shrink-0 cursor-pointer"
                >
                  Completar cadastro
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 ml-auto">
              <div className="h-7 sm:h-8 px-2 sm:px-2.5 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] font-extrabold inline-flex items-center gap-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setShowBalance((v) => !v)}
                  aria-label={showBalance ? 'Esconder saldo' : 'Mostrar saldo'}
                  title={showBalance ? 'Esconder saldo' : 'Mostrar saldo'}
                  className="p-0.5 rounded-md hover:bg-[#FFD6BA]/60 text-[#FF6A00] transition-colors cursor-pointer"
                >
                  {showBalance ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <span className="font-mono-num text-xs sm:text-sm tracking-tight whitespace-nowrap">
                  {showBalance ? formatBRL(clienteSaldoCreditos) : 'R$ ••••••'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetAddBalanceModal();
                  setAddBalanceOpen(true);
                }}
                className="h-7 sm:h-8 px-2 sm:px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 shadow-xs cursor-pointer transition-all"
              >
                <Plus className="w-3 h-3 stroke-[2.5]" />
                Adicionar saldo
              </button>
            </div>
          </div>
        )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 pt-2 sm:pt-3 space-y-2.5 sm:space-y-3.5 w-full overflow-x-clip">
        {pendingDeliveryConfirmOrders.length > 0 && (
          <div className="space-y-2.5">
            {pendingDeliveryConfirmOrders.map((deliveredOrder) => {
              const deliveredLoja = lojaById[deliveredOrder.lojaId];
              const remainingMs = getDeliveryAutoConfirmRemainingMs(
                deliveredOrder,
                deliveryClockNowMs
              );
              const remainingHours = Math.floor(remainingMs / (60 * 60 * 1000));
              const remainingMins = Math.max(
                1,
                Math.ceil((remainingMs % (60 * 60 * 1000)) / 60_000)
              );
              const remainingLabel =
                remainingHours > 0
                  ? `${remainingHours}h ${String(remainingMins % 60).padStart(2, '0')}min`
                  : `${remainingMins}min`;
              return (
                <div
                  key={`pending-confirm-${deliveredOrder.id}`}
                  className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm sm:text-base font-black text-emerald-950 leading-tight">
                        Entrega concluída · Pedido #{deliveredOrder.id}
                      </p>
                      <p className="text-xs font-semibold text-emerald-900">
                        {deliveredLoja?.nome ?? 'Sua loja'} · Confirme abaixo e dê estrelas para a loja e o entregador.
                      </p>
                      <p className="text-[11px] font-bold text-emerald-700">
                        Se não confirmar agora, este aviso some e fica como entregue pelo app em {remainingLabel}.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDeliveryRatingModal(deliveredOrder)}
                    className="h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-black whitespace-nowrap shrink-0 shadow-md inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Star className="w-4 h-4 fill-current shrink-0" />
                    Recebi minha entrega
                  </button>
                </div>
              );
            })}
          </div>
        )}

      {viewMode === 'pedidos' ? (
        <div className="space-y-4">
          {clientMaintenance.inMaintenance && (
            <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 flex items-start gap-2.5 shadow-xs">
              <Wrench className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
              <div className="min-w-0 text-xs text-amber-950 leading-relaxed">
                <p className="font-extrabold">Manutenção ativa na sua região</p>
                <p className="mt-0.5">{clientMaintenance.message}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-amber-800">
                  Seus pedidos já em andamento continuam normalmente até finalizar.
                </p>
              </div>
            </div>
          )}
          {orderConfirmedBanner && (
            <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold text-emerald-800 leading-tight">
                    Pedido confirmado!
                  </p>
                  <p className="text-xs sm:text-sm text-emerald-700 font-medium">
                    {orderConfirmedBanner.lojaNome} ·{' '}
                    {formatBRL(orderConfirmedBanner.total)}
                    {orderConfirmedBanner.pagoComSaldo
                      ? ' (pago com seu saldo BTM)'
                      : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOrderConfirmedBanner(null)}
                aria-label="Fechar aviso de pedido confirmado"
                className="w-8 h-8 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#FF6A00]">
              Acompanhe seu pedido
            </h2>
            {showBackButtons && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('cardapio');
                  setStoreMenuOpen(false);
                }}
                className="h-9 px-3.5 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#FFE3D1]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar às Lojas
              </button>
            )}
          </div>
          {(() => {
            const isHistoryStatus = (status: Pedido['status']) =>
              status === 'ENTREGUE' ||
              status === 'CANCELADO' ||
              status === 'REEMBOLSADO' ||
              status === 'DEVOLVIDO' ||
              status === 'NAO_DEVOLVIDO';
            const activeClientOrders = clientOrders.filter(
              (p) => !isHistoryStatus(p.status)
            );
            const historyClientOrders = clientOrders.filter((p) =>
              isHistoryStatus(p.status)
            );

            if (clientOrders.length === 0) {
              return (
                <div className="bg-white border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-500">
                  Você ainda não fez nenhum pedido.
                </div>
              );
            }

            return (
              <div className="space-y-5">
                {activeClientOrders.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {activeClientOrders.map((p) => {
                      const l = lojaById[p.lojaId];
                      const ent = p.entregadorId
                        ? entregadorById[p.entregadorId]
                        : null;
                      const isRetiradaPedido = p.tipoEntrega === 'RETIRADA';
                      const isRetiradaAguardandoLoja =
                        isRetiradaPedido && p.status === 'NOVO';
                      const isRetiradaConfirmadaPelaLoja =
                        isRetiradaPedido &&
                        (p.status === 'ACEITO' ||
                          p.status === 'PRONTO' ||
                          p.status === 'EM_ENTREGA');
                      const showDeliveryStatusBar =
                        !isRetiradaPedido &&
                        (p.status === 'EM_ENTREGA' ||
                          p.status === 'AGUARDANDO_ENTREGADOR' ||
                          p.status === 'PRONTO' ||
                          p.status === 'ACEITO' ||
                          p.status === 'NOVO');
                      const restantePix = Math.max(
                        0,
                        Number(p.valorTotal || 0) - Number(p.creditoUsado || 0)
                      );

                      return (
                        <div
                          key={p.id}
                          id={`pedido-card-${p.id}`}
                          className={`bg-white rounded-2xl p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 shadow-xs min-w-0 transition-all ${
                            highlightedOrderId === p.id
                              ? 'border-2 border-[#FF6A00] ring-4 ring-[#FF6A00]/25'
                              : 'border border-[#FFD6BA]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="min-w-0">
                              <span className="font-mono-num font-bold text-[#FF6A00]">
                                Pedido #{p.id}
                              </span>
                              <span className="mx-1.5 text-neutral-300">·</span>
                              <span className="text-sm font-semibold text-neutral-800 break-words">
                                {l?.nome ?? 'Loja'}
                              </span>
                            </div>
                            <span
                              className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                                p.status === 'AGUARDANDO_CONFIRMACAO' ||
                                isRetiradaAguardandoLoja ||
                                (p.status === 'EM_ENTREGA' &&
                                  p.entregadorOrigem !== 'PROPRIO' &&
                                  !p.coletadoLojaEm)
                                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                  : isRetiradaPedido && p.status === 'PRONTO'
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'bg-[#FFF0E6] text-[#FF6A00]'
                              }`}
                            >
                              {formatOrderStatusLabel(p.status, p)}
                            </span>
                          </div>

                          {evaluatePedidoTravado(p).isTravado && (
                            <div
                              role="status"
                              className="bg-amber-50 border-2 border-amber-400 rounded-xl px-3.5 py-3 text-xs text-amber-950 space-y-1"
                            >
                              <p className="font-extrabold text-amber-900">
                                Seu pedido está pago e estamos resolvendo a entrega
                              </p>
                              <p className="text-[11px] text-amber-800 leading-relaxed">
                                Nossa equipe já foi avisada automaticamente para destravar sua entrega ou providenciar o reembolso integral.
                              </p>
                            </div>
                          )}

                          {p.isBrindeBtm && (
                            <div className="bg-gradient-to-r from-[#FFF4EC] to-[#FFEDD5] border-2 border-[#FF6A00]/60 rounded-2xl p-3.5 sm:p-4 space-y-1">
                              <p className="text-sm font-black text-[#C24A00]">
                                🎁 Você ganhou um brinde do BTM Food!
                              </p>
                              <p className="text-xs text-neutral-800 leading-relaxed">
                                Brinde pago 100% pelo BTM Food · <strong>Você não paga nada (R$ 0,00)</strong>. O entregador confirmará a entrega com uma foto na sua porta — não precisa de código.
                              </p>
                            </div>
                          )}

                          {isRetiradaPedido &&
                            p.status === 'AGUARDANDO_CONFIRMACAO' && (
                              <div className="bg-amber-50/70 border border-amber-200 rounded-xl px-3 py-2 text-xs font-semibold text-amber-900 inline-flex items-center gap-2">
                                <Store className="w-4 h-4 text-amber-600 shrink-0" />
                                Retirada na loja · FRETE GRÁTIS · Liberado somente após a loja confirmar
                              </div>
                            )}

                          {isRetiradaAguardandoLoja && (
                            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 sm:p-4 space-y-1.5">
                              <div className="flex items-center gap-2 text-amber-950 font-extrabold text-xs sm:text-sm">
                                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                                <span>Aguardando confirmação da loja</span>
                              </div>
                              <p className="text-xs text-amber-900/90 leading-relaxed">
                                Seu pedido para retirada foi enviado para{' '}
                                <strong>{l?.nome ?? 'a loja'}</strong>. Aguarde a loja aceitar o pedido — assim que ela confirmar, o GPS até a loja será liberado automaticamente aqui.
                              </p>
                            </div>
                          )}

                          {isRetiradaConfirmadaPelaLoja && (
                            <div
                              className={`rounded-2xl p-3.5 border flex items-start gap-2.5 ${
                                p.status === 'PRONTO'
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                  : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-900'
                              }`}
                            >
                              {p.status === 'PRONTO' ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <Store className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                              )}
                              <div className="min-w-0 text-xs leading-relaxed">
                                <p className="font-extrabold">
                                  {p.status === 'PRONTO'
                                    ? 'Pedido pronto para retirada no balcão!'
                                    : 'Pedido confirmado pela loja · Preparando'}
                                </p>
                                <p className="text-[11px] opacity-85 mt-0.5">
                                  {p.status === 'PRONTO'
                                    ? `Siga o GPS abaixo até ${l?.nome ?? 'a loja'} e informe o Pedido #${p.id} no balcão.`
                                    : `A loja já confirmou seu pedido. Você já pode acompanhar o trajeto até ${l?.nome ?? 'a loja'} pelo GPS abaixo.`}
                                </p>
                              </div>
                            </div>
                          )}

                          {!isRetiradaPedido &&
                            !p.isBrindeBtm &&
                            p.status === 'EM_ENTREGA' &&
                            p.chegouClienteEm && (
                            <div className="bg-amber-50 border-2 border-amber-500 rounded-2xl p-4 text-center space-y-2 shadow-sm">
                              <p className="text-xs sm:text-sm font-extrabold text-amber-950">
                                O entregador chegou ao endereço! Aguardando até 15 min.
                              </p>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                                Passe este código para receber o pedido:
                              </p>
                              <div className="inline-block bg-white border-2 border-[#FF6A00] rounded-2xl px-6 py-2.5 shadow-xs">
                                <span className="font-mono-num text-4xl sm:text-5xl font-black tracking-[0.25em] text-[#FF6A00] pl-[0.25em]">
                                  {p.codigoEntrega}
                                </span>
                              </div>
                            </div>
                          )}

                          {p.status === 'EM_ENTREGA' && p.trocaVeiculoStatus === 'PENDENTE' && (
                            <div className="bg-[#FFF0E6] border border-[#FF6A00]/50 rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#FF6A00]">
                              Entregador informou problema no veículo — o Suporte está verificando o repasse para outro entregador próximo.
                            </div>
                          )}

                          {ent && (
                            <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3 flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full border-2 border-[#FF6A00] bg-[#FFF0E6] overflow-hidden flex items-center justify-center shrink-0">
                                {ent.fotoRosto ? (
                                  <img
                                    src={ent.fotoRosto}
                                    alt={ent.nome}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Bike className="w-5 h-5 text-[#FF6A00]" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-[11px] font-bold text-[#FF6A00]">
                                  Seu entregador
                                </p>
                                <p className="text-sm font-extrabold text-neutral-900 truncate">
                                  {ent.nome}
                                </p>
                                {ent.veiculo && (
                                  <p className="text-[11px] text-neutral-500 truncate">
                                    {ent.veiculo}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {!ent && p.entregadorOrigem === 'PROPRIO' && !isRetiradaPedido && (
                            <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2 text-xs font-bold text-[#FF6A00] inline-flex items-center gap-2">
                              <Bike className="w-4 h-4 shrink-0" />
                              Entrega sendo feita pelo entregador próprio da loja
                            </div>
                          )}

                          {!isRetiradaPedido &&
                            !p.isBrindeBtm &&
                            p.codigoEntrega &&
                            p.status === 'EM_ENTREGA' &&
                            !p.chegouClienteEm &&
                            (Boolean(p.coletadoLojaEm) ||
                              p.entregadorOrigem === 'PROPRIO') && (
                            <div className="bg-[#FF6A00] text-white rounded-2xl p-5 text-center space-y-2.5 shadow-md">
                              <p className="text-xs font-extrabold uppercase tracking-wider text-white/95">
                                Confirmação de Entrega
                              </p>
                              <p className="text-sm font-bold text-white">
                                Mostre ou fale este código para o entregador:
                              </p>
                              <div className="bg-white rounded-2xl py-4 px-5 shadow-inner border-2 border-white/80">
                                <span className="font-mono-num text-5xl sm:text-6xl font-black tracking-[0.28em] text-[#FF6A00] pl-[0.28em] select-all">
                                  {p.codigoEntrega}
                                </span>
                              </div>
                              <p className="text-[11px] font-semibold text-white/90">
                                Informe esses 4 números somente ao receber o seu pedido
                              </p>
                            </div>
                          )}

                          {!isRetiradaPedido &&
                            !p.isBrindeBtm &&
                            p.codigoEntrega &&
                            !(
                              p.status === 'EM_ENTREGA' &&
                              (Boolean(p.chegouClienteEm) ||
                                Boolean(p.coletadoLojaEm) ||
                                p.entregadorOrigem === 'PROPRIO')
                            ) && (
                            <div className="bg-[#FFF4EC] border-2 border-[#FF6A00]/40 rounded-2xl p-4 text-center space-y-2">
                              <p className="text-xs font-extrabold text-neutral-800 uppercase tracking-wide">
                                Seu código de entrega
                              </p>
                              <div className="inline-block bg-white border-2 border-[#FFD6BA] rounded-xl px-6 py-2.5">
                                <span className="font-mono-num text-4xl sm:text-5xl font-black tracking-[0.25em] text-[#FF6A00] pl-[0.25em] select-all">
                                  {p.codigoEntrega}
                                </span>
                              </div>
                              <p className="text-[11px] font-medium text-neutral-600">
                                Guarde este código para passar ao entregador na entrega
                              </p>
                            </div>
                          )}

                          {p.status === 'AGUARDANDO_CONFIRMACAO' && (
                            <div className="bg-[#FFF0E6] border border-[#FF6A00]/35 rounded-xl p-3.5 space-y-2 text-xs">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-extrabold text-[#FF6A00]">
                                  Aguardando confirmação do pagamento
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void openOrderPaymentModalForOrder(
                                      p,
                                      p.formaPagamento === 'CARTAO' ? 'CARTAO' : 'PIX'
                                    )
                                  }
                                  className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white font-bold shrink-0 cursor-pointer"
                                >
                                  Pagar agora
                                </button>
                              </div>
                              <p className="text-neutral-600">
                                Assim que o pagamento de{' '}
                                <strong className="text-neutral-900 font-mono-num">
                                  {formatBRL(restantePix > 0 ? restantePix : Number(p.valorTotal))}
                                </strong>{' '}
                                {isRetiradaPedido ? (
                                  <>
                                    for confirmado, o pedido vai para a loja e{' '}
                                    <strong className="text-amber-800">
                                      aguarda a confirmação da loja
                                    </strong>{' '}
                                    para liberar o GPS de retirada.
                                  </>
                                ) : (
                                  <>
                                    for confirmado, o pedido muda sozinho para{' '}
                                    <strong className="text-emerald-700">
                                      Pagamento Aprovado
                                    </strong>{' '}
                                    e vai direto para a loja.
                                  </>
                                )}
                              </p>
                            </div>
                          )}

                          {isRetiradaConfirmadaPelaLoja && (
                            <ClientePickupGpsMap
                              pedido={p}
                              loja={l}
                              clienteLat={clientGpsCoords?.lat ?? destinoCoords.lat}
                              clienteLng={clientGpsCoords?.lng ?? destinoCoords.lng}
                            />
                          )}

                          {showDeliveryStatusBar && (
                            <ClienteTrackingMap
                              pedido={p}
                              loja={l}
                              entregador={ent}
                            />
                          )}

                          <div className="text-xs text-neutral-600 space-y-1">
                            {p.itens.map((it, idx) => (
                              <div key={idx} className="flex justify-between gap-2">
                                <div>
                                  <span>
                                    <strong className="font-mono-num text-[#FF6A00]">
                                      {it.qtd}x
                                    </strong>{' '}
                                    {it.nome}
                                  </span>
                                  {it.montagemEscolha && (
                                    <p className="text-[11px] text-neutral-500 pl-4">
                                      {it.montagemEscolha}
                                    </p>
                                  )}
                                </div>
                                <span className="font-mono-num text-neutral-500 shrink-0">
                                  {formatBRL(it.preco * it.qtd)}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Apenas o TOTAL e detalhes do pedido para o cliente (sem ganhos de app ou entregador) */}
                          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-xl p-3 space-y-1 text-xs">
                            <div className="flex justify-between text-neutral-700">
                              <span>Subtotal</span>
                              <span className="font-mono-num font-semibold">
                                {formatBRL(p.subtotal)}
                              </span>
                            </div>
                            <div className="flex justify-between text-neutral-700">
                              <span>
                                {isRetiradaPedido ? 'Retirada no local' : 'Taxa de entrega'}
                              </span>
                              <span className="font-mono-num font-semibold text-emerald-700">
                                {Number(p.taxaEntrega || 0) === 0
                                  ? 'FRETE GRÁTIS'
                                  : formatBRL(p.taxaEntrega)}
                              </span>
                            </div>
                            {Number(p.descontoCupom || 0) > 0 && (
                              <div className="flex justify-between text-emerald-700 font-semibold">
                                <span>
                                  Cupom {p.cupomCodigo ? `(${p.cupomCodigo})` : ''}
                                </span>
                                <span className="font-mono-num">
                                  -{formatBRL(p.descontoCupom)}
                                </span>
                              </div>
                            )}
                            <div className="flex justify-between items-center pt-1.5 border-t border-[#FFD6BA] text-sm font-extrabold text-[#FF6A00]">
                              <span>TOTAL</span>
                              <span className="font-mono-num">
                                {formatBRL(p.valorTotal)}
                              </span>
                            </div>
                          </div>

                          {Number(p.creditoUsado || 0) > 0 && (
                            <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-3 py-2">
                              <span>Créditos utilizados neste pedido</span>
                              <strong className="font-mono-num">
                                -{formatBRL(p.creditoUsado)}
                              </strong>
                            </div>
                          )}

                          {/* Regra de cancelamento: permitido apenas ANTES da loja aceitar o pedido */}
                          {canClienteCancelPedido(p) ? (
                            confirmCancelOrderId === p.id ? (
                              <div className="bg-red-50 border border-red-200 rounded-xl p-3 space-y-2 text-xs">
                                <p className="font-bold text-red-800">
                                  Deseja cancelar o Pedido #{p.id}?
                                  {Number(p.creditoUsado || 0) > 0
                                    ? ` O Saldo BTM de ${formatBRL(p.creditoUsado)} será devolvido automaticamente.`
                                    : ''}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  <button
                                    type="button"
                                    disabled={cancellingOrderId === p.id}
                                    onClick={() => void handleCancelOrderByCliente(p)}
                                    className="h-9 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-extrabold disabled:opacity-50 cursor-pointer"
                                  >
                                    {cancellingOrderId === p.id
                                      ? 'Cancelando...'
                                      : 'Sim, cancelar pedido'}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={cancellingOrderId === p.id}
                                    onClick={() => setConfirmCancelOrderId(null)}
                                    className="h-9 px-3.5 rounded-lg bg-white border border-neutral-300 text-neutral-700 font-bold hover:bg-neutral-50 cursor-pointer"
                                  >
                                    Voltar
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => setConfirmCancelOrderId(p.id)}
                                  className="h-9 px-3.5 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-600 text-xs font-extrabold transition-colors cursor-pointer"
                                >
                                  Cancelar pedido
                                </button>
                              </div>
                            )
                          ) : p.status === 'EM_ENTREGA' || Boolean(p.coletadoLojaEm) ? (
                            <div className="flex items-center gap-2 text-[11px] font-semibold text-neutral-600 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2">
                              <AlertCircle className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                              <span>
                                {Boolean(p.coletadoLojaEm) ||
                                p.entregadorOrigem === 'PROPRIO'
                                  ? 'O entregador já saiu para entrega — cancelamento indisponível.'
                                  : p.chegouLojaEm
                                  ? 'O entregador já chegou na loja para retirar seu pedido — cancelamento indisponível.'
                                  : 'O entregador já está indo buscar seu pedido na loja — cancelamento indisponível.'}
                              </span>
                            </div>
                          ) : null}

                          {(p.status === 'NOVO' ||
                            p.status === 'ACEITO' ||
                            p.status === 'PRONTO' ||
                            p.status === 'AGUARDANDO_ENTREGADOR' ||
                            p.status === 'EM_ENTREGA') && (
                            <OrderChatBox
                              pedidoId={p.id}
                              mensagens={data.pedidoMensagens}
                              remetenteTipo="CLIENTE"
                              remetenteNome={activeCliente?.nome || userName || 'Cliente'}
                              clienteFotoUrl={activeCliente?.fotoUrl}
                              onSendMessage={async (payload) => {
                                await apiFetch(`/api/pedidos/${payload.pedidoId}/mensagens`, {
                                  method: 'POST',
                                  body: JSON.stringify(payload),
                                });
                                await onRefresh();
                              }}
                              climaRegistro={p.climaRegistro}
                            />
                          )}

                          <div className="pt-2 border-t border-[#FFF0E6] flex items-center justify-between text-xs">
                            <span className="text-neutral-500">
                              {p.formaPagamento}
                              {p.formaPagamento === 'CARTAO' && (p.parcelasCartao ?? 1) > 1
                                ? ` (${p.parcelasCartao}x)`
                                : ''}
                              {p.formaPagamento === 'PIX'
                                ? p.pixConfirmado
                                  ? ' (Confirmado)'
                                  : ' (Aguardando confirmação)'
                                : ''}{' '}
                              · {formatDateTime(p.createdAt)}
                            </span>
                            <span className="font-mono-num font-bold text-sm text-[#FF6A00]">
                              {formatBRL(restantePix)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {historyClientOrders.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-neutral-700">
                        Histórico de pedidos
                      </h3>
                      <span className="text-xs font-semibold text-neutral-400 font-mono-num">
                        {historyClientOrders.length}{' '}
                        {historyClientOrders.length === 1 ? 'pedido' : 'pedidos'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {historyClientOrders.map((p) => {
                        const l = lojaById[p.lojaId];
                        const orderNameSummary =
                          p.itens.length > 0
                            ? p.itens
                                .map((it) => `${it.qtd}x ${it.nome}`)
                                .join(', ')
                            : l?.nome ?? `Pedido #${p.id}`;
                        const createdDate = new Date(p.createdAt);
                        const fullDateTime = Number.isNaN(createdDate.getTime())
                          ? formatDateTime(p.createdAt)
                          : createdDate.toLocaleString('pt-BR', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            });
                        const isDelivered = p.status === 'ENTREGUE';
                        const autoConfirmed = isDelivered
                          ? isDeliveryAutoConfirmedByApp(p, deliveryClockNowMs)
                          : false;
                        const isConfirmedOrAuto =
                          Boolean(p.clienteConfirmouRecebimento) || autoConfirmed;
                        const isRated = isDelivered
                          ? isOrderRatedByCustomer(p)
                          : false;

                        return (
                          <div
                            key={p.id}
                            id={`pedido-card-${p.id}`}
                            className={`bg-white rounded-xl px-3.5 py-2.5 shadow-2xs space-y-1.5 min-w-0 transition-all ${
                              highlightedOrderId === p.id
                                ? 'border-2 border-[#FF6A00] ring-4 ring-[#FF6A00]/25'
                                : 'border border-[#FFD6BA]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p
                                title={orderNameSummary}
                                className="text-xs sm:text-sm font-bold text-neutral-900 truncate min-w-0"
                              >
                                {orderNameSummary}
                              </p>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                                  p.status === 'ENTREGUE'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : p.status === 'REEMBOLSADO'
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                                    : p.status === 'DEVOLVIDO'
                                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                    : p.status === 'NAO_DEVOLVIDO' ||
                                      p.status === 'CANCELADO'
                                    ? 'bg-red-50 text-red-700 border border-red-200'
                                    : 'bg-[#FFF0E6] text-[#FF6A00]'
                                }`}
                              >
                                {formatOrderStatusLabel(p.status, p)}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                              <div className="flex items-center gap-1.5 min-w-0 truncate">
                                <span className="font-mono-num font-extrabold text-[#FF6A00] shrink-0">
                                  #{p.id}
                                </span>
                                <span className="text-neutral-300">·</span>
                                <span className="font-mono-num truncate">
                                  {fullDateTime}
                                </span>
                              </div>
                              <span className="font-mono-num font-bold text-xs text-neutral-700 shrink-0">
                                {p.isBrindeBtm
                                  ? '🎁 Brinde BTM · R$ 0,00'
                                  : formatBRL(p.valorTotal)}
                              </span>
                            </div>

                            {p.status === 'REEMBOLSADO' && (
                              <div className="rounded-lg bg-emerald-50 border border-emerald-300 px-3 py-2 text-[11px] text-emerald-950 space-y-0.5">
                                <p className="font-extrabold text-emerald-900">
                                  Pedido cancelado e valor reembolsado para a mesma forma de pagamento
                                </p>
                                <p className="font-bold text-emerald-800">
                                  Valor reembolsado:{' '}
                                  <span className="font-mono-num">
                                    {formatBRL(p.reembolsoValor || p.valorTotal)}
                                  </span>
                                </p>
                              </div>
                            )}

                            {isDelivered && !isConfirmedOrAuto && (
                              <div className="pt-1 border-t border-[#FFF0E6] flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => openDeliveryRatingModal(p)}
                                  className="h-7 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Star className="w-3 h-3 fill-current" />
                                  Recebi minha entrega
                                </button>
                              </div>
                            )}

                            {isDelivered && isConfirmedOrAuto && !isRated && (
                              <div className="pt-1 border-t border-[#FFF0E6] flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => openDeliveryRatingModal(p)}
                                  className="h-7 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Star className="w-3 h-3 fill-current" />
                                  Avaliar pedido
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      ) : clientMaintenance.inMaintenance ? (
        <div className="max-w-lg mx-auto py-6 sm:py-10">
          <div className="bg-white rounded-3xl border border-[#FFD6BA] shadow-lg p-6 sm:p-8 text-center space-y-5">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shadow-xs">
                <Wrench className="w-8 h-8" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Em manutenção
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-xl sm:text-2xl font-black text-neutral-900 leading-tight">
                {clientMaintenance.scope === 'CITY' && clientMaintenance.cityName
                  ? `Manutenção em ${clientMaintenance.cityName}`
                  : clientMaintenance.scope === 'STATE' && clientMaintenance.stateCode
                  ? `Manutenção em ${clientMaintenance.stateCode}`
                  : 'BTMFood em manutenção'}
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {clientMaintenance.message}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
              {clientOrders.some((p) => isOrderInProgressStatus(p.status)) && (
                <button
                  type="button"
                  onClick={() => setViewMode('pedidos')}
                  className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Acompanhar pedido em andamento</span>
                </button>
              )}

              {clientMaintenance.scope !== 'GLOBAL' && !isGuestMode && (
                <button
                  type="button"
                  onClick={() => {
                    setAddressQuickAddOpen(false);
                    setAddressPickerOpen(true);
                  }}
                  className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Trocar endereço</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : !storeMenuOpen || !currentLoja ? (
        <div className="space-y-3.5 sm:space-y-4">
          {/* 0. PROMOÇÕES DA LOJA NO TOPO — 100% CLICÁVEIS (só exibe quando há lojas na região) */}
          {lojasBaseDentroRaio.length > 0 && (
          <section className="flex gap-2.5 overflow-x-auto snap-x snap-mandatory pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-3 md:overflow-visible md:pb-0">
            <button
              type="button"
              onClick={() => setPromoPageCategory('COMBOS_LANCHES')}
              className="group cursor-pointer relative rounded-2xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] shadow-sm hover:shadow-md text-left h-[76px] sm:h-[92px] w-[84%] sm:w-[70%] shrink-0 snap-start md:w-auto transition-all"
            >
              <img
                src={BTMFOOD_PROMO_COMBO_URL}
                alt="Promoção Hoje Combos e Lanches BTMFood"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-1.5 right-2 sm:top-2 sm:right-2.5 z-10 px-1.5 sm:px-2 py-0.5 rounded-lg bg-white/95 text-[#FF6A00] text-[8px] sm:text-[9px] font-black tracking-wide shadow-sm opacity-95 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:text-white transition-all whitespace-nowrap">
                CLIQUE PARA VER
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex flex-col justify-end text-white min-w-0">
                <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-[9px] sm:text-[10px] font-extrabold tracking-wide w-fit max-w-[65%] truncate mb-0.5 sm:mb-1 leading-none">
                  PROMOÇÃO HOJE · {detectedCityLabel.toUpperCase()}
                </span>
                <h3 className="text-xs sm:text-[15px] font-extrabold leading-tight truncate">
                  Combos &amp; Lanches em Oferta
                </h3>
                <p className="text-[10px] sm:text-xs text-white/90 leading-tight truncate">
                  Ver todos os combos e lanches com desconto
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPromoPageCategory('PIZZAS_MARMITAS_DOCES')}
              className="group cursor-pointer relative rounded-2xl overflow-hidden border-2 border-[#FFD6BA] hover:border-[#FF6A00] hover:translate-y-0.5 active:scale-[0.98] shadow-sm hover:shadow-md text-left h-[76px] sm:h-[92px] w-[84%] sm:w-[70%] shrink-0 snap-start md:w-auto transition-all"
            >
              <img
                src={BTMFOOD_PROMO_PIZZA_URL}
                alt="Promoção Hoje Pizzas Marmitas e Doces BTMFood"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-1.5 right-2 sm:top-2 sm:right-2.5 z-10 px-1.5 sm:px-2 py-0.5 rounded-lg bg-white/95 text-[#FF6A00] text-[8px] sm:text-[9px] font-black tracking-wide shadow-sm opacity-95 group-hover:opacity-100 group-hover:bg-[#FF6A00] group-hover:text-white transition-all whitespace-nowrap">
                CLIQUE PARA VER
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent px-2.5 py-2 sm:px-3.5 sm:py-2.5 flex flex-col justify-end text-white min-w-0">
                <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-[9px] sm:text-[10px] font-extrabold tracking-wide w-fit max-w-[65%] truncate mb-0.5 sm:mb-1 leading-none">
                  PROMOÇÃO HOJE · {detectedCityLabel.toUpperCase()}
                </span>
                <h3 className="text-xs sm:text-[15px] font-extrabold leading-tight truncate">
                  Pizzas, Marmitas e Doces
                </h3>
                <p className="text-[10px] sm:text-xs text-white/90 leading-tight truncate">
                  Ver ofertas de pizzas, marmitas e doces de hoje
                </p>
              </div>
            </button>
          </section>
          )}

          {cartEntries.length > 0 && currentLoja && (
            <button
              type="button"
              onClick={() => {
                setSelectedLoja(currentLoja);
                setStoreMenuOpen(true);
              }}
              className="group cursor-pointer w-full bg-emerald-600 hover:bg-emerald-700 hover:translate-y-0.5 active:scale-[0.98] text-white rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-sm transition-all"
            >
              <span className="text-xs sm:text-sm font-bold inline-flex items-center gap-2 min-w-0 truncate">
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  Sacola em {currentLoja.nome} ·{' '}
                  {cartEntries.reduce((a, b) => a + b.qtd, 0)} item(ns) ·{' '}
                  {tipoEntrega === 'RETIRADA'
                    ? 'Retirada: Grátis'
                    : isCurrentFreteCalculating
                    ? 'Calculando frete...'
                    : taxaEntrega <= 0
                    ? 'Frete Grátis'
                    : `Frete ${formatBRL(taxaEntrega)}`}
                </span>
              </span>
              <span className="text-xs sm:text-sm font-extrabold font-mono-num shrink-0 flex items-center gap-1.5">
                {formatBRL(bagDisplayTotal)} · VER
              </span>
            </button>
          )}

          {lojasBaseDentroRaio.length === 0 ? (
            <div className="space-y-5">
              <section className="rounded-3xl bg-gradient-to-b from-white to-[#FFF8F3]/60 border border-[#FFD6BA] shadow-sm px-5 py-8 sm:px-8 sm:py-10 text-center">
                <div className="max-w-md mx-auto flex flex-col items-center space-y-5">
                  <div className="relative mx-auto w-20 h-20 rounded-full bg-[#FFF0E6] ring-8 ring-[#FFF8F3] border border-[#FFD6BA] flex items-center justify-center shadow-xs">
                    <Store className="w-9 h-9 text-[#FF6A00]" />
                    <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#FF6A00] text-white border-2 border-white flex items-center justify-center shadow-xs">
                      <MapPin className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-900 [text-wrap:balance]">
                      Nenhuma loja atende esse endereço ainda
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
                      Em breve estaremos por aí! Enquanto isso, escolha outro endereço salvo.
                    </p>
                  </div>

                  <div className="w-full rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] px-4 py-3 text-left flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#FFE5D4] text-[#FF6A00] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-[#FF6A00] leading-tight truncate">
                        {activeSavedAddress?.apelido
                          ? `Endereço selecionado · ${activeSavedAddress.apelido}`
                          : 'Endereço selecionado'}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-neutral-900 mt-0.5 break-words leading-snug">
                        {activeSavedAddress?.endereco || activeRegionDisplayLabel}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setAddressQuickAddOpen(false);
                      setAddressPickerOpen(true);
                    }}
                    className="w-full h-12 px-6 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#FF6A00]/25 transition-all active:scale-[0.98] whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>Trocar endereço</span>
                  </button>
                </div>
              </section>

              {/* Carrossel automático grande com pratos em alta qualidade SEMPRE visível quando não há loja na região */}
              <ClientFoodCarousel
                variant="empty-region"
                configuracoes={data.configuracoes}
              />
            </div>
          ) : (
            <>
              {/* 2. DESTAQUES: Somente produtos em destaque clicáveis */}
              {featuredProducts.length > 0 && (
                <section className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center shrink-0">
                        <Flame className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-sm sm:text-lg font-extrabold text-neutral-900 leading-tight">
                          Destaques
                        </h2>
                        <p className="text-[10px] sm:text-xs text-neutral-500 leading-tight truncate">
                          Toque em qualquer produto para pedir agora
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-1.5 sm:gap-2.5">
                    {featuredProducts.map(({ loja, item, precoAntigo, precoNovo }) => {
                      const isStoreClosed = !loja.ativa;
                      const prodFrete = getStoreFreightInfo(loja, {
                        subtotal: precoNovo,
                      });
                      const handleFeaturedClick = () => {
                        if (isStoreClosed) {
                          const creativeMessages = [
                            {
                              title: 'A cozinha já apagou as luzes!',
                              message: `A ${loja.nome} está descansando agora para voltar com tudo depois. "${item.nome}" vai ficar te esperando na próxima abertura — que tal dar uma olhada em outra loja aberta?`,
                            },
                            {
                              title: 'Bateu a fominha fora de hora!',
                              message: `Ops! A equipe da ${loja.nome} já tirou o avental por agora. Enquanto ela recarrega as energias, deixa "${item.nome}" na lista de desejos e escolhe outra loja aberta!`,
                            },
                            {
                              title: 'Porta fechadinha no momento',
                              message: `Chegou um pouquinho tarde (ou cedo demais!) para a ${loja.nome}. Assim que ela reabrir, "${item.nome}" volta com tudo. Por enquanto, confira as lojas abertas!`,
                            },
                            {
                              title: 'Shhh... a loja está cochilando!',
                              message: `O forno da ${loja.nome} tirou uma folga para preparar os próximos pedidos com carinho. Escolha uma loja aberta agora e mate essa vontade sem esperar!`,
                            },
                          ];
                          const picked =
                            creativeMessages[
                              Math.floor(Math.random() * creativeMessages.length)
                            ];
                          setClosedFeaturedNotice({
                            lojaNome: loja.nome,
                            itemNome: item.nome,
                            title: picked.title,
                            message: picked.message,
                          });
                          return;
                        }
                        setSelectedProductModal({ loja, item, precoAntigo });
                      };
                      return (
                        <button
                          key={`destaque-prod-${loja.id}-${item.id}`}
                          type="button"
                          onClick={handleFeaturedClick}
                          className={`group cursor-pointer text-left w-full min-w-0 bg-white rounded-lg sm:rounded-xl overflow-hidden border hover:translate-y-0.5 active:scale-[0.98] hover:shadow-md transition-all flex flex-col shadow-xs relative ${
                            isStoreClosed
                              ? 'border-red-300 hover:border-red-400'
                              : 'border-[#FFD6BA] hover:border-[#FF6A00]'
                          }`}
                        >
                          <span className="absolute top-1 left-1 z-10 px-1 py-0.5 rounded bg-[#FF6A00] text-white text-[8px] sm:text-[9px] font-extrabold tracking-wide shadow-sm leading-none">
                            OFERTA
                          </span>
                          {!isStoreClosed && (
                            <span className="hidden sm:inline-block absolute top-1 right-1 z-10 px-1.5 py-0.5 rounded bg-black/70 text-white text-[9px] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity">
                              VER
                            </span>
                          )}
                          <div className="relative w-full aspect-[4/3] bg-[#FFF0E6] overflow-hidden">
                            <img
                              src={resolveProductImageUrl(item, loja)}
                              alt={item.nome}
                              className={`w-full h-full object-cover transition-transform duration-300 ${
                                isStoreClosed
                                  ? 'opacity-70 grayscale-[40%]'
                                  : 'group-hover:scale-105'
                              }`}
                            />
                            {isStoreClosed && (
                              <div className="absolute inset-x-0 bottom-0 z-10 bg-red-600/95 px-1 py-0.5 text-center shadow-sm">
                                <span className="block text-[8px] sm:text-[10px] font-extrabold text-white leading-tight truncate">
                                  Loja fechada
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex-1 p-1 sm:p-1.5 bg-gradient-to-b from-white to-[#FFF8F3] flex flex-col justify-between gap-0.5 min-w-0">
                            <div className="min-w-0">
                              <p className="text-[8px] sm:text-[10px] font-bold text-[#FF6A00] truncate leading-tight">
                                {loja.nome}
                              </p>
                              <h3 className="font-extrabold text-[10px] sm:text-xs text-neutral-900 line-clamp-1 leading-tight">
                                {item.nome}
                              </h3>
                            </div>
                            <div className="pt-0.5 border-t border-[#FFE5D4] space-y-0 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between gap-x-1 min-w-0">
                                <span className="text-[8px] sm:text-[10px] text-neutral-400 line-through font-mono-num leading-tight truncate">
                                  {formatBRL(precoAntigo)}
                                </span>
                                <span className="text-[10px] sm:text-xs font-black text-[#FF6A00] font-mono-num leading-tight truncate">
                                  {formatBRL(precoNovo)}
                                </span>
                              </div>
                              <p
                                className={`text-[8px] sm:text-[10px] font-extrabold truncate leading-tight ${
                                  prodFrete.isGratis
                                    ? 'text-emerald-600'
                                    : prodFrete.foraAreaEntrega
                                    ? 'text-red-600'
                                    : 'text-neutral-600'
                                }`}
                              >
                                {prodFrete.labelCurta}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 3. LISTA DE LOJAS: Uma loja embaixo da outra em lista vertical, com LOGO à esquerda e detalhes à direita */}
              <section className="space-y-3 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 leading-tight">
                      Lista de Lojas
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Toque em uma loja para abrir o cardápio
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`h-8 sm:h-9 px-3 rounded-xl text-xs font-bold transition-colors ${
                          selectedCategory === cat
                            ? 'bg-[#FF6A00] text-white'
                            : 'bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {lojasDentroRaio.length === 0 ? (
                  <div className="space-y-5">
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center text-sm text-neutral-600">
                      Nenhuma loja encontrada nessa categoria dentro de {clientMaxRadiusKm} km.
                    </div>
                    <ClientFoodCarousel
                      variant="empty-region"
                      configuracoes={data.configuracoes}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {lojasDentroRaio.map(({ loja: l, distKm, routeLoading }) => {
                      const rating = getStoreRating(l.id);
                      const storeFrete = getStoreFreightInfo(l, { distKm });
                      const isCalc = routeLoading || Boolean(storeFrete.isCalculating);
                      return (
                        <button
                          key={`lista-${l.id}`}
                          type="button"
                          onClick={() => handleSelectLoja(l)}
                          className={`w-full text-left rounded-2xl p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 transition-all shadow-2xs hover:shadow-md border-2 ${
                            l.ativa
                              ? 'bg-white hover:bg-[#FFF8F3] border-[#FFD6BA] hover:border-emerald-500'
                              : 'bg-neutral-50/90 hover:bg-neutral-100/90 border-red-200 hover:border-red-400 opacity-60 saturate-50'
                          }`}
                        >
                          {/* Esquerda: LOGO da loja com borda verde (aberta) ou vermelha (fechada) */}
                          <div className="flex flex-col items-center gap-1 shrink-0">
                            <StoreListLogo
                              src={resolveStoreImageUrl(l)}
                              alt={l.nome}
                              ativa={l.ativa}
                            />
                            <span
                              className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold tracking-wide whitespace-nowrap ${
                                l.ativa
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-red-600 text-white'
                              }`}
                            >
                              {l.ativa ? 'Loja aberta' : 'Loja fechada'}
                            </span>
                          </div>

                          {/* Direita: Nome, frete, categoria, estrelas, tempo e distância */}
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-extrabold text-sm sm:text-base md:text-lg text-neutral-900 truncate">
                                {l.nome}
                              </h3>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span
                                className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                                  isCalc
                                    ? 'text-neutral-500'
                                    : storeFrete.isGratis
                                    ? 'text-emerald-600'
                                    : storeFrete.foraAreaEntrega || storeFrete.routeUnavailable
                                    ? 'text-red-600'
                                    : 'text-[#FF6A00]'
                                }`}
                              >
                                <Bike className="w-3.5 h-3.5 shrink-0" />
                                {isCalc ? 'Calculando frete...' : storeFrete.labelCurta}
                              </span>
                              {!isCalc && storeFrete.freteGratisAcimaLabel && (
                                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
                                  {storeFrete.freteGratisAcimaLabel}
                                </span>
                              )}
                            </div>

                            <p className="text-xs sm:text-sm font-medium text-neutral-600 truncate">
                              {l.categoria}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs font-bold">
                              <span className="inline-flex items-center gap-1 text-[#FF6A00]">
                                <Star className="w-3.5 h-3.5 fill-[#FF6A00] text-[#FF6A00] shrink-0" />
                                {rating}
                              </span>
                              <span className="text-neutral-300">·</span>
                              <span className="inline-flex items-center gap-1 text-emerald-700">
                                <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                {l.tempoEntrega}
                              </span>
                              <span className="text-neutral-300">·</span>
                              <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg">
                                <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                                {distKm !== null
                                  ? formatStoreDistanceKm(distKm)
                                  : isCalc
                                  ? 'Calculando...'
                                  : '-- km'}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {lojasForaRaioCount > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex items-center gap-2.5 text-xs text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>
                      <strong>
                        Fora da área de entrega - só atendemos até {clientMaxRadiusKm} km
                      </strong>{' '}
                      ({lojasForaRaioCount} loja(s) acima de {clientMaxRadiusKm} km ocultada(s)).
                    </span>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      ) : (
        <div
          ref={menuSectionRef}
          id="cardapio-loja-selecionada"
          className="space-y-4 scroll-mt-20"
        >
          <div className="flex items-center justify-between gap-3">
            {showBackButtons ? (
              <button
                type="button"
                onClick={() => setStoreMenuOpen(false)}
                className="h-10 px-4 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-extrabold inline-flex items-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar para Lojas
              </button>
            ) : isGuestMode ? (
              <button
                type="button"
                onClick={() => setStoreMenuOpen(false)}
                className="h-10 px-4 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] text-xs font-extrabold inline-flex items-center gap-2 transition-colors"
              >
                <Store className="w-4 h-4" />
                Lojas
              </button>
            ) : (
              <span />
            )}
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
              {currentLojaDistKm !== null
                ? `${formatStoreDistanceKm(currentLojaDistKm)} de você`
                : isCurrentFreteCalculating
                ? 'Calculando rota...'
                : 'Rota indisponível'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Cardápio da loja clicada */}
            <div className="lg:col-span-8">
              <div className="bg-white border border-[#FFD6BA] rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <StoreListLogo
                      src={resolveStoreImageUrl(currentLoja)}
                      alt={currentLoja.nome}
                      ativa={currentLoja.ativa}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#FF6A00]">
                        Cardápio · {currentLoja.categoria}
                      </p>
                      <h2 className="text-lg sm:text-xl font-bold text-neutral-900 truncate">
                        {currentLoja.nome}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold mt-0.5">
                        <span className="inline-flex items-center gap-1 text-[#FF6A00]">
                          <Star className="w-3.5 h-3.5 fill-[#FF6A00] text-[#FF6A00]" />
                          {getStoreRating(currentLoja.id)}
                        </span>
                        <span className="text-neutral-300">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <Clock className="w-3.5 h-3.5 text-emerald-600" />
                          {currentLoja.tempoEntrega}
                        </span>
                        <span className="text-neutral-300">·</span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold ${
                            isCurrentFreteCalculating
                              ? 'bg-neutral-50 border-neutral-200 text-neutral-600'
                              : tipoEntrega === 'RETIRADA' || taxaEntrega <= 0
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : foraAreaEntrega || currentLojaRouteError
                              ? 'bg-red-50 border-red-200 text-red-700'
                              : 'bg-[#FFF0E6] border-[#FFD6BA] text-[#FF6A00]'
                          }`}
                        >
                          <Bike className="w-3 h-3 shrink-0" />
                          {tipoEntrega === 'RETIRADA'
                            ? 'Retirada: Grátis'
                            : isCurrentFreteCalculating
                            ? 'Calculando frete...'
                            : currentLojaRouteError
                            ? 'Rota indisponível'
                            : foraAreaEntrega
                            ? 'Fora da área de entrega'
                            : taxaEntrega <= 0
                            ? 'Frete: GRÁTIS'
                            : `Frete: ${formatBRL(taxaEntrega)}`}
                        </span>
                        {localCurrentLojaFreight.freteGratisAcimaLabel &&
                          tipoEntrega !== 'RETIRADA' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold bg-emerald-50 border-emerald-200 text-emerald-700">
                              {localCurrentLojaFreight.freteGratisAcimaLabel}
                            </span>
                          )}
                        {isFarmaciaCategory(currentLoja.categoria) && (
                          <>
                            <span className="text-neutral-300">·</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold bg-blue-50 border-blue-200 text-blue-700">
                              Entrega com senha de confirmação
                            </span>
                          </>
                        )}
                        {isSupermercadoCategory(
                          currentLoja.categoria,
                          platformRules.categoriasLimitePeso
                        ) && (
                          <>
                            <span className="text-neutral-300">·</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-extrabold bg-[#FFF0E6] border-[#FFD6BA] text-[#FF6A00]">
                              <Scale className="w-3 h-3" />
                              {`Limite ${formatWeightKg(platformRules.limitePesoSupermercadoKg)} · Entregador BTMFood`}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
                      currentLoja.ativa
                        ? 'bg-emerald-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {currentLoja.ativa ? 'Loja aberta' : 'Loja fechada'}
                  </span>
                </div>

                {(() => {
                  const isDeliveryStore = isDeliveryCategory(currentLoja.categoria);
                  const activeMenuItems = currentLoja.cardapio.filter(
                    (it) => !it.pausado
                  );
                  const menuCategories = isDeliveryStore
                    ? Array.from(
                        new Set(
                          activeMenuItems
                            .map((it) => (it.categoriaCardapio || '').trim())
                            .filter(Boolean)
                        )
                      )
                    : [];
                  const activeMenuCat =
                    selectedMenuCategory !== 'Todos' &&
                    menuCategories.includes(selectedMenuCategory)
                      ? selectedMenuCategory
                      : 'Todos';
                  const displayedItems =
                    activeMenuCat === 'Todos'
                      ? activeMenuItems
                      : activeMenuItems.filter(
                          (it) =>
                            (it.categoriaCardapio || '').trim() === activeMenuCat
                        );
                  return (
                    <>
                      {menuCategories.length > 0 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                          {['Todos', ...menuCategories].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setSelectedMenuCategory(cat)}
                              className={`h-8 px-3 rounded-xl text-xs font-extrabold whitespace-nowrap border transition-colors ${
                                activeMenuCat === cat
                                  ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                  : 'bg-[#FFF8F3] text-neutral-700 border-[#FFD6BA] hover:border-[#FF6A00]'
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {displayedItems.map((item) => {
                      const qtd = cartEntries
                        .filter((c) => c.item.id === item.id)
                        .reduce((s, c) => s + c.qtd, 0);
                      const isClientMonta =
                        item.modoMontagem === 'CLIENTE_MONTA' &&
                        Array.isArray(item.opcoesMontagem) &&
                        item.opcoesMontagem.length > 0;
                      const thumbSrc = resolveProductImageUrl(item, currentLoja);
                      return (
                        <div
                          key={item.id}
                          className="bg-white border border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-3 flex items-stretch gap-3 transition-colors shadow-2xs"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedProductModal({ loja: currentLoja, item })
                            }
                            aria-label={`Ver detalhes de ${item.nome}`}
                            className="shrink-0 cursor-pointer text-left"
                          >
                            <MenuItemSquarePhoto src={thumbSrc} alt={item.nome} />
                          </button>

                          <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedProductModal({ loja: currentLoja, item })
                              }
                              className="text-left cursor-pointer"
                            >
                              <h4 className="font-bold text-sm text-neutral-900 leading-snug line-clamp-1">
                                {item.nome}
                              </h4>
                              <p className="text-xs text-neutral-500 line-clamp-2 mt-0.5 leading-relaxed">
                                {item.descricao}
                              </p>
                            </button>
                            <div>
                              <div className="flex flex-wrap items-center gap-1 mt-1">
                                {isDeliveryStore && item.categoriaCardapio ? (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-1.5 py-0.5 rounded-md">
                                    {item.categoriaCardapio}
                                  </span>
                                ) : null}
                                {item.pesoKg && item.pesoKg > 0 ? (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#FF6A00] bg-[#FFF0E6] border border-[#FFD6BA] px-1.5 py-0.5 rounded-md">
                                    <Scale className="w-2.5 h-2.5" />
                                    {formatWeightKg(item.pesoKg)}
                                  </span>
                                ) : null}
                                {isClientMonta && (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md">
                                    Você monta
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                              <div className="min-w-0">
                                <p className="font-mono-num font-bold text-sm text-[#FF6A00]">
                                  {formatBRL(item.preco)}
                                </p>
                                <p
                                  className={`text-[10px] font-extrabold truncate ${
                                    isCurrentFreteCalculating
                                      ? 'text-neutral-500'
                                      : tipoEntrega === 'RETIRADA' || taxaEntrega <= 0
                                      ? 'text-emerald-600'
                                      : foraAreaEntrega || currentLojaRouteError
                                      ? 'text-red-600'
                                      : 'text-neutral-600'
                                  }`}
                                >
                                  {tipoEntrega === 'RETIRADA'
                                    ? 'Retirada: Grátis'
                                    : isCurrentFreteCalculating
                                    ? 'Calculando frete...'
                                    : currentLojaRouteError
                                    ? 'Rota indisponível'
                                    : foraAreaEntrega
                                    ? 'Fora da área'
                                    : taxaEntrega <= 0
                                    ? 'Frete: GRÁTIS'
                                    : `Frete: ${formatBRL(taxaEntrega)}`}
                                </p>
                              </div>

                              {qtd > 0 ? (
                                <div className="flex items-center gap-1.5 bg-[#FFF0E6] rounded-xl p-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleChangeBaseItemQtd(item.id, -1)}
                                    className="w-7 h-7 rounded-lg bg-[#FF6A00] text-white flex items-center justify-center hover:bg-[#E55F00]"
                                    aria-label={`Remover ${item.nome}`}
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="w-5 text-center font-mono-num font-bold text-xs text-[#FF6A00]">
                                    {qtd}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleOpenAddMenuItem(item)}
                                    className="w-7 h-7 rounded-lg bg-[#FF6A00] flex items-center justify-center text-white hover:bg-[#E55F00]"
                                    aria-label={`Adicionar mais ${item.nome}`}
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={!isGuestMode && !currentLoja.ativa}
                                  onClick={() => handleOpenAddMenuItem(item)}
                                  className="h-8 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-40 whitespace-nowrap shrink-0"
                                >
                                  {isClientMonta ? 'Montar' : 'Adicionar'}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                    </>
                  );
                })()}
                </div>
            </div>

          {/* Right: Carrinho, Endereço e Pagamento */}
          <div
            id="cliente-checkout-panel"
            className="lg:col-span-4 bg-white border border-[#FFD6BA] rounded-2xl p-3.5 sm:p-5 space-y-4 sm:space-y-5 lg:sticky lg:top-20 shadow-xs min-w-0"
          >
            <div className="flex items-center justify-between border-b border-[#FFF0E6] pb-3">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#FF6A00]" />
                <h2 className="text-base font-bold text-[#FF6A00]">
                  Seu Pedido
                </h2>
              </div>
              <span className="text-xs font-mono-num font-bold text-[#FF6A00] bg-[#FFF0E6] px-2.5 py-1 rounded-lg">
                {cartEntries.reduce((a, b) => a + b.qtd, 0)} itens
              </span>
            </div>

            {activeCliente && (
              <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl px-3 py-2.5 flex items-center gap-2.5">
                <ClienteAvatar
                  src={activeCliente.fotoUrl}
                  name={activeCliente.nome}
                  alt={activeCliente.nome || 'Foto do cliente'}
                  size="md"
                  shape="circle"
                  ring="orange"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs sm:text-sm font-extrabold text-neutral-900 truncate">
                    Cliente: {activeCliente.nome}
                    {activeCliente.cpf ? ` (${activeCliente.cpf})` : ''}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                    <span
                      className={
                        activeClienteHasValidCpf
                          ? 'text-emerald-700'
                          : 'text-red-600'
                      }
                    >
                      {activeClienteHasValidCpf
                        ? `CPF verificado: ${activeCliente.cpf}`
                        : 'CPF obrigatório para pedir'}
                    </span>
                    <span className="text-neutral-600 truncate max-w-[180px]">
                      {activeCliente.email}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#FF6A00]">
                Como deseja receber?
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTipoEntrega('ENTREGA');
                    setWaitingDriverNotice(false);
                  }}
                  className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    tipoEntrega === 'ENTREGA'
                      ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                      : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]'
                  }`}
                >
                  <Bike className="w-4 h-4 shrink-0" />
                  Entrega
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTipoEntrega('RETIRADA');
                    setWaitingDriverNotice(false);
                  }}
                  className={`h-11 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    tipoEntrega === 'RETIRADA'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  <Store className="w-4 h-4 shrink-0" />
                  Retirar · GRÁTIS
                </button>
              </div>
            </div>

            {foraAreaEntrega && tipoEntrega === 'ENTREGA' && (
              <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-4 space-y-2">
                <div className="flex items-start gap-2.5 text-xs text-red-900">
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="font-bold leading-relaxed">
                    Fora da área de entrega (acima de {currentLojaMaxRadiusKm} km). Você pode retirar seu pedido no local com FRETE GRÁTIS.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTipoEntrega('RETIRADA');
                    setWaitingDriverNotice(false);
                  }}
                  className="w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
                >
                  RETIRAR NO LOCAL - FRETE GRÁTIS
                </button>
              </div>
            )}

            {!foraAreaEntrega && noDriversAvailable && tipoEntrega === 'ENTREGA' && (
              <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-amber-950">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="font-bold leading-relaxed">
                    Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco.
                  </p>
                </div>

                {waitingDriverNotice && (
                  <p className="text-[11px] font-bold text-amber-800 bg-white/80 border border-amber-200 rounded-xl px-3 py-2">
                    Procurando entregador próximo à loja... Assim que um entregador ficar online, liberaremos a entrega automaticamente.
                  </p>
                )}

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTipoEntrega('RETIRADA');
                      setWaitingDriverNotice(false);
                    }}
                    className="w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
                  >
                    RETIRAR NO LOCAL - FRETE GRÁTIS
                  </button>
                  <button
                    type="button"
                    disabled={busy || quoteLoading}
                    onClick={() => {
                      setWaitingDriverNotice(true);
                      setQuoteCheckTick((t) => t + 1);
                      void onRefresh();
                    }}
                    className="w-full h-10 px-3 rounded-xl bg-white border-2 border-[#FF6A00] text-[#FF6A00] hover:bg-[#FFF0E6] text-xs font-extrabold transition-colors"
                  >
                    AGUARDAR ENTREGADOR
                  </button>
                </div>
              </div>
            )}

            {tipoEntrega === 'ENTREGA' ? (
              <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                    Endereço de Entrega:
                  </span>
                  <button
                    type="button"
                    onClick={() => openEnderecosScreen()}
                    className="text-[11px] font-extrabold text-[#FF6A00] underline hover:text-[#E55F00] text-left cursor-pointer"
                  >
                    Trocar / Adicionar endereço
                  </button>
                </div>

                <div className="bg-white border border-[#FFE5D4] rounded-lg px-3 py-2.5 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-extrabold text-neutral-900">
                      {activeSavedAddress?.apelido || 'Endereço selecionado'}
                    </span>
                    <span className="text-neutral-400 font-bold">-</span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                        isEstradaDeChaoTravada
                          ? 'bg-red-100 text-red-900'
                          : estradaDeChaoDraft
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {isEstradaDeChaoTravada
                        ? 'Estrada de chão (TRAVADO)'
                        : estradaDeChaoDraft
                        ? 'Estrada de chão'
                        : 'Estrada pavimentada'}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-neutral-700 leading-snug break-words">
                    {customEndereco?.trim() ||
                      activeSavedAddress?.endereco ||
                      activeCliente?.enderecoPadrao ||
                      'Nenhum endereço selecionado'}
                  </p>
                </div>

                {savedAddresses.length > 1 && (
                  <div className="space-y-1.5 pt-1 border-t border-[#FFD6BA]/70">
                    <p className="text-[11px] font-bold text-neutral-600">
                      Seus endereços salvos (toque para trocar):
                    </p>
                    <div className="space-y-1.5">
                      {savedAddresses.map((addr) => {
                        const isSel = addr.id === (activeSavedAddress?.id ?? '');
                        const kind = detectAddressKind(addr);
                        return (
                          <button
                            key={addr.id}
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void handleSelectSavedAddress(addr, {
                                preserveFreight: true,
                              })
                            }
                            className={`w-full text-left px-2.5 py-2 rounded-lg border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isSel
                                ? 'bg-[#FFF0E6] border-[#FF6A00]'
                                : 'bg-white border-[#FFD6BA] hover:border-[#FF6A00]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-7 h-7 rounded-lg bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center shrink-0">
                                {kind === 'CASA' ? (
                                  <Home className="w-3.5 h-3.5" />
                                ) : kind === 'TRABALHO' ? (
                                  <Briefcase className="w-3.5 h-3.5" />
                                ) : (
                                  <MapPin className="w-3.5 h-3.5" />
                                )}
                              </span>
                              <div className="min-w-0">
                                <p className="font-extrabold text-neutral-900 text-xs truncate">
                                  {addr.apelido}
                                </p>
                                <p className="text-[11px] text-neutral-600 truncate">
                                  {addr.endereco}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                                addr.estradaDeChao
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {addr.estradaDeChao ? 'Estrada de chão' : 'Pavimentada'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {estradaDeChaoDraft && !bloqueadoClimaEstradaChao && serverQuote?.climaResumo && (
                  <p className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
                    <CloudRain className="w-3.5 h-3.5 shrink-0" />
                    <span>Previsão do tempo: {serverQuote.climaResumo}</span>
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 space-y-1">
                <p className="font-extrabold inline-flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-emerald-600 shrink-0" />
                  Retirar no local — FRETE GRÁTIS
                </p>
                <p className="text-emerald-800">
                  Endereço da loja: <strong>{currentLoja?.endereco}</strong>
                </p>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#FF6A00] inline-flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Cupom de Desconto (opcional)
              </label>
              <div className="flex gap-2 min-w-0">
                <input
                  type="text"
                  placeholder="Ex: BTMFOOD5, BTMFOOD10, FRETEGRATIS"
                  value={cupomInput}
                  onChange={(e) => setCupomInput(e.target.value.toUpperCase())}
                  className="flex-1 min-w-0 h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF0E6]/30 text-xs font-mono-num font-bold uppercase focus:outline-none focus:border-[#FF6A00]"
                />
                {appliedCupom ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedCupom('');
                      setCupomInput('');
                    }}
                    className="h-10 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold shrink-0"
                  >
                    Remover
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!cupomInput.trim()}
                    onClick={() => setAppliedCupom(cupomInput.trim().toUpperCase())}
                    className="h-10 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold disabled:opacity-40 shrink-0"
                  >
                    Aplicar
                  </button>
                )}
              </div>
              {serverQuote?.cupomMensagem && (
                <p
                  className={`text-[11px] font-bold ${
                    serverQuote.cupomValido ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {serverQuote.cupomMensagem}
                </p>
              )}
            </div>

            {bloqueadoClimaEstradaChao && (
              <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-start gap-2.5 text-xs text-red-900">
                  <CloudRain className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="font-extrabold leading-relaxed">
                    {serverQuote?.mensagemClima || HEAVY_RAIN_DIRT_ROAD_MSG}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openEnderecosScreen()}
                    className="w-full h-10 px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors"
                  >
                    Escolher endereço em Estrada pavimentada
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipoEntrega('RETIRADA')}
                    className="w-full h-10 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
                  >
                    RETIRAR NA LOJA - FRETE GRÁTIS
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#FF6A00]">
                Forma de Pagamento
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={!formasPagamentoAceitas.pix}
                  onClick={() => {
                    if (formasPagamentoAceitas.pix) setFormaPagamento('PIX');
                  }}
                  title={
                    formasPagamentoAceitas.pix
                      ? 'Pagar via Pix'
                      : 'Pix temporariamente indisponível'
                  }
                  className={`h-14 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-colors ${
                    formaPagamento === 'PIX' && formasPagamentoAceitas.pix
                      ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                      : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>Pix</span>
                  {!formasPagamentoAceitas.pix && (
                    <span className="text-[9px] leading-none">Indisponível</span>
                  )}
                </button>
                <button
                  type="button"
                  disabled={!formasPagamentoAceitas.cartao}
                  onClick={() => {
                    if (formasPagamentoAceitas.cartao) setFormaPagamento('CARTAO');
                  }}
                  title={
                    formasPagamentoAceitas.cartao
                      ? 'Pagar com Cartão'
                      : 'Cartão temporariamente indisponível'
                  }
                  className={`h-14 rounded-xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-colors ${
                    formaPagamento === 'CARTAO' && formasPagamentoAceitas.cartao
                      ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                      : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão</span>
                  {!formasPagamentoAceitas.cartao && (
                    <span className="text-[9px] leading-none">Indisponível</span>
                  )}
                </button>
                <button
                  type="button"
                  disabled={tipoEntrega !== 'RETIRADA'}
                  onClick={() => {
                    if (tipoEntrega === 'RETIRADA') {
                      setFormaPagamento('DINHEIRO');
                    }
                  }}
                  title={
                    tipoEntrega === 'RETIRADA'
                      ? 'Pagar em dinheiro ao retirar na loja'
                      : 'Dinheiro disponível apenas para retirada na loja'
                  }
                  className={`h-14 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-colors ${
                    formaPagamento === 'DINHEIRO' && tipoEntrega === 'RETIRADA'
                      ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                      : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3D1]'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <Banknote className="w-4 h-4" />
                  <span>Dinheiro</span>
                  {tipoEntrega !== 'RETIRADA' && (
                    <span className="text-[9px] leading-none">Só retirada</span>
                  )}
                </button>
              </div>

              {formaPagamento === 'CARTAO' && (
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3 space-y-3 text-xs">
                  {/* Linha superior: Meu cartão atual + botão + Adicionar novo cartão lado a lado */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-bold text-neutral-600 block">
                        Meu cartão atual:
                      </span>
                      <span className="text-xs font-extrabold text-neutral-900 truncate block">
                        {selectedCard
                          ? `${selectedCard.apelido ? `${selectedCard.apelido} · ` : ''}${selectedCard.brand} final ${selectedCard.last4}`
                          : 'Nenhum cartão salvo'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={toggleAddCardForm}
                      className="h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors"
                    >
                      {showAddCardForm ? 'Fechar' : '+ Adicionar novo cartão'}
                    </button>
                  </div>

                  {/* Cartões salvos em quadradinhos */}
                  {savedCardsLoading && savedCards.length === 0 && (
                    <div className="flex items-center gap-2 text-[11px] text-neutral-600 py-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF6A00]" />
                      <span>Carregando cartões salvos...</span>
                    </div>
                  )}
                  {savedCards.length > 0 && (
                    <div className="grid grid-cols-2 gap-2">
                      {savedCards.map((card) => {
                        const isSelected = selectedCard?.id === card.id;
                        const isDeleting = deletingCardId === card.id;
                        return (
                          <div
                            key={card.id}
                            className={`relative rounded-xl border-2 p-2.5 transition-all ${
                              isSelected
                                ? 'bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00] shadow-xs'
                                : 'bg-white border-[#FFD6BA] text-neutral-800 hover:border-[#FF6A00]/60'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCardId(card.id);
                                setOrderSelectedSavedCardId(card.id);
                              }}
                              className="w-full text-left pr-5"
                            >
                              <div className="flex items-center gap-1.5">
                                <CreditCard className="w-3.5 h-3.5 shrink-0" />
                                <span className="font-extrabold text-xs truncate">
                                  {card.brand} final {card.last4}
                                </span>
                              </div>
                              <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                                {card.apelido || card.holderName}
                                {card.expiry ? ` · Val ${card.expiry}` : ''}
                              </p>
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              aria-label={`Remover cartão ${card.brand} final ${card.last4}`}
                              onClick={() => void handleRemoveSavedCard(card.id)}
                              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-md text-neutral-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center disabled:opacity-50"
                            >
                              {isDeleting ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                <X className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Formulário para adicionar novo cartão */}
                  {showAddCardForm && (
                    <form
                      onSubmit={(e) => void handleSaveNewCard(e)}
                      className="bg-white border border-[#FFD6BA] rounded-xl p-3 space-y-2.5"
                    >
                      <p className="text-xs font-extrabold text-[#FF6A00]">
                        Cadastrar novo cartão (Mercado Pago)
                      </p>
                      <div className="space-y-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="Número do cartão"
                          value={cardForm.numero}
                          onChange={(e) =>
                            setCardForm((f) => ({
                              ...f,
                              numero: formatCardNumberInput(e.target.value),
                            }))
                          }
                          className="w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                        />
                        <input
                          type="text"
                          placeholder="Nome impresso no cartão"
                          value={cardForm.nome}
                          onChange={(e) =>
                            setCardForm((f) => ({
                              ...f,
                              nome: e.target.value.toUpperCase(),
                            }))
                          }
                          className="w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 uppercase focus:outline-none focus:border-[#FF6A00]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="Validade (MM/AA)"
                            value={cardForm.validade}
                            onChange={(e) =>
                              setCardForm((f) => ({
                                ...f,
                                validade: formatCardExpiryInput(e.target.value),
                              }))
                            }
                            className="w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                          />
                          <PasswordInput
                            inputMode="numeric"
                            maxLength={4}
                            placeholder="CVV"
                            value={cardForm.cvv}
                            onChange={(e) =>
                              setCardForm((f) => ({
                                ...f,
                                cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                              }))
                            }
                            className="w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                          />
                        </div>
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="CPF do titular"
                          value={cardForm.cpf}
                          onChange={(e) =>
                            setCardForm((f) => ({
                              ...f,
                              cpf: maskCpf(e.target.value),
                            }))
                          }
                          className="w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                        />
                        <input
                          type="text"
                          placeholder="Apelido do cartão (ex: Meu Nubank)"
                          value={cardForm.apelido}
                          onChange={(e) =>
                            setCardForm((f) => ({
                              ...f,
                              apelido: e.target.value,
                            }))
                          }
                          className="w-full h-10 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF8F3]/50 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>
                      {cardFormError && (
                        <p className="text-[11px] font-bold text-red-600">
                          {cardFormError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={savingNewCard}
                        className="w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 transition-colors"
                      >
                        {savingNewCard ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            SALVANDO NO MERCADO PAGO...
                          </>
                        ) : (
                          'SALVAR CARTÃO'
                        )}
                      </button>
                      <p className="text-[10px] text-neutral-500 text-center">
                        Número completo e CVV nunca ficam salvos no app — apenas o token seguro do Mercado Pago.
                      </p>
                    </form>
                  )}

                  {/* Seleção CRÉDITO ou DÉBITO */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCardMode('CREDITO')}
                      className={`h-11 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                        cardMode === 'CREDITO'
                          ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs'
                          : 'bg-white text-neutral-800 border-[#FFD6BA] hover:border-[#FF6A00]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 shrink-0" />
                      <span>CRÉDITO</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCardMode('DEBITO');
                        setParcelasCartao(1);
                      }}
                      className={`h-11 rounded-xl border-2 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all ${
                        cardMode === 'DEBITO'
                          ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-xs'
                          : 'bg-white text-neutral-800 border-[#FFD6BA] hover:border-[#FF6A00]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 shrink-0" />
                      <span>DÉBITO</span>
                    </button>
                  </div>

                  {/* Opções de parcelas conforme DÉBITO ou CRÉDITO (única escolha de parcelas, taxa embutida e oculta) */}
                  {cardMode === 'DEBITO' ? (
                    <div className="bg-white border-2 border-[#FF6A00] rounded-xl px-3 py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-extrabold text-neutral-900">
                          1x à vista no débito
                        </p>
                        <p className="text-[11px] font-mono-num text-neutral-600">
                          1x de {formatBRL(cardChargeBase)}
                        </p>
                      </div>
                      <span className="text-[11px] font-extrabold text-emerald-700 shrink-0">
                        À vista
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {cardInstallmentOptions.map((opt) => {
                        const isSelected = parcelasCartao === opt.parcelas;
                        return (
                          <button
                            key={opt.parcelas}
                            type="button"
                            onClick={() => setParcelasCartao(opt.parcelas)}
                            className={`w-full rounded-xl border-2 px-3 py-2.5 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#FFF0E6] border-[#FF6A00]'
                                : 'bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-neutral-900 font-mono-num">
                                {opt.parcelas === 1
                                  ? `1x de ${formatBRL(opt.valorParcela)}`
                                  : `${opt.parcelas}x de ${formatBRL(
                                      opt.valorParcela
                                    )} - Total ${formatBRL(opt.totalComJuros)}`}
                              </p>
                            </div>
                            {opt.parcelas === 1 && (
                              <span className="text-[11px] font-extrabold text-emerald-700 shrink-0">
                                À vista
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                </div>
              )}
            </div>

            <div className="border-t border-[#FFF0E6] pt-3 space-y-2 text-sm">
              {quoteError && (
                <div className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {quoteError}
                </div>
              )}

              {cartEntries.length === 0 ? (
                <div className="text-xs text-neutral-600 py-3 px-3 bg-[#FFF0E6]/60 border border-[#FFD6BA] rounded-xl space-y-1">
                  <p
                    className={`font-extrabold ${
                      isCurrentFreteCalculating
                        ? 'text-neutral-500'
                        : tipoEntrega === 'RETIRADA' || taxaEntrega <= 0
                        ? 'text-emerald-600'
                        : foraAreaEntrega || currentLojaRouteError
                        ? 'text-red-600'
                        : 'text-[#FF6A00]'
                    }`}
                  >
                    {tipoEntrega === 'RETIRADA'
                      ? 'Retirada: Grátis'
                      : isCurrentFreteCalculating
                      ? 'Calculando frete...'
                      : currentLojaRouteError
                      ? 'Rota indisponível'
                      : foraAreaEntrega
                      ? 'Fora da área de entrega'
                      : taxaEntrega <= 0
                      ? 'Frete: GRÁTIS'
                      : `Frete: ${formatBRL(taxaEntrega)}`}
                  </p>
                  {localCurrentLojaFreight.freteGratisAcimaLabel &&
                    tipoEntrega !== 'RETIRADA' && (
                      <p className="text-[11px] font-bold text-emerald-700">
                        {localCurrentLojaFreight.freteGratisAcimaLabel}
                      </p>
                    )}
                  <p>Escolha os itens do cardápio para calcular seu pedido.</p>
                </div>
              ) : (
                <>
                  {cartEntries.map((entry) => (
                    <div
                      key={entry.cartKey}
                      className="flex items-center justify-between gap-2 text-xs text-neutral-700"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-medium text-neutral-800 block truncate">
                          <strong className="font-mono-num text-[#FF6A00]">
                            {entry.qtd}x
                          </strong>{' '}
                          {entry.item.nome}
                        </span>
                        {entry.montagemEscolha && (
                          <span className="text-[10px] text-neutral-500 block truncate">
                            {entry.montagemEscolha}
                          </span>
                        )}
                        {entry.pesoUnitarioKg > 0 ? (
                          <span className="text-[10px] text-neutral-500 font-semibold">
                            {formatWeightKg(entry.pesoUnitarioKg * entry.qtd)}
                          </span>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleChangeEntryQtd(entry.cartKey, -1)}
                          aria-label={`Diminuir ${entry.item.nome}`}
                          className="w-6 h-6 rounded-md bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFE3D1]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleChangeEntryQtd(entry.cartKey, 1)}
                          aria-label={`Aumentar ${entry.item.nome}`}
                          className="w-6 h-6 rounded-md bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center hover:bg-[#FFE3D1]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <span className="font-mono-num font-semibold min-w-[60px] text-right">
                          {formatBRL(entry.precoUnitario * entry.qtd)}
                        </span>
                      </div>
                    </div>
                  ))}

                  {isSupermercadoCategory(
                    currentLoja?.categoria,
                    platformRules.categoriasLimitePeso
                  ) && (
                    <div
                      className={`rounded-xl p-3 border text-xs space-y-1.5 ${
                        pesoExcedido
                          ? 'bg-red-50 border-2 border-red-400 text-red-900'
                          : 'bg-[#FFF8F3] border-[#FFD6BA] text-neutral-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-extrabold">
                        <span className="inline-flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 shrink-0" />
                          Peso do pedido: {formatWeightKg(pesoTotalKg)}
                        </span>
                        <span className="font-mono-num">
                          {pesoLimiteKg
                            ? `Máx ${formatWeightKg(pesoLimiteKg)}`
                            : 'Sem limite'}
                        </span>
                      </div>
                      {pesoLimiteKg && pesoLimiteKg > 0 ? (
                        <div className="w-full h-2 rounded-full bg-white/80 overflow-hidden border border-black/10">
                          <div
                            className={`h-full transition-all ${
                              pesoExcedido ? 'bg-red-600' : 'bg-[#FF6A00]'
                            }`}
                            style={{
                              width: `${Math.min(
                                100,
                                Math.round((pesoTotalKg / pesoLimiteKg) * 100)
                              )}%`,
                            }}
                          />
                        </div>
                      ) : null}
                      <p className="text-[11px] font-semibold leading-snug">
                        {pesoExcedido ? (
                          <span className="font-extrabold text-red-700">
                            {pesoMensagem} Use o botão &ldquo;-&rdquo; acima para retirar item.
                          </span>
                        ) : (
                          pesoMensagem
                        )}
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between text-xs text-neutral-700 pt-2 border-t border-[#FFF0E6]">
                    <span>Subtotal</span>
                    <span className="font-mono-num font-semibold">
                      {formatBRL(subtotalEfetivo)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-neutral-700">
                    <span>
                      {tipoEntrega === 'RETIRADA'
                        ? 'Retirada no local'
                        : 'Frete'}
                    </span>
                    <span
                      className={`font-mono-num font-extrabold ${
                        isCurrentFreteCalculating
                          ? 'text-neutral-500'
                          : (foraAreaEntrega || currentLojaRouteError) &&
                            tipoEntrega === 'ENTREGA'
                          ? 'text-red-600'
                          : tipoEntrega === 'RETIRADA' || taxaEntrega <= 0
                          ? 'text-emerald-600'
                          : 'text-neutral-900'
                      }`}
                    >
                      {tipoEntrega === 'RETIRADA'
                        ? 'Retirada: Grátis'
                        : isCurrentFreteCalculating
                        ? 'Calculando frete...'
                        : currentLojaRouteError
                        ? 'Rota indisponível'
                        : foraAreaEntrega
                        ? 'Fora da área de entrega'
                        : taxaEntrega <= 0
                        ? 'GRÁTIS'
                        : formatBRL(taxaEntrega)}
                    </span>
                  </div>
                  {localCurrentLojaFreight.freteGratisAcimaLabel &&
                    tipoEntrega !== 'RETIRADA' && (
                      <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1">
                        {localCurrentLojaFreight.freteGratisAcimaLabel}
                      </div>
                    )}
                  {descontoCupom > 0 && (
                    <div className="flex justify-between text-xs font-bold text-emerald-700">
                      <span>Desconto do Cupom ({appliedCupom})</span>
                      <span className="font-mono-num">
                        -{formatBRL(descontoCupom)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-extrabold text-[#FF6A00] pt-1.5 border-t border-[#FFF0E6]">
                    <span>TOTAL A PAGAR</span>
                    <span className="font-mono-num text-[#FF6A00]">
                      {formaPagamento === 'CARTAO' &&
                      cardMode === 'CREDITO' &&
                      parcelasCartao > 1 &&
                      !usarCreditos
                        ? formatBRL(selectedCardInstallment.totalComJuros)
                        : formatBRL(totalExibidoCheckout)}
                    </span>
                  </div>

                  {/* Seu saldo BTM no Checkout */}
                  <div className="bg-[#FFF0E6]/75 border border-[#FFD6BA] rounded-xl p-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#FF6A00] inline-flex items-center gap-1.5">
                        <Wallet className="w-3.5 h-3.5" />
                        Seu saldo BTM
                      </span>
                      <div className="inline-flex items-center gap-1.5">
                        <strong className="font-mono-num text-[#FF6A00]">
                          {showBalance
                            ? formatBRL(clienteSaldoCreditos)
                            : 'R$ ••••••'}
                        </strong>
                        <button
                          type="button"
                          onClick={() => setShowBalance((v) => !v)}
                          aria-label={
                            showBalance ? 'Esconder saldo' : 'Mostrar saldo'
                          }
                          className="p-0.5 rounded-md hover:bg-[#FFD6BA]/60 text-[#FF6A00] transition-colors cursor-pointer"
                        >
                          {showBalance ? (
                            <Eye className="w-3.5 h-3.5" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      {!formasPagamentoAceitas.saldo ? (
                        <span className="text-[11px] text-neutral-500">
                          Uso de Saldo BTM temporariamente desativado.
                        </span>
                      ) : clienteSaldoCreditos > 0 ? (
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={usarCreditos}
                            onChange={(e) => setUsarCreditos(e.target.checked)}
                            className="w-4 h-4 accent-[#FF6A00] cursor-pointer"
                          />
                          <span className="text-neutral-800 font-bold">
                            Usar saldo BTM neste pedido
                          </span>
                        </label>
                      ) : (
                        <span className="text-[11px] text-neutral-500">
                          Sem saldo disponível.
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          resetAddBalanceModal();
                          setAddBalanceOpen(true);
                        }}
                        className="text-[11px] font-extrabold text-[#FF6A00] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        + Adicionar saldo
                      </button>
                    </div>
                    {creditoAplicadoEfetivo > 0 && (
                      <div className="space-y-1.5 pt-1.5 border-t border-[#FFD6BA]/70">
                        <div className="flex justify-between font-semibold text-neutral-700">
                          <span>Total</span>
                          <span className="font-mono-num">
                            {formatBRL(totalExibidoCheckout)}
                          </span>
                        </div>
                        <div className="flex justify-between font-bold text-emerald-700">
                          <span>Desconto do saldo BTM</span>
                          <span className="font-mono-num">
                            -{formatBRL(creditoAplicadoEfetivo)}
                          </span>
                        </div>
                        <div
                          className={`rounded-lg px-2.5 py-1.5 font-extrabold text-xs ${
                            valorRestantePagar <= 0
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                              : 'bg-white border border-[#FFD6BA] text-[#FF6A00]'
                          }`}
                        >
                          {valorRestantePagar <= 0
                            ? 'Resta R$ 0,00 para pagar'
                            : `Faltam ${formatBRL(
                                formaPagamento === 'CARTAO' &&
                                  cardMode === 'CREDITO' &&
                                  parcelasCartao > 1
                                  ? selectedCardInstallment.totalComJuros
                                  : valorRestantePagar
                              )} - Pagar com ${
                                formaPagamento === 'PIX'
                                  ? 'Pix'
                                  : formaPagamento === 'CARTAO'
                                  ? 'Cartão'
                                  : 'Dinheiro'
                              }`}
                        </div>
                      </div>
                    )}
                  </div>

                  {creditoAplicadoEfetivo > 0 && (
                    <div className="flex justify-between text-base font-extrabold text-[#FF6A00] pt-1">
                      <span>Valor a pagar agora</span>
                      <span className="font-mono-num text-[#FF6A00]">
                        {formatBRL(
                          formaPagamento === 'CARTAO' &&
                            cardMode === 'CREDITO' &&
                            parcelasCartao > 1 &&
                            valorRestantePagar > 0
                            ? selectedCardInstallment.totalComJuros
                            : valorRestantePagar
                        )}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>

            {(!activeClienteHasValidCpf ||
              !activeClienteHasVerifiedEmail ||
              checkoutCpfError) && (
              <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-3.5 space-y-2">
                <p className="text-xs font-extrabold text-red-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {!activeClienteHasValidCpf
                    ? 'CPF obrigatório para pedir'
                    : !activeClienteHasVerifiedEmail
                    ? 'Verifique seu email e clique no link para confirmar'
                    : checkoutCpfError}
                </p>
                <p className="text-[11px] text-red-600">
                  {!activeClienteHasValidCpf
                    ? 'Cadastre um CPF válido em "Meu Cadastro" para liberar o pedido.'
                    : !activeClienteHasVerifiedEmail
                    ? 'Abra o e-mail enviado pelo Firebase e clique no link de confirmação antes de finalizar o pedido.'
                    : pesoExcedido
                    ? 'Use o botão "-" ao lado dos itens no seu pedido para diminuir o peso.'
                    : 'Escolha retirar no local com frete grátis ou aguarde um entregador.'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {!activeClienteHasVerifiedEmail && activeCliente?.email && (
                    <button
                      type="button"
                      onClick={() =>
                        setPendingVerify({
                          email: activeCliente.email,
                          tipo: 'CLIENTE',
                          targetId: activeCliente.id,
                          nome: activeCliente.nome,
                        })
                      }
                      className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold cursor-pointer"
                    >
                      Confirmar E-mail Agora
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={openPerfilScreen}
                    className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold cursor-pointer"
                  >
                    Meu Cadastro
                  </button>
                </div>
              </div>
            )}

            <div className="sticky bottom-2 z-20 pt-1 space-y-1.5">
              <button
                type="button"
                disabled={submittingOrder || isCurrentFreteCalculating}
                onClick={() => void handleCheckout()}
                className="w-full min-h-[54px] py-3.5 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm sm:text-base font-extrabold tracking-wide leading-snug shadow-lg shadow-[#FF6A00]/30 transition-all cursor-pointer"
              >
                {submittingOrder
                  ? 'Finalizando pedido...'
                  : isCurrentFreteCalculating
                  ? 'Calculando frete...'
                  : usarCreditos &&
                    creditoAplicadoEfetivo > 0 &&
                    valorRestantePagar <= 0
                  ? 'FINALIZAR PEDIDO'
                  : usarCreditos &&
                    creditoAplicadoEfetivo > 0 &&
                    valorRestantePagar > 0
                  ? formaPagamento === 'PIX'
                    ? `PAGAR ${formatBRL(valorRestantePagar)} COM PIX`
                    : formaPagamento === 'CARTAO'
                    ? `PAGAR ${formatBRL(
                        cardMode === 'CREDITO' && parcelasCartao > 1
                          ? selectedCardInstallment.totalComJuros
                          : valorRestantePagar
                      )} COM CARTÃO`
                    : 'FINALIZAR PEDIDO'
                  : formaPagamento === 'PIX'
                  ? `PAGAR ${formatBRL(totalExibidoCheckout)} COM PIX`
                  : formaPagamento === 'CARTAO'
                  ? `PAGAR ${formatBRL(
                      cardMode === 'CREDITO' && parcelasCartao > 1
                        ? selectedCardInstallment.totalComJuros
                        : totalExibidoCheckout
                    )} COM CARTÃO`
                  : 'FINALIZAR PEDIDO'}
              </button>
              {usarCreditos && creditoAplicadoEfetivo > 0 && (
                <p className="text-[11px] leading-snug text-center font-semibold text-neutral-600 px-2">
                  {valorRestantePagar <= 0
                    ? `Você vai usar ${formatBRL(
                        creditoAplicadoEfetivo
                      )} do seu saldo BTM. Seu saldo ficará ${formatBRL(
                        saldoRestanteAposPedido
                      )} após o pedido.`
                    : `${formatBRL(
                        creditoAplicadoEfetivo
                      )} será pago com seu saldo BTM. Seu saldo ficará ${formatBRL(
                        saldoRestanteAposPedido
                      )} após o pedido.`}
                </p>
              )}
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Modal de Pagamento Seguro (PIX Automático e Cartão dentro do app) */}
      {orderPaymentModal && (() => {
        const modalCardInstallment =
          orderPaymentModal.cardMode === 'CREDITO'
            ? computeCardInstallmentDetails(
                orderPaymentModal.valor,
                orderPaymentModal.parcelas,
                platformRules.valorMinParcelamentoCartao
              )
            : computeCardInstallmentDetails(
                orderPaymentModal.valor,
                1,
                platformRules.valorMinParcelamentoCartao
              );
        const modalDisplayValor =
          orderPaymentModal.tab === 'CARTAO' &&
          orderPaymentModal.cardMode === 'CREDITO' &&
          modalCardInstallment.parcelas > 1
            ? modalCardInstallment.totalComJuros
            : orderPaymentModal.valor;

        return (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
              {showBackButtons && (
                <button
                  type="button"
                  onClick={() => setOrderPaymentModal(null)}
                  className="h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Fechar
                </button>
              )}
              <div className="text-center min-w-0">
                <h3 className="text-sm font-extrabold leading-tight truncate">
                  Pagamento Seguro
                </h3>
                <p className="text-[11px] text-white/85 truncate">
                  Pedido #{orderPaymentModal.pedidoId} · {orderPaymentModal.lojaNome}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOrderPaymentModal(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Fechar pagamento"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
              {orderPaymentModal.approved ? (
                <div className="py-4 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-extrabold text-emerald-700">
                      Pagamento Aprovado!
                    </p>
                    <p className="text-xs text-neutral-600">
                      Confirmamos seu pagamento de{' '}
                      <strong className="font-mono-num text-neutral-900">
                        {formatBRL(modalDisplayValor)}
                      </strong>
                      . Seu pedido #{orderPaymentModal.pedidoId} já foi enviado para{' '}
                      <strong>{orderPaymentModal.lojaNome}</strong>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOrderPaymentModal(null)}
                    className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold uppercase tracking-wide cursor-pointer"
                  >
                    Acompanhar meu pedido
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-center space-y-1">
                    <p className="text-xs font-semibold text-neutral-500">
                      Valor do pedido #{orderPaymentModal.pedidoId}
                    </p>
                    <p className="text-3xl font-extrabold font-mono-num text-[#FF6A00]">
                      {formatBRL(modalDisplayValor)}
                    </p>
                  </div>

                  {/* Troca rápida entre PIX Automático e Cartão dentro do app */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={orderPaymentModal.loading}
                      onClick={() => {
                        setOrderPaymentModal((prev) =>
                          prev ? { ...prev, tab: 'PIX', error: null } : prev
                        );
                        if (
                          !orderPaymentModal.payment ||
                          orderPaymentModal.payment.metodo !== 'PIX' ||
                          orderPaymentModal.payment.status !== 'PENDENTE' ||
                          !orderPaymentModal.payment.qrCode
                        ) {
                          void generateOrderPix(orderPaymentModal.pedidoId);
                        }
                      }}
                      className={`h-10 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        orderPaymentModal.tab === 'PIX'
                          ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                          : 'bg-white border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]'
                      }`}
                    >
                      <QrCode className="w-4 h-4" />
                      PIX Automático
                    </button>
                    <button
                      type="button"
                      disabled={orderPaymentModal.loading}
                      onClick={() =>
                        setOrderPaymentModal((prev) =>
                          prev ? { ...prev, tab: 'CARTAO', error: null } : prev
                        )
                      }
                      className={`h-10 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        orderPaymentModal.tab === 'CARTAO'
                          ? 'bg-[#FF6A00] border-[#FF6A00] text-white'
                          : 'bg-white border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      Cartão
                    </button>
                  </div>

                  {orderPaymentModal.error && (
                    <div className="rounded-xl bg-red-50 border-2 border-red-300 px-3.5 py-2.5 text-xs text-red-800 space-y-2">
                      <p className="font-extrabold flex items-center gap-1.5 text-red-700">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        {orderPaymentModal.error
                          .toLowerCase()
                          .includes('recusad')
                          ? 'Pagamento recusado'
                          : 'Atenção no pagamento'}
                      </p>
                      <p className="font-semibold leading-snug">
                        {orderPaymentModal.error}
                      </p>
                      {orderPaymentModal.tab === 'CARTAO' && (
                        <button
                          type="button"
                          disabled={orderPaymentModal.loading}
                          onClick={() =>
                            void generateOrderPix(orderPaymentModal.pedidoId)
                          }
                          className="w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-[11px] font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          Pagar este pedido com PIX agora
                        </button>
                      )}
                    </div>
                  )}

                  {orderPaymentModal.tab === 'PIX' ? (
                    <div className="space-y-3">
                      {orderPaymentModal.loading &&
                      (!orderPaymentModal.payment ||
                        orderPaymentModal.payment.metodo !== 'PIX') ? (
                        <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-8 flex flex-col items-center gap-3 text-center">
                          <Loader2 className="w-8 h-8 text-[#FF6A00] animate-spin" />
                          <p className="text-xs font-bold text-[#FF6A00]">
                            Gerando QR Code PIX...
                          </p>
                        </div>
                      ) : orderPaymentModal.payment &&
                        orderPaymentModal.payment.metodo === 'PIX' &&
                        (orderPaymentModal.payment.qrCode ||
                          orderPaymentModal.payment.qrCodeBase64) ? (
                        <>
                          <div className="bg-[#FFF0E6] border border-[#FFD6BA] rounded-2xl p-4 flex flex-col items-center gap-3">
                            <div className="bg-white p-3 rounded-2xl border border-[#FFD6BA] shadow-xs">
                              {orderPaymentModal.payment.qrCodeBase64 ? (
                                <img
                                  src={`data:image/png;base64,${orderPaymentModal.payment.qrCodeBase64}`}
                                  alt="QR Code PIX"
                                  className="w-48 h-48 object-contain"
                                />
                              ) : (
                                <QRCodeSVG
                                  value={orderPaymentModal.payment.qrCode || ''}
                                  size={192}
                                  level="M"
                                  fgColor="#111111"
                                  bgColor="#FFFFFF"
                                />
                              )}
                            </div>
                            <div className="w-full grid grid-cols-2 gap-2 rounded-xl bg-white border border-[#FFD6BA] px-3 py-2 text-xs">
                              <div>
                                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                                  Valor
                                </span>
                                <span className="font-extrabold text-[#FF6A00] font-mono-num">
                                  {formatBRL(
                                    orderPaymentModal.payment.valor || orderPaymentModal.valor
                                  )}
                                </span>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                                  Quem recebe
                                </span>
                                <span className="font-extrabold text-neutral-900 break-words">
                                  {orderPaymentModal.payment.receiverName || 'BTMFood'}
                                </span>
                              </div>
                            </div>
                            <p className="text-[11px] font-semibold text-neutral-700 text-center">
                              Escaneie o QR Code ou copie o código abaixo no app do seu banco. Assim que o pagamento for confirmado, o pedido muda sozinho para{' '}
                              <strong className="text-emerald-700">
                                Pagamento Aprovado
                              </strong>
                              .
                            </p>
                          </div>

                          {orderPaymentModal.payment.qrCode && (
                            <div className="space-y-1.5">
                              <label className="text-xs font-extrabold text-[#FF6A00] block">
                                PIX Copia e Cola
                              </label>
                              <code className="block text-[10px] font-mono-num text-neutral-700 break-all bg-neutral-50 border border-[#FFD6BA] p-2.5 rounded-xl max-h-20 overflow-y-auto">
                                {orderPaymentModal.payment.qrCode}
                              </code>
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCopyPixCode(
                                    orderPaymentModal.payment?.qrCode || ''
                                  )
                                }
                                className="w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                {copiedCode ? (
                                  <>
                                    <Check className="w-4 h-4" />
                                    Código PIX copiado!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-4 h-4" />
                                    Copiar PIX Copia e Cola
                                  </>
                                )}
                              </button>
                            </div>
                          )}

                          {orderPaymentModal.payment.status === 'RECUSADO' ||
                          orderPaymentModal.payment.status === 'CANCELADO' ? (
                            <div className="flex items-center justify-center gap-2 text-xs font-bold text-red-800 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 text-center">
                              <AlertCircle className="w-4 h-4 shrink-0" />
                              <span>
                                {orderPaymentModal.payment.rejectionMessage ||
                                  'Este código PIX expirou ou foi cancelado. Gere um novo PIX para pagar.'}
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                              <Clock className="w-4 h-4 shrink-0 animate-pulse" />
                              <span>
                                Aguardando confirmação do pagamento...
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 gap-2">
                            {orderPaymentModal.payment.status !== 'RECUSADO' &&
                              orderPaymentModal.payment.status !== 'CANCELADO' && (
                                <button
                                  type="button"
                                  disabled={orderPaymentModal.loading}
                                  onClick={() =>
                                    void syncOrderPaymentStatus(
                                      orderPaymentModal.pedidoId,
                                      true
                                    )
                                  }
                                  className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide disabled:opacity-50 cursor-pointer"
                                >
                                  {orderPaymentModal.loading
                                    ? 'Verificando pagamento...'
                                    : 'Verificar pagamento agora'}
                                </button>
                              )}
                            {(orderPaymentModal.payment.status === 'RECUSADO' ||
                              orderPaymentModal.payment.status ===
                                'CANCELADO') && (
                              <button
                                type="button"
                                disabled={orderPaymentModal.loading}
                                onClick={() =>
                                  void generateOrderPix(
                                    orderPaymentModal.pedidoId
                                  )
                                }
                                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide disabled:opacity-50 cursor-pointer"
                              >
                                {orderPaymentModal.loading
                                  ? 'Gerando novo PIX...'
                                  : 'Gerar novo PIX'}
                              </button>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="space-y-3 text-center">
                          <p className="text-xs text-neutral-600">
                            Não foi possível carregar o QR Code PIX agora.
                          </p>
                          <button
                            type="button"
                            disabled={orderPaymentModal.loading}
                            onClick={() =>
                              void generateOrderPix(orderPaymentModal.pedidoId)
                            }
                            className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold uppercase tracking-wide disabled:opacity-50 cursor-pointer"
                          >
                            Tentar gerar PIX novamente
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => void handleSubmitOrderCardPayment(e)}
                      className="space-y-3"
                    >
                      {orderPaymentModal.payment?.metodo === 'CARTAO' &&
                        orderPaymentModal.payment.status === 'PENDENTE' && (
                          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2 text-xs text-amber-900">
                            <p className="font-extrabold flex items-center gap-1.5">
                              <Clock className="w-4 h-4 shrink-0 animate-pulse" />
                              Pagamento em análise no Mercado Pago...
                            </p>
                            <p className="text-[11px] leading-snug">
                              Seu pedido ainda não foi aprovado nem enviado à loja. Aguarde a confirmação automática ou escolha pagar com PIX.
                            </p>
                            <button
                              type="button"
                              disabled={orderPaymentModal.loading}
                              onClick={() =>
                                void syncOrderPaymentStatus(
                                  orderPaymentModal.pedidoId,
                                  true
                                )
                              }
                              className="w-full h-9 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer"
                            >
                              Verificar status agora
                            </button>
                          </div>
                        )}

                      {/* Resumo fixo da modalidade e parcela já escolhida na sacola (sem segunda lista de parcelas) */}
                      <div className="rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-[#FF6A00]">
                          {orderPaymentModal.cardMode === 'DEBITO'
                            ? 'Cartão de Débito'
                            : 'Cartão de Crédito'}
                        </span>
                        <span className="font-extrabold text-neutral-900 font-mono-num">
                          {modalCardInstallment.parcelas <= 1
                            ? `1x de ${formatBRL(modalCardInstallment.valorParcela)}`
                            : `${modalCardInstallment.parcelas}x de ${formatBRL(
                                modalCardInstallment.valorParcela
                              )} - Total ${formatBRL(modalCardInstallment.totalComJuros)}`}
                        </span>
                      </div>

                      {savedCards.length > 0 && !orderUseNewCard ? (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-extrabold text-neutral-800">
                              Escolha um cartão salvo
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setOrderUseNewCard(true);
                                setOrderSavedCardCvv('');
                                setOrderPaymentModal((prev) =>
                                  prev ? { ...prev, error: null } : prev
                                );
                              }}
                              className="text-xs font-extrabold text-[#FF6A00] hover:underline cursor-pointer"
                            >
                              + Usar outro cartão
                            </button>
                          </div>

                          <div className="space-y-2">
                            {savedCards.map((card) => {
                              const activeSavedId =
                                orderSelectedSavedCardId ??
                                selectedCard?.id ??
                                savedCards[0]?.id;
                              const isChosen = activeSavedId === card.id;
                              return (
                                <button
                                  key={card.id}
                                  type="button"
                                  onClick={() => {
                                    setOrderSelectedSavedCardId(card.id);
                                    setOrderSavedCardCvv('');
                                  }}
                                  className={`w-full rounded-xl border-2 px-3 py-2.5 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                    isChosen
                                      ? 'bg-[#FFF0E6] border-[#FF6A00]'
                                      : 'bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <CreditCard className="w-4 h-4 text-[#FF6A00] shrink-0" />
                                    <div className="min-w-0">
                                      <p className="text-xs font-extrabold text-neutral-900 truncate">
                                        {card.brand} •••• {card.last4}
                                      </p>
                                      <p className="text-[11px] text-neutral-600 truncate">
                                        {card.apelido ? `${card.apelido} · ` : ''}
                                        {card.holderName}
                                        {card.expiry ? ` · Val ${card.expiry}` : ''}
                                      </p>
                                    </div>
                                  </div>
                                  {isChosen && (
                                    <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 space-y-1.5">
                            <label className="block text-xs font-extrabold text-neutral-800">
                              Código de segurança (CVV)
                            </label>
                            <PasswordInput
                              inputMode="numeric"
                              maxLength={4}
                              value={orderSavedCardCvv}
                              onChange={(e) =>
                                setOrderSavedCardCvv(
                                  e.target.value.replace(/\D/g, '').slice(0, 4)
                                )
                              }
                              placeholder="Digite apenas o CVV (3 ou 4 dígitos)"
                              required
                              className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                            />
                            <p className="text-[10px] text-neutral-500">
                              Não precisa digitar número, validade nem nome novamente.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          {savedCards.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setOrderUseNewCard(false);
                                setOrderSavedCardCvv('');
                                setOrderPaymentModal((prev) =>
                                  prev ? { ...prev, error: null } : prev
                                );
                              }}
                              className="text-xs font-extrabold text-[#FF6A00] hover:underline inline-flex items-center gap-1 cursor-pointer"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              Voltar para cartões salvos
                            </button>
                          )}
                          <input
                            type="text"
                            inputMode="numeric"
                            value={orderCardForm.numero}
                            onChange={(e) =>
                              setOrderCardForm((prev) => ({
                                ...prev,
                                numero: formatCardNumberInput(e.target.value),
                              }))
                            }
                            placeholder="Número do cartão"
                            required
                            className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                          />
                          <input
                            type="text"
                            value={orderCardForm.nome}
                            onChange={(e) =>
                              setOrderCardForm((prev) => ({
                                ...prev,
                                nome: e.target.value.toUpperCase(),
                              }))
                            }
                            placeholder="Nome impresso no cartão"
                            required
                            className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-bold uppercase"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              inputMode="numeric"
                              value={orderCardForm.validade}
                              onChange={(e) =>
                                setOrderCardForm((prev) => ({
                                  ...prev,
                                  validade: formatCardExpiryInput(e.target.value),
                                }))
                              }
                              placeholder="Validade (MM/AA)"
                              required
                              className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                            />
                            <PasswordInput
                              inputMode="numeric"
                              maxLength={4}
                              value={orderCardForm.cvv}
                              onChange={(e) =>
                                setOrderCardForm((prev) => ({
                                  ...prev,
                                  cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                                }))
                              }
                              placeholder="CVV"
                              required
                              className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                            />
                          </div>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={orderCardForm.cpf}
                            onChange={(e) =>
                              setOrderCardForm((prev) => ({
                                ...prev,
                                cpf: maskCpf(e.target.value),
                              }))
                            }
                            placeholder="CPF do titular do cartão"
                            required
                            className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                          />
                          <label className="flex items-center gap-2.5 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3 py-2.5 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={saveCardForFuture}
                              onChange={(e) =>
                                setSaveCardForFuture(e.target.checked)
                              }
                              className="w-4 h-4 accent-[#FF6A00] rounded"
                            />
                            <span className="text-xs font-bold text-neutral-800">
                              Salvar cartão para próximas compras
                            </span>
                          </label>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={orderPaymentModal.loading}
                        className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                      >
                        {orderPaymentModal.loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Processando pagamento...
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 shrink-0" />
                            PAGAR {formatBRL(modalDisplayValor)} NO CARTÃO
                          </>
                        )}
                      </button>

                      <p className="text-[10px] text-neutral-500 text-center">
                        Pagamento criptografado e seguro dentro do app.
                      </p>
                    </form>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
        );
      })()}

      {/* Modal "Cliente Monta" */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white/85">Monte seu pedido</p>
                <h3 className="text-sm sm:text-base font-extrabold truncate">{customizingItem.nome}</h3>
              </div>
              <button
                type="button"
                onClick={() => setCustomizingItem(null)}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
              <p className="text-xs text-neutral-600">
                Valor base: <strong className="text-[#FF6A00]">{formatBRL(customizingItem.preco)}</strong>. Selecione os acompanhamentos/ingredientes desejados:
              </p>

              <div className="space-y-2">
                {(customizingItem.opcoesMontagem ?? []).map((opt) => {
                  const checked = selectedOptionIds.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#FFF0E6] border-[#FF6A00]'
                          : 'bg-white border-[#FFD6BA] hover:bg-[#FFF8F3]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedOptionIds((prev) => [...prev, opt.id]);
                            } else {
                              setSelectedOptionIds((prev) =>
                                prev.filter((id) => id !== opt.id)
                              );
                            }
                          }}
                          className="w-4 h-4 accent-[#FF6A00]"
                        />
                        <span className="text-xs font-bold text-neutral-800 truncate">
                          {opt.nome}
                        </span>
                      </div>
                      <span className="font-mono-num text-xs font-extrabold text-[#FF6A00] shrink-0">
                        {opt.precoAdicional > 0
                          ? `+${formatBRL(opt.precoAdicional)}`
                          : 'Incluso'}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-700 block">
                  Observação opcional
                </label>
                <input
                  type="text"
                  placeholder="Ex: Sem cebola, bem passado..."
                  value={customObs}
                  onChange={(e) => setCustomObs(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-xs"
                />
              </div>

              <div className="rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] px-3.5 py-2.5 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-neutral-600">Produto</span>
                  <span className="font-mono-num font-bold text-neutral-900">
                    {formatBRL(
                      (Number(customizingItem.preco) || 0) +
                        (customizingItem.opcoesMontagem ?? [])
                          .filter((o) => selectedOptionIds.includes(o.id))
                          .reduce((s, o) => s + (Number(o.precoAdicional) || 0), 0)
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-neutral-600">
                    {tipoEntrega === 'RETIRADA' ? 'Retirada' : 'Frete'}
                  </span>
                  <span
                    className={`font-mono-num font-extrabold ${
                      tipoEntrega === 'RETIRADA' || taxaEntrega <= 0
                        ? 'text-emerald-600'
                        : foraAreaEntrega
                        ? 'text-red-600'
                        : 'text-neutral-900'
                    }`}
                  >
                    {tipoEntrega === 'RETIRADA'
                      ? 'Retirada: Grátis'
                      : foraAreaEntrega
                      ? 'Fora da área'
                      : taxaEntrega <= 0
                      ? 'GRÁTIS'
                      : formatBRL(taxaEntrega)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmCustomize}
                className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer"
              >
                Adicionar ao Carrinho ·{' '}
                {formatBRL(
                  (Number(customizingItem.preco) || 0) +
                    (customizingItem.opcoesMontagem ?? [])
                      .filter((o) => selectedOptionIds.includes(o.id))
                      .reduce((s, o) => s + (Number(o.precoAdicional) || 0), 0)
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Adicionar Saldo BTMFood (Somente Pagamento Real PIX/Cartão ou Cartão Presente BTM) */}
      {addBalanceOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
          <div className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card">
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Wallet className="w-5 h-5 shrink-0" />
                <h3 className="text-sm sm:text-base font-extrabold truncate">
                  Adicionar Saldo BTMFood
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetAddBalanceModal();
                  setAddBalanceOpen(false);
                }}
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
              {topUpStep === 'SELECT' && (
                <>
                  {/* FORMA 1 — PAGAR COM PIX */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-[#FF6A00] inline-flex items-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 shrink-0" />
                        Pagar com PIX
                      </p>
                      <span className="text-[11px] font-bold text-neutral-500">
                        Saldo atual:{' '}
                        <strong className="text-emerald-700 font-mono-num">
                          {formatBRL(clienteSaldoCreditos)}
                        </strong>
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold text-neutral-600 mb-1.5">
                        Escolha o valor:
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {(['20', '50', '100'] as const).map((val) => {
                          const active = !topUpCustomMode && addBalanceValue === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => {
                                setTopUpCustomMode(false);
                                setAddBalanceValue(val);
                                setTopUpError(null);
                              }}
                              className={`h-10 rounded-xl border text-xs font-extrabold transition-colors ${
                                active
                                  ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                  : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA] hover:bg-[#FFE3CE]'
                              }`}
                            >
                              R$ {val}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => {
                            setTopUpCustomMode(true);
                            setTopUpError(null);
                          }}
                          className={`h-10 rounded-xl border text-[11px] font-extrabold transition-colors px-1 ${
                            topUpCustomMode
                              ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                              : 'bg-white text-neutral-700 border-[#FFD6BA] hover:bg-[#FFF8F2]'
                          }`}
                        >
                          Outro valor
                        </button>
                      </div>
                    </div>

                    {topUpCustomMode && (
                      <div>
                        <input
                          type="number"
                          step="0.01"
                          min="1"
                          max="5000"
                          value={addBalanceValue}
                          onChange={(e) => {
                            setAddBalanceValue(e.target.value);
                            setTopUpError(null);
                          }}
                          placeholder="Digite o valor em R$ (ex: 35,00)"
                          className="w-full h-11 px-3 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none bg-white text-sm font-mono-num font-bold"
                        />
                      </div>
                    )}

                    {topUpError && (
                      <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                        {topUpError}
                      </div>
                    )}

                    {topUpSuccessMsg && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-700">
                        {topUpSuccessMsg}
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={addBalanceBusy || parsedTopUpAmount < 1}
                      onClick={() => void handleStartPaidTopUp()}
                      className="w-full min-h-13 px-4 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide shadow-md shadow-[#FF6A00]/20 disabled:opacity-50 inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <QrCode className="w-5 h-5 shrink-0" />
                      <span>
                        {addBalanceBusy
                          ? 'Preparando PIX...'
                          : `PAGAR ${formatBRL(parsedTopUpAmount)} COM PIX`}
                      </span>
                    </button>
                    <p className="text-[11px] text-neutral-500 text-center">
                      O saldo só entra na sua conta após o pagamento PIX ser aprovado.
                    </p>
                  </div>

                  {/* DIVISOR */}
                  <div className="relative flex items-center py-1">
                    <div className="flex-1 border-t border-[#FFD6BA]" />
                    <span className="px-3 text-[11px] font-extrabold uppercase text-neutral-400">
                      ou
                    </span>
                    <div className="flex-1 border-t border-[#FFD6BA]" />
                  </div>

                  {/* FORMA 2 — CARTÃO PRESENTE BTM (CÓDIGO DE 9 DÍGITOS) */}
                  <form
                    onSubmit={(e) => void handleRedeemGiftCode(e)}
                    className="rounded-2xl border-2 border-[#FFD6BA] bg-[#FFF8F2] p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-[#FF6A00] shrink-0" />
                      <p className="text-xs sm:text-sm font-extrabold text-neutral-900">
                        Tem um cartão presente?
                      </p>
                    </div>
                    <p className="text-[11px] text-neutral-600">
                      Digite o código de 9 dígitos do seu Cartão Presente BTM (ex: BTM4X7K2P).
                    </p>
                    <input
                      type="text"
                      maxLength={9}
                      value={giftCodeInput}
                      onChange={(e) => {
                        const clean = e.target.value
                          .toUpperCase()
                          .replace(/[^A-Z0-9]/g, '')
                          .slice(0, 9);
                        setGiftCodeInput(clean);
                        setGiftCodeError(null);
                        setGiftCodeSuccess(null);
                      }}
                      placeholder="BTM4X7K2P"
                      className="w-full h-12 px-3 rounded-xl border-2 border-[#FFD6BA] focus:border-[#FF6A00] focus:outline-none bg-white text-center text-base font-mono-num font-extrabold tracking-[0.28em] uppercase text-neutral-900"
                    />

                    {giftCodeError && (
                      <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-extrabold text-red-700 text-center">
                        {giftCodeError}
                      </div>
                    )}

                    {giftCodeSuccess && (
                      <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-extrabold text-emerald-700 text-center">
                        {giftCodeSuccess}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={giftCodeBusy || giftCodeInput.length < 9}
                      className="w-full h-11 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-extrabold uppercase tracking-wide disabled:opacity-50"
                    >
                      {giftCodeBusy ? 'Validando código...' : 'RESGATAR CÓDIGO'}
                    </button>
                  </form>
                </>
              )}

              {/* ETAPA 2A — PIX MERCADO PAGO OFICIAL (MODO TESTE / MODO REAL) */}
              {topUpStep === 'PIX' && pendingTopUpPix && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    {showBackButtons ? (
                      <button
                        type="button"
                        onClick={() => {
                          setTopUpStep('SELECT');
                          setPendingTopUpPix(null);
                          setTopUpError(null);
                        }}
                        className="h-8 px-2.5 rounded-lg bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Voltar
                      </button>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                        PIX
                      </span>
                      <span className="text-sm font-extrabold text-[#FF6A00] font-mono-num">
                        {formatBRL(pendingTopUpPix.valor)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#FFD6BA] bg-[#FFF8F2] p-4 flex flex-col items-center gap-3">
                    <p className="text-xs font-extrabold text-neutral-800 text-center">
                      QR Code PIX
                    </p>
                    <div className="bg-white p-3 rounded-2xl border border-[#FFD6BA] shadow-xs flex items-center justify-center">
                      {pendingTopUpPix.qrCodeBase64 &&
                      /^[A-Za-z0-9+/=\s]+$/.test(pendingTopUpPix.qrCodeBase64) ? (
                        <img
                          src={`data:image/png;base64,${pendingTopUpPix.qrCodeBase64.replace(/\s+/g, '')}`}
                          alt="QR Code PIX"
                          className="w-44 h-44 object-contain"
                        />
                      ) : pendingTopUpPix.qrCode ? (
                        <QRCodeSVG value={pendingTopUpPix.qrCode} size={176} />
                      ) : (
                        <p className="text-xs text-neutral-500 p-4 text-center">
                          QR Code indisponível
                        </p>
                      )}
                    </div>
                    <div className="w-full grid grid-cols-2 gap-2 rounded-xl bg-white border border-[#FFD6BA] px-3 py-2 text-xs">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                          Valor
                        </span>
                        <span className="font-extrabold text-[#FF6A00] font-mono-num">
                          {formatBRL(pendingTopUpPix.valor)}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-neutral-500 block">
                          Quem recebe
                        </span>
                        <span className="font-extrabold text-neutral-900 break-words">
                          {pendingTopUpPix.receiverName || 'BTMFood'}
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-neutral-600 text-center">
                      Pagamento #{pendingTopUpPix.mpPaymentId}
                    </p>
                    <div className="w-full rounded-xl bg-white border border-[#FFD6BA] px-3 py-2 text-[11px] font-bold text-neutral-700 text-center">
                      Aguardando pagamento... Assim que o pagamento for aprovado, o saldo entra sozinho na sua conta.
                    </div>
                  </div>

                  {pendingTopUpPix.qrCode && (
                    <div className="rounded-xl border border-[#FFD6BA] bg-white p-3 space-y-2">
                      <p className="text-[10px] font-extrabold uppercase text-neutral-500">
                        PIX Copia e Cola
                      </p>
                      <code className="block text-[10px] font-mono-num text-neutral-600 break-all bg-neutral-50 p-2 rounded-lg max-h-16 overflow-y-auto">
                        {pendingTopUpPix.qrCode}
                      </code>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(pendingTopUpPix.qrCode || '');
                          setTopUpCopiedPixCode(true);
                          window.setTimeout(() => setTopUpCopiedPixCode(false), 2000);
                        }}
                        className="w-full h-10 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3CE] text-[#FF6A00] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        {topUpCopiedPixCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {topUpCopiedPixCode ? 'Código PIX copiado!' : 'Copiar PIX Copia e Cola'}
                      </button>
                    </div>
                  )}

                  {topUpError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                      {topUpError}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={addBalanceBusy}
                    onClick={() => void checkTopUpPixStatus(true)}
                    className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide disabled:opacity-50"
                  >
                    {addBalanceBusy
                      ? 'Verificando pagamento...'
                      : 'VERIFICAR PAGAMENTO AGORA'}
                  </button>

                  <p className="text-[11px] text-neutral-500 text-center">
                    Assim que o PIX for confirmado, o saldo entra automaticamente. Se você não pagar, nenhum saldo é adicionado.
                  </p>
                </div>
              )}

              {/* ETAPA 2B — PAGAMENTO REAL CARTÃO (CRÉDITO / DÉBITO) */}
              {topUpStep === 'CARD' && (
                <form onSubmit={(e) => void handlePayTopUpCard(e)} className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    {showBackButtons ? (
                      <button
                        type="button"
                        onClick={() => {
                          setTopUpStep('SELECT');
                          setTopUpError(null);
                        }}
                        className="h-8 px-2.5 rounded-lg bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Voltar
                      </button>
                    ) : (
                      <span />
                    )}
                    <div className="text-right">
                      <p className="text-[10px] font-extrabold uppercase text-neutral-500">
                        {topUpMethod === 'CREDITO' ? 'Cartão de Crédito' : 'Cartão de Débito'}
                      </p>
                      <p className="text-sm font-extrabold text-[#FF6A00] font-mono-num">
                        {formatBRL(parsedTopUpAmount)}
                      </p>
                    </div>
                  </div>

                  {savedCards.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-extrabold text-neutral-700">
                        Preencher titular com cartão salvo (por segurança, digite o número e CVV):
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {savedCards.map((c) => {
                          const selected = topUpUseSavedCardId === c.id;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setTopUpUseSavedCardId(c.id);
                                setTopUpCardForm((prev) => ({
                                  ...prev,
                                  nome: c.holderName.toUpperCase(),
                                  validade: c.expiry,
                                }));
                                setTopUpError(null);
                              }}
                              className={`p-2.5 rounded-xl border text-left transition-colors ${
                                selected
                                  ? 'bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00]'
                                  : 'bg-white border-[#FFD6BA] text-neutral-700'
                              }`}
                            >
                              <p className="text-xs font-extrabold truncate">
                                {c.brand} final {c.last4}
                              </p>
                              <p className="text-[10px] opacity-80 truncate">
                                {c.apelido || c.holderName}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={topUpCardForm.numero}
                      onChange={(e) =>
                        setTopUpCardForm((prev) => ({
                          ...prev,
                          numero: formatCardNumberInput(e.target.value),
                        }))
                      }
                      placeholder="Número do cartão"
                      required
                      className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                    />
                    <input
                      type="text"
                      value={topUpCardForm.nome}
                      onChange={(e) =>
                        setTopUpCardForm((prev) => ({
                          ...prev,
                          nome: e.target.value.toUpperCase(),
                        }))
                      }
                      placeholder="Nome impresso no cartão"
                      required
                      className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-bold uppercase"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={topUpCardForm.validade}
                        onChange={(e) =>
                          setTopUpCardForm((prev) => ({
                            ...prev,
                            validade: formatCardExpiryInput(e.target.value),
                          }))
                        }
                        placeholder="Validade (MM/AA)"
                        required
                        className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                      />
                      <PasswordInput
                        inputMode="numeric"
                        maxLength={4}
                        value={topUpCardForm.cvv}
                        onChange={(e) =>
                          setTopUpCardForm((prev) => ({
                            ...prev,
                            cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                          }))
                        }
                        placeholder="CVV"
                        required
                        className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num font-bold"
                      />
                    </div>
                  </div>

                  {topUpError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-red-700">
                      {topUpError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={addBalanceBusy}
                    className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold uppercase tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <Lock className="w-4 h-4 shrink-0" />
                    {addBalanceBusy
                      ? 'Processando pagamento...'
                      : `CONFIRMAR PAGAMENTO DE ${formatBRL(parsedTopUpAmount)}`}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal "Recebi minha entrega" + Estrelas para Loja e Entregador + gorjeta opcional */}
      {ratingModalOrderId !== null && (() => {
        const modalOrder =
          data.pedidos.find((p) => p.id === ratingModalOrderId) ?? null;
        const modalLoja = modalOrder ? lojaById[modalOrder.lojaId] : null;
        const modalEntregador =
          modalOrder?.entregadorId ? entregadorById[modalOrder.entregadorId] : null;
        const isRetiradaModal = modalOrder?.tipoEntrega === 'RETIRADA';
        return (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
            <div className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card">
              <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
                {showBackButtons && (
                  <button
                    type="button"
                    onClick={() => setRatingModalOrderId(null)}
                    className="h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Voltar
                  </button>
                )}
                <h3 className="text-sm font-extrabold truncate">
                  Recebi minha entrega · #{ratingModalOrderId}
                </h3>
                <button
                  type="button"
                  onClick={() => setRatingModalOrderId(null)}
                  aria-label="Fechar avaliação"
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5 space-y-4 apk-modal-scroll">
                {/* Estrelas para a Loja */}
                <div className="bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2">
                  <label className="text-xs font-extrabold text-neutral-900 flex items-center gap-1.5">
                    <Store className="w-4 h-4 text-[#FF6A00] shrink-0" />
                    Avalie a loja ({modalLoja?.nome || 'Loja'}):
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={`store-star-${star}`}
                        type="button"
                        onClick={() => setStoreRatingStars(star)}
                        className={`h-11 px-1 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                          star <= storeRatingStars
                            ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                            : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA]'
                        }`}
                      >
                        <Star
                          className={`w-3.5 h-3.5 shrink-0 ${
                            star <= storeRatingStars ? 'fill-current' : ''
                          }`}
                        />
                        {star}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Estrelas para o Entregador */}
                {!isRetiradaModal && (
                  <div className="bg-white border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2">
                    <label className="text-xs font-extrabold text-neutral-900 flex items-center gap-1.5">
                      <Bike className="w-4 h-4 text-[#FF6A00] shrink-0" />
                      Avalie o entregador
                      {modalEntregador?.nome ? ` (${modalEntregador.nome})` : ''}:
                    </label>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={`driver-star-${star}`}
                          type="button"
                          onClick={() => setRatingStars(star)}
                          className={`h-11 px-1 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                            star <= ratingStars
                              ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                              : 'bg-[#FFF0E6] text-[#FF6A00] border-[#FFD6BA]'
                          }`}
                        >
                          <Star
                            className={`w-3.5 h-3.5 shrink-0 ${
                              star <= ratingStars ? 'fill-current' : ''
                            }`}
                          />
                          {star}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!isRetiradaModal && (() => {
                  const tipCentsModal = Math.max(0, toCents(tipValue.replace(',', '.')));
                  const saldoAtualCents = Math.max(0, toCents(clienteSaldoCreditos));
                  const saldoInsuficiente = tipCentsModal > 0 && saldoAtualCents < tipCentsModal;
                  const saldoRestanteCents = Math.max(0, saldoAtualCents - tipCentsModal);
                  return (
                    <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-3.5 space-y-2.5">
                      <label className="text-xs font-extrabold text-[#FF6A00] inline-flex items-center gap-1.5">
                        <Gift className="w-4 h-4" />
                        Gorjeta opcional para o entregador
                      </label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {[
                          { label: 'Sem', val: '0' },
                          { label: 'R$ 2', val: '2' },
                          { label: 'R$ 5', val: '5' },
                          { label: 'R$ 10', val: '10' },
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            type="button"
                            disabled={ratingBusy}
                            onClick={() => setTipValue(opt.val)}
                            className={`h-9 rounded-lg border text-xs font-bold cursor-pointer disabled:opacity-50 ${
                              tipValue === opt.val
                                ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                                : 'bg-white text-neutral-700 border-[#FFD6BA]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="number"
                        step="0.50"
                        min="0"
                        disabled={ratingBusy}
                        value={tipValue}
                        onChange={(e) => setTipValue(e.target.value)}
                        placeholder="Ou outro valor (R$)"
                        className="w-full h-9 px-3 rounded-lg border border-[#FFD6BA] bg-white text-xs font-mono-num font-bold disabled:opacity-50"
                      />
                      {tipCentsModal > 0 && (
                        <div
                          className={`rounded-xl border p-2.5 text-xs space-y-1.5 ${
                            saldoInsuficiente
                              ? 'bg-red-50 border-red-300 text-red-800'
                              : 'bg-white border-[#FFD6BA] text-neutral-800'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span>Desconto do Saldo BTM:</span>
                            <span className="font-mono-num text-[#FF6A00]">
                              -{formatBRL(fromCents(tipCentsModal))}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-600">
                            <span>Saldo atual na carteira:</span>
                            <span className="font-mono-num font-bold text-neutral-900">
                              {formatBRL(fromCents(saldoAtualCents))}
                            </span>
                          </div>
                          {!saldoInsuficiente ? (
                            <div className="flex items-center justify-between text-[11px] font-bold text-emerald-700 pt-1 border-t border-[#FFE4D1]">
                              <span>Saldo restante após gorjeta:</span>
                              <span className="font-mono-num">
                                {formatBRL(fromCents(saldoRestanteCents))}
                              </span>
                            </div>
                          ) : (
                            <div className="pt-1 border-t border-red-200 space-y-2">
                              <p className="text-[11px] font-bold text-red-700">
                                Saldo insuficiente para esta gorjeta. Adicione saldo via Pix ou Cartão na carteira para enviar.
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  setRatingModalOrderId(null);
                                  setAddBalanceOpen(true);
                                }}
                                className="w-full h-9 rounded-lg bg-[#FF6A00] hover:bg-[#e55e00] text-white text-xs font-extrabold cursor-pointer"
                              >
                                Adicionar saldo (Pix / Cartão)
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}

                <button
                  type="button"
                  disabled={
                    ratingBusy ||
                    (!isRetiradaModal &&
                      Math.max(0, toCents(tipValue.replace(',', '.'))) > 0 &&
                      Math.max(0, toCents(clienteSaldoCreditos)) <
                        Math.max(0, toCents(tipValue.replace(',', '.'))))
                  }
                  onClick={handleConfirmReceiveOrder}
                  className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  {ratingBusy
                    ? 'Enviando avaliação...'
                    : 'Recebi minha entrega · Enviar estrelas'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal de Meu Perfil (fecha no X, Voltar, clicando fora ou ESC) */}
      {activeMenuScreen === 'perfil' && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenuModalToHome();
          }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-md shadow-2xl apk-modal-card"
          >
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
              {showBackButtons && (
                <button
                  type="button"
                  onClick={closeMenuModalToHome}
                  className="h-8 px-2.5 sm:px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Voltar
                </button>
              )}
              <h3 className="text-sm sm:text-base font-extrabold truncate">Meu Perfil</h3>
              <button
                type="button"
                onClick={closeMenuModalToHome}
                aria-label="Fechar Meu Perfil"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleProfileSave}
              className="p-4 sm:p-5 space-y-3 apk-modal-scroll"
            >
              {/* Foto de perfil do cliente */}
              <div className="flex flex-col items-center pt-1 pb-2">
                <input
                  ref={profilePhotoInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleProfilePhotoFileChange}
                  className="hidden"
                />
                <div className="relative">
                  <button
                    type="button"
                    disabled={profilePhotoBusy}
                    onClick={() => {
                      setProfilePhotoError(null);
                      if (isSafeClientPhotoSrc(profilePhotoPreview)) {
                        setProfilePhotoMenuOpen((prev) => !prev);
                      } else {
                        profilePhotoInputRef.current?.click();
                      }
                    }}
                    aria-label={
                      isSafeClientPhotoSrc(profilePhotoPreview)
                        ? 'Opções da foto de perfil'
                        : 'Adicionar foto de perfil'
                    }
                    className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#FF6A00] bg-[#FFF0E6] shadow-sm flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/40 disabled:opacity-60"
                  >
                    <ClienteAvatar
                      src={profilePhotoPreview}
                      name={profileForm.nome || userName}
                      alt={profileForm.nome || userName || 'Foto de perfil'}
                      size="xl"
                      shape="circle"
                      ring="none"
                      className="w-full h-full"
                    />
                    {profilePhotoBusy && (
                      <span className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Loader2 className="w-6 h-6 text-white animate-spin" />
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={profilePhotoBusy}
                    onClick={() => {
                      setProfilePhotoError(null);
                      if (isSafeClientPhotoSrc(profilePhotoPreview)) {
                        setProfilePhotoMenuOpen((prev) => !prev);
                      } else {
                        profilePhotoInputRef.current?.click();
                      }
                    }}
                    aria-label="Alterar foto de perfil"
                    className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#FF6A00] hover:bg-[#E55F00] text-white border-2 border-white shadow-md flex items-center justify-center transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                {profilePhotoMenuOpen && isSafeClientPhotoSrc(profilePhotoPreview) && (
                  <div className="mt-2.5 inline-flex items-center gap-2 bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-1.5 shadow-xs">
                    <button
                      type="button"
                      disabled={profilePhotoBusy}
                      onClick={() => {
                        setProfilePhotoMenuOpen(false);
                        profilePhotoInputRef.current?.click();
                      }}
                      className="h-8 px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      Trocar foto
                    </button>
                    <button
                      type="button"
                      disabled={profilePhotoBusy}
                      onClick={() => void handleRemoveProfilePhoto()}
                      className="h-8 px-3 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remover foto
                    </button>
                  </div>
                )}

                {profilePhotoError && (
                  <p className="mt-2 text-xs font-bold text-red-600 text-center">
                    {profilePhotoError}
                  </p>
                )}
              </div>

              {profileSuccessMsg && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{profileSuccessMsg}</span>
                </div>
              )}

              {!myCliente && (
                <div className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
                  Complete seus dados para liberar pedidos com CPF válido.
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
                  <span>Nome</span>
                  {myCliente && (
                    <Lock
                      className="w-3.5 h-3.5 text-neutral-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </label>
                <input
                  type="text"
                  required={!myCliente}
                  readOnly={Boolean(myCliente)}
                  tabIndex={myCliente ? -1 : undefined}
                  aria-readonly={Boolean(myCliente)}
                  placeholder="Seu nome completo"
                  value={profileForm.nome}
                  onChange={
                    myCliente
                      ? undefined
                      : (e) =>
                          setProfileForm((f) => ({
                            ...f,
                            nome: e.target.value,
                          }))
                  }
                  className={
                    myCliente
                      ? 'w-full h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 text-sm cursor-not-allowed select-none focus:outline-none'
                      : 'w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]'
                  }
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
                  <span>{myCliente ? 'E-mail' : 'E-mail obrigatório *'}</span>
                  {myCliente && (
                    <Lock
                      className="w-3.5 h-3.5 text-neutral-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </label>
                {myCliente ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="email"
                        readOnly
                        tabIndex={-1}
                        aria-readonly="true"
                        value={profileForm.email}
                        className="min-w-0 flex-1 h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 text-sm cursor-not-allowed select-none focus:outline-none"
                      />
                      {!isProtectedAdminEmail && (
                        <button
                          type="button"
                          onClick={openEmailChangeModal}
                          className="h-10 px-3 rounded-xl border border-[#FF6A00] bg-[#FFF8F3] hover:bg-[#FFF0E6] text-[#FF6A00] text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                        >
                          Alterar e-mail
                        </button>
                      )}
                    </div>
                    {isProtectedAdminEmail && (
                      <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {ADMIN_EMAIL_LOCKED_MSG}
                      </p>
                    )}
                  </div>
                ) : (
                  <input
                    type="email"
                    required
                    placeholder="seu@email.com"
                    value={profileForm.email}
                    onChange={(e) => {
                      setProfileForm((f) => ({ ...f, email: e.target.value }));
                      if (profileError) setProfileError(null);
                    }}
                    className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
                  <span>{myCliente ? 'CPF' : 'CPF obrigatório *'}</span>
                  {myCliente && (
                    <Lock
                      className="w-3.5 h-3.5 text-neutral-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={14}
                  required={!myCliente}
                  readOnly={Boolean(myCliente)}
                  tabIndex={myCliente ? -1 : undefined}
                  aria-readonly={Boolean(myCliente)}
                  placeholder="000.000.000-00"
                  value={profileForm.cpf}
                  onChange={
                    myCliente
                      ? undefined
                      : (e) => {
                          setProfileForm((f) => ({
                            ...f,
                            cpf: maskCpf(e.target.value),
                          }));
                          if (profileError) setProfileError(null);
                        }
                  }
                  className={
                    myCliente
                      ? 'w-full h-10 px-3 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 text-sm font-mono-num cursor-not-allowed select-none focus:outline-none'
                      : 'w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]'
                  }
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-700 block">
                  Telefone
                </label>
                <input
                  type="text"
                  required
                  placeholder="(28) 99999-9999"
                  value={profileForm.telefone}
                  onChange={(e) =>
                    setProfileForm((f) => ({ ...f, telefone: e.target.value }))
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              <div className="space-y-2.5">
                <CepAddressInput
                  label="Endereço"
                  required
                  placeholder="Rua, número, complemento e bairro"
                  value={profileForm.enderecoPadrao}
                  onChange={(nextVal) =>
                    setProfileForm((f) => ({
                      ...f,
                      enderecoPadrao: nextVal,
                    }))
                  }
                  onLocationResolved={({ lat, lng }) => {
                    if (!isValidNonZeroCoords(lat, lng)) return;
                    setProfilePinCoords({ lat, lng });
                  }}
                />
              </div>

              {profileError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                  {profileError}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold transition-colors disabled:opacity-50"
                >
                  {myCliente ? 'Salvar Meu Cadastro' : 'Cadastrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Alteração de E-mail com Verificação por Código de 4 Dígitos */}
      {emailChangeModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && !emailChangeBusy) {
              setEmailChangeModalOpen(false);
            }
          }}
          className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-2 border-[#FF6A00] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden"
          >
            <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 shrink-0" />
                <h3 className="text-sm sm:text-base font-extrabold truncate">
                  Alterar e-mail
                </h3>
              </div>
              <button
                type="button"
                disabled={emailChangeBusy}
                onClick={() => setEmailChangeModalOpen(false)}
                aria-label="Fechar janela de alteração de e-mail"
                className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {emailChangeStep === 'credentials' ? (
              <form
                onSubmit={handleRequestEmailChangeCode}
                className="p-5 space-y-3.5"
              >
                <p className="text-xs font-medium text-neutral-600 leading-relaxed">
                  Informe o novo e-mail e sua senha atual. Enviaremos um código
                  de 4 dígitos para confirmar o novo endereço.
                </p>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 block">
                    Novo e-mail
                  </label>
                  <input
                    type="email"
                    required
                    autoFocus
                    placeholder="novo@email.com"
                    value={emailChangeNewEmail}
                    onChange={(e) => {
                      setEmailChangeNewEmail(e.target.value);
                      if (emailChangeError) setEmailChangeError(null);
                    }}
                    className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 block">
                    Senha atual da conta
                  </label>
                  <PasswordInput
                    required
                    placeholder="Digite sua senha atual"
                    value={emailChangePassword}
                    onChange={(e) => {
                      setEmailChangePassword(e.target.value);
                      if (emailChangeError) setEmailChangeError(null);
                    }}
                  />
                </div>

                {emailChangeError && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                    {emailChangeError}
                  </div>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={emailChangeBusy}
                    onClick={() => setEmailChangeModalOpen(false)}
                    className="flex-1 h-10 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={emailChangeBusy}
                    className="flex-1 h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {emailChangeBusy && (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    )}
                    Enviar código
                  </button>
                </div>
              </form>
            ) : (
              <form
                onSubmit={handleConfirmEmailChangeCode}
                className="p-5 space-y-3.5"
              >
                <div className="rounded-2xl bg-[#FFF8F3] border border-[#FFD6BA] p-3 text-center space-y-1">
                  <p className="text-xs font-bold text-neutral-800 leading-relaxed">
                    Enviamos um código de 4 dígitos para{' '}
                    <span className="font-extrabold text-[#FF6A00] break-all">
                      {emailChangeNewEmail.trim().toLowerCase()}
                    </span>
                  </p>
                  <p className="text-[11px] font-medium text-neutral-500">
                    Digite o código abaixo. Ele vale por 10 minutos.
                  </p>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="cliente-email-change-code"
                    className="text-xs font-bold text-neutral-700 block text-center"
                  >
                    Código de 4 dígitos
                  </label>
                  <input
                    id="cliente-email-change-code"
                    ref={emailChangeCodeInputRef}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="one-time-code"
                    maxLength={4}
                    required
                    autoFocus
                    placeholder="0000"
                    value={emailChangeCode}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
                      setEmailChangeCode(digits);
                      if (emailChangeError) setEmailChangeError(null);
                    }}
                    className="w-full h-12 px-4 rounded-xl border-2 border-[#FFD6BA] bg-white text-center text-2xl font-extrabold font-mono-num tracking-[0.45em] text-[#FF6A00] focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>

                {emailChangeError && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                    {emailChangeError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={emailChangeBusy || emailChangeCode.length !== 4}
                  className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {emailChangeBusy && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  Confirmar troca
                </button>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    disabled={emailChangeBusy}
                    onClick={() => {
                      setEmailChangeStep('credentials');
                      setEmailChangeError(null);
                    }}
                    className="text-xs font-bold text-neutral-500 hover:text-neutral-800 cursor-pointer disabled:opacity-50"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    disabled={emailChangeBusy || emailChangeCooldown > 0}
                    onClick={() => void handleRequestEmailChangeCode()}
                    className="text-xs font-extrabold text-[#FF6A00] hover:text-[#E55F00] inline-flex items-center gap-1 cursor-pointer disabled:text-neutral-400 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className="w-3 h-3" />
                    {emailChangeCooldown > 0
                      ? `Reenviar código (${emailChangeCooldown}s)`
                      : 'Reenviar código'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Tela cheia de Meus Endereços e Adicionar/Editar Endereço */}
      {activeMenuScreen === 'enderecos' && (
        <div className="fixed inset-0 z-50 bg-[#FFF8F3] flex flex-col w-full h-[100dvh] overflow-hidden apk-keyboard-safe">
          {(() => {
            const casaAddr = savedAddresses.find(
              (a) => detectAddressKind(a) === 'CASA'
            );
            const trabalhoAddr = savedAddresses.find(
              (a) => detectAddressKind(a) === 'TRABALHO'
            );
            const extraAddresses = savedAddresses.filter((a) => {
              const k = detectAddressKind(a);
              return k !== 'CASA' && k !== 'TRABALHO';
            });

            const startEditingSlot = (
              slotKind: ClientAddressKind,
              existing?: SavedClientAddress,
              openEditor = true
            ) => {
              setAddrCepError(null);
              if (existing) {
                setEditingAddressId(existing.id);
                setAddressApelidoDraft(
                  slotKind === 'CASA'
                    ? 'Casa'
                    : slotKind === 'TRABALHO'
                    ? 'Trabalho'
                    : existing.apelido
                );
                setAddressDraft(existing.endereco);
                setStructuredAddr(parseAddressIntoDraft(existing.endereco));
                setEstradaDeChaoDraft(
                  isEstradaDeChaoTravada ? true : Boolean(existing.estradaDeChao)
                );
                setEditAddrPinCoords({ lat: existing.lat, lng: existing.lng });
                setEditAddrPinMoved(false);
                const hasValidLoc =
                  isValidNonZeroCoords(existing.lat, existing.lng) &&
                  !isLegacyStorePlaceholderCoords({
                    lat: existing.lat,
                    lng: existing.lng,
                    endereco: existing.endereco,
                  });
                setEditAddrRealLocationOk(hasValidLoc);
                setEditAddrLocationSource(null);
              } else {
                setEditingAddressId(
                  slotKind === 'CASA'
                    ? 'casa'
                    : slotKind === 'TRABALHO'
                    ? 'trabalho'
                    : 'NEW'
                );
                setAddressApelidoDraft(
                  slotKind === 'CASA'
                    ? 'Casa'
                    : slotKind === 'TRABALHO'
                    ? 'Trabalho'
                    : ''
                );
                setAddressDraft('');
                setStructuredAddr(emptyStructuredAddressDraft());
                setEstradaDeChaoDraft(isEstradaDeChaoTravada ? true : false);
                setEditAddrPinCoords(destinoCoords);
                setEditAddrPinMoved(false);
                setEditAddrRealLocationOk(false);
                setEditAddrLocationSource(null);
              }
              setAddressSavedMsg(null);
              if (openEditor) {
                setEnderecosEditorOpen(true);
              }
            };

            const scheduleStructuredGeocode = (next: StructuredAddressDraft) => {
              if (addrGeocodeTimerRef.current !== null) {
                window.clearTimeout(addrGeocodeTimerRef.current);
              }
              const ruaClean = next.rua.trim();
              const numClean = next.numero.trim();
              const bairroClean = next.bairro.trim();
              if (!ruaClean && !bairroClean) return;
              const enderecoQuery = ruaClean
                ? numClean && numClean.toUpperCase() !== 'S/N'
                  ? `${ruaClean}, ${numClean}`
                  : ruaClean
                : '';
              const seq = ++addrGeocodeSeqRef.current;
              addrGeocodeTimerRef.current = window.setTimeout(() => {
                void geocodeBrazilianAddressClient({
                  endereco: enderecoQuery,
                  bairro: bairroClean,
                  cidade: next.cidade || activeCliente?.cidade || '',
                  estado: next.uf || activeCliente?.estado || '',
                  cep: next.cep,
                }).then((point) => {
                  if (
                    point &&
                    addrGeocodeSeqRef.current === seq &&
                    isValidNonZeroCoords(point.lat, point.lng)
                  ) {
                    setEditAddrPinCoords({ lat: point.lat, lng: point.lng });
                    setEditAddrPinMoved(true);
                    setEditAddrRealLocationOk(true);
                    setEditAddrLocationSource('address');
                  }
                });
              }, 650);
            };

            const updateStructuredField = (
              field: keyof StructuredAddressDraft,
              val: string
            ) => {
              setStructuredAddr((prev) => {
                const next = { ...prev, [field]: val };
                setAddressDraft(composeStructuredAddressDraft(next));
                if (addressSavedMsg) setAddressSavedMsg(null);
                if (field === 'rua' || field === 'numero' || field === 'bairro') {
                  scheduleStructuredGeocode(next);
                }
                return next;
              });
            };

            const handleLookupEditorCep = async (rawCep: string) => {
              const digits = stripCepDigits(rawCep);
              if (digits.length !== 8) return;
              setAddrCepBusy(true);
              setAddrCepError(null);
              try {
                const result = await lookupCepAddress(digits);
                const next: StructuredAddressDraft = {
                  ...structuredAddr,
                  cep: result.cep,
                  rua: result.logradouro || structuredAddr.rua,
                  bairro: result.bairro || structuredAddr.bairro,
                  cidade: result.cidade || structuredAddr.cidade,
                  uf: result.uf || structuredAddr.uf,
                  complemento: structuredAddr.complemento || result.complemento || '',
                };
                setStructuredAddr(next);
                setAddressDraft(composeStructuredAddressDraft(next));
                if (addressSavedMsg) setAddressSavedMsg(null);
                const point =
                  typeof result.lat === 'number' &&
                  typeof result.lng === 'number' &&
                  isValidNonZeroCoords(result.lat, result.lng)
                    ? { lat: result.lat, lng: result.lng }
                    : await geocodeBrazilianAddressClient({
                        endereco: next.rua,
                        bairro: next.bairro,
                        cidade: next.cidade,
                        estado: next.uf,
                        cep: next.cep,
                      });
                if (point && isValidNonZeroCoords(point.lat, point.lng)) {
                  setEditAddrPinCoords(point);
                  setEditAddrPinMoved(true);
                  setEditAddrRealLocationOk(true);
                  setEditAddrLocationSource('cep');
                }
              } catch (err) {
                setAddrCepError(
                  err instanceof Error
                    ? err.message
                    : 'Não foi possível consultar o CEP.'
                );
              } finally {
                setAddrCepBusy(false);
              }
            };

            const activeEditingKind: ClientAddressKind =
              editingAddressId === 'casa'
                ? 'CASA'
                : editingAddressId === 'trabalho'
                ? 'TRABALHO'
                : editingAddressId === 'NEW'
                ? detectAddressKind({ apelido: addressApelidoDraft || 'OUTRO' })
                : detectAddressKind({
                    id: editingAddressId,
                    apelido: addressApelidoDraft,
                  });

            const renderPrimarySlot = (
              slotKind: 'CASA' | 'TRABALHO',
              slotTitle: string,
              addr: SavedClientAddress | undefined
            ) => {
              const isSelected = Boolean(
                addr && addr.id === (activeSavedAddress?.id ?? '')
              );
              return (
                <div
                  className={`p-4 rounded-2xl border-2 transition-colors shadow-xs ${
                    isSelected
                      ? 'bg-[#FFF8F3] border-[#FF6A00]'
                      : 'bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (addr) {
                          void handleSelectSavedAddress(addr);
                        } else {
                          startEditingSlot(slotKind);
                        }
                      }}
                      className="flex-1 text-left flex items-start gap-3 min-w-0 cursor-pointer"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#FF6A00] text-white'
                            : 'bg-[#FFF0E6] text-[#FF6A00]'
                        }`}
                      >
                        {slotKind === 'CASA' ? (
                          <Home className="w-5 h-5" />
                        ) : (
                          <Briefcase className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm font-extrabold text-neutral-900">
                            {slotTitle}
                          </span>
                          {isSelected && (
                            <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-extrabold uppercase">
                              Em uso
                            </span>
                          )}
                          {addr && (
                            <span
                              className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                                addr.estradaDeChao
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {addr.estradaDeChao ? 'Estrada de chão' : 'Pavimentada'}
                            </span>
                          )}
                        </div>
                        {addr ? (
                          <p className="text-xs sm:text-sm text-neutral-700 break-words leading-snug">
                            {addr.endereco}
                          </p>
                        ) : (
                          <p className="text-xs font-semibold text-neutral-500">
                            Toque para salvar seu endereço de {slotTitle.toLowerCase()}
                          </p>
                        )}
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditingSlot(slotKind, addr)}
                        className="h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                      >
                        {addr ? (
                          <>
                            <Pencil className="w-3.5 h-3.5" />
                            Editar
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            Salvar
                          </>
                        )}
                      </button>
                      {addr && savedAddresses.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Remover ${slotTitle}`}
                          onClick={() => {
                            const nextList = savedAddresses.filter(
                              (a) => a.id !== addr.id
                            );
                            persistSavedAddresses(nextList);
                            if (isSelected && nextList[0]) {
                              void handleSelectSavedAddress(nextList[0]);
                            }
                          }}
                          className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            };

            return (
              <>
                {/* Cabeçalho página inteira com setinha circular igual à do login */}
                <header className="bg-white border-b border-[#FFD6BA] px-4 sm:px-6 py-3.5 shrink-0 sticky top-0 z-20">
                  <div className="max-w-2xl mx-auto w-full flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (enderecosEditorOpen) {
                          setEnderecosEditorOpen(false);
                        } else {
                          closeMenuModalToHome();
                        }
                      }}
                      aria-label={
                        enderecosEditorOpen
                          ? 'Voltar para Meus Endereços'
                          : 'Voltar para a tela principal'
                      }
                      title="Voltar"
                      className="w-10 h-10 rounded-full bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shadow-xs transition-all active:scale-95 shrink-0 cursor-pointer"
                    >
                      <ArrowLeft className="w-5 h-5 shrink-0" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 truncate">
                        {enderecosEditorOpen
                          ? activeEditingKind === 'CASA'
                            ? 'Salvar endereço de Casa'
                            : activeEditingKind === 'TRABALHO'
                            ? 'Salvar endereço do Trabalho'
                            : 'Adicionar endereço'
                          : 'Meus Endereços'}
                      </h3>
                      <p className="text-[11px] sm:text-xs font-medium text-neutral-500 truncate">
                        {enderecosEditorOpen
                          ? 'Preencha os dados e marque o ponto exato no mapa'
                          : 'Salve Casa, Trabalho ou outros locais para entregas'}
                      </p>
                    </div>
                  </div>
                </header>

                {/* Conteúdo rolável de página inteira */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 pb-24">
                  <div className="max-w-2xl mx-auto w-full space-y-5">
                    {!enderecosEditorOpen ? (
                      <>
                        {/* Lista de locais salvos (Casa, Trabalho e Outros) */}
                        <div className="space-y-3">
                          {renderPrimarySlot('CASA', 'Casa', casaAddr)}
                          {renderPrimarySlot('TRABALHO', 'Trabalho', trabalhoAddr)}

                          {extraAddresses.map((addr) => {
                            const isSelected = addr.id === (activeSavedAddress?.id ?? '');
                            return (
                              <div
                                key={addr.id}
                                className={`p-4 rounded-2xl border-2 transition-colors shadow-xs ${
                                  isSelected
                                    ? 'bg-[#FFF8F3] border-[#FF6A00]'
                                    : 'bg-white border-[#FFD6BA] hover:border-[#FF6A00]/60'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <button
                                    type="button"
                                    onClick={() => void handleSelectSavedAddress(addr)}
                                    className="flex-1 text-left flex items-start gap-3 min-w-0 cursor-pointer"
                                  >
                                    <div
                                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                        isSelected
                                          ? 'bg-[#FF6A00] text-white'
                                          : 'bg-[#FFF0E6] text-[#FF6A00]'
                                      }`}
                                    >
                                      <MapPin className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0 flex-1 space-y-1">
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="text-sm font-extrabold text-neutral-900 truncate">
                                          {addr.apelido}
                                        </span>
                                        {isSelected && (
                                          <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-extrabold uppercase">
                                            Em uso
                                          </span>
                                        )}
                                        <span
                                          className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                                            addr.estradaDeChao
                                              ? 'bg-amber-100 text-amber-900'
                                              : 'bg-emerald-100 text-emerald-800'
                                          }`}
                                        >
                                          {addr.estradaDeChao ? 'Estrada de chão' : 'Pavimentada'}
                                        </span>
                                      </div>
                                      <p className="text-xs sm:text-sm text-neutral-700 break-words leading-snug">
                                        {addr.endereco}
                                      </p>
                                    </div>
                                  </button>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => startEditingSlot('OUTRO', addr)}
                                      className="h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                      Editar
                                    </button>
                                    {savedAddresses.length > 1 && (
                                      <button
                                        type="button"
                                        aria-label={`Remover ${addr.apelido}`}
                                        onClick={() => {
                                          const nextList = savedAddresses.filter(
                                            (a) => a.id !== addr.id
                                          );
                                          persistSavedAddresses(nextList);
                                          if (isSelected && nextList[0]) {
                                            void handleSelectSavedAddress(nextList[0]);
                                          }
                                        }}
                                        className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0 cursor-pointer"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => startEditingSlot('OUTRO')}
                          className="w-full h-12 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                        >
                          <Plus className="w-4 h-4 stroke-[2.5]" />
                          Adicionar novo endereço
                        </button>
                      </>
                    ) : (
                      /* Página inteira do formulário Adicionar / Editar Endereço */
                      <div className="bg-white rounded-3xl border border-[#FFD6BA] p-4 sm:p-6 shadow-xs space-y-4">
                        <div className="space-y-2">
                          <p className="text-xs font-extrabold text-[#FF6A00]">
                            Salvar como:
                          </p>
                          <div className="grid grid-cols-3 gap-2">
                            <button
                              type="button"
                              onClick={() => startEditingSlot('CASA', casaAddr, true)}
                              className={`h-11 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                activeEditingKind === 'CASA'
                                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs'
                                  : 'bg-white border-[#FFD6BA] text-neutral-700 hover:border-[#FF6A00]'
                              }`}
                            >
                              <Home className="w-4 h-4" />
                              Casa
                            </button>
                            <button
                              type="button"
                              onClick={() => startEditingSlot('TRABALHO', trabalhoAddr, true)}
                              className={`h-11 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                activeEditingKind === 'TRABALHO'
                                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs'
                                  : 'bg-white border-[#FFD6BA] text-neutral-700 hover:border-[#FF6A00]'
                              }`}
                            >
                              <Briefcase className="w-4 h-4" />
                              Trabalho
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (activeEditingKind !== 'OUTRO') {
                                  startEditingSlot('OUTRO', undefined, true);
                                }
                              }}
                              className={`h-11 rounded-xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                activeEditingKind === 'OUTRO'
                                  ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs'
                                  : 'bg-white border-[#FFD6BA] text-neutral-700 hover:border-[#FF6A00]'
                              }`}
                            >
                              <MapPin className="w-4 h-4" />
                              Outro
                            </button>
                          </div>
                        </div>

                        {activeEditingKind === 'OUTRO' && (
                          <input
                            type="text"
                            placeholder="Nome do local (ex: Sítio, Casa da mãe...)"
                            value={addressApelidoDraft}
                            onChange={(e) => setAddressApelidoDraft(e.target.value)}
                            className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                          />
                        )}

                        <div className="space-y-3">
                          {/* CEP opcional para preencher rua e bairro automaticamente */}
                          <div className="flex items-center gap-2">
                            <div className="relative flex-1 max-w-[190px]">
                              <MapPin className="w-3.5 h-3.5 text-[#FF6A00] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                type="text"
                                inputMode="numeric"
                                autoComplete="postal-code"
                                maxLength={9}
                                value={structuredAddr.cep}
                                onChange={(e) => {
                                  const formatted = formatCepMask(e.target.value);
                                  updateStructuredField('cep', formatted);
                                  setAddrCepError(null);
                                  if (stripCepDigits(formatted).length === 8) {
                                    void handleLookupEditorCep(formatted);
                                  }
                                }}
                                placeholder="CEP (opcional)"
                                className="w-full h-11 pl-8 pr-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-mono-num focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <button
                              type="button"
                              disabled={
                                addrCepBusy ||
                                stripCepDigits(structuredAddr.cep).length !== 8
                              }
                              onClick={() =>
                                void handleLookupEditorCep(structuredAddr.cep)
                              }
                              className="h-11 px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 cursor-pointer shrink-0"
                            >
                              {addrCepBusy ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  Buscando...
                                </>
                              ) : (
                                <>
                                  <Search className="w-3.5 h-3.5" />
                                  Buscar CEP
                                </>
                              )}
                            </button>
                          </div>
                          {addrCepError && (
                            <p className="text-[11px] font-bold text-red-600">
                              {addrCepError}
                            </p>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <div className="sm:col-span-2 space-y-1">
                              <label className="block text-[11px] font-extrabold text-[#FF6A00]">
                                Rua / Logradouro *
                              </label>
                              <input
                                type="text"
                                placeholder="Ex: Rua das Flores"
                                value={structuredAddr.rua}
                                onChange={(e) =>
                                  updateStructuredField('rua', e.target.value)
                                }
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="block text-[11px] font-extrabold text-[#FF6A00]">
                                Número *
                              </label>
                              <input
                                type="text"
                                placeholder="Ex: 120 ou S/N"
                                value={structuredAddr.numero}
                                onChange={(e) =>
                                  updateStructuredField('numero', e.target.value)
                                }
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div className="space-y-1">
                              <label className="block text-[11px] font-extrabold text-[#FF6A00]">
                                Bairro *
                              </label>
                              <input
                                type="text"
                                placeholder="Ex: Centro"
                                value={structuredAddr.bairro}
                                onChange={(e) =>
                                  updateStructuredField('bairro', e.target.value)
                                }
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="block text-[11px] font-extrabold text-neutral-600">
                                Complemento (opcional)
                              </label>
                              <input
                                type="text"
                                placeholder="Ex: Apto 202, fundos..."
                                value={structuredAddr.complemento}
                                onChange={(e) =>
                                  updateStructuredField('complemento', e.target.value)
                                }
                                className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[11px] font-extrabold text-neutral-600">
                              Ponto de referência (opcional)
                            </label>
                            <input
                              type="text"
                              placeholder="Ex: Próximo à padaria, portão azul..."
                              value={structuredAddr.referencia}
                              onChange={(e) =>
                                updateStructuredField('referencia', e.target.value)
                              }
                              className="w-full h-11 px-3.5 rounded-xl border border-[#FFD6BA] bg-white text-sm focus:outline-none focus:border-[#FF6A00]"
                            />
                          </div>
                        </div>

                        <AddressPinMap
                          value={editAddrPinCoords}
                          hideGpsButton
                          pinLabel={
                            activeEditingKind === 'TRABALHO'
                              ? 'Seu trabalho aqui'
                              : activeEditingKind === 'CASA'
                              ? 'Sua casa aqui'
                              : 'Local de entrega aqui'
                          }
                          requireRealLocation
                          realLocationObtained={editAddrRealLocationOk}
                          locationSource={editAddrLocationSource}
                          onManualPinChange={(coords) => {
                            setEditAddrPinCoords(coords);
                            setEditAddrPinMoved(true);
                            setEditAddrRealLocationOk(true);
                            setEditAddrLocationSource('pin');
                            setAddressSavedMsg(null);
                          }}
                          onChange={(coords) => {
                            setEditAddrPinCoords(coords);
                          }}
                        />

                        <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-xl p-3.5 space-y-2.5 text-xs">
                          <WeatherResponsibilityWarningBox />
                          <p className="font-extrabold text-[#FF6A00]">
                            Este endereço está localizado em:
                          </p>
                          {isEstradaDeChaoTravada && (
                            <div className="rounded-xl bg-red-100 border border-red-400 px-3 py-2 text-[11px] font-extrabold text-red-900 flex items-start gap-2">
                              <Lock className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                              <span>
                                Seu endereço foi travado automaticamente como Estrada de chão após ocorrência de barro. Você não pode voltar para Estrada pavimentada sozinho — apenas a loja pode corrigir com prova.
                              </span>
                            </div>
                          )}
                          <div className="grid grid-cols-2 gap-2">
                            <label className="flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg bg-white border border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00] text-center min-w-0">
                              <input
                                type="radio"
                                name="endereco-localizacao-endereco"
                                checked={estradaDeChaoDraft === true || isEstradaDeChaoTravada}
                                onChange={() => {
                                  setEstradaDeChaoDraft(true);
                                  setCidadeCapitalDraft(false);
                                }}
                                className="w-4 h-4 accent-[#FF6A00] shrink-0"
                              />
                              <span className="font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight">
                                Estrada de chão
                              </span>
                            </label>
                            <label
                              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-2.5 rounded-lg border text-center min-w-0 ${
                                isEstradaDeChaoTravada
                                  ? 'bg-neutral-100 border-neutral-200 opacity-60 cursor-not-allowed'
                                  : 'bg-white border-[#FFD6BA] cursor-pointer hover:border-[#FF6A00]'
                              }`}
                            >
                              <input
                                type="radio"
                                name="endereco-localizacao-endereco"
                                disabled={isEstradaDeChaoTravada}
                                checked={estradaDeChaoDraft === false && !isEstradaDeChaoTravada}
                                onChange={() => {
                                  if (isEstradaDeChaoTravada) return;
                                  setEstradaDeChaoDraft(false);
                                  setCidadeCapitalDraft(false);
                                }}
                                className="w-4 h-4 accent-[#FF6A00] shrink-0"
                              />
                              <span className="font-bold text-neutral-800 text-[11px] sm:text-xs leading-tight">
                                Estrada pavimentada {isEstradaDeChaoTravada ? '(Bloqueado)' : ''}
                              </span>
                            </label>
                          </div>

                          {estradaDeChaoDraft && addressWeatherCheck && (
                            <div
                              className={`rounded-xl px-3 py-2 text-[11px] font-bold border flex items-start gap-2 ${
                                addressWeatherCheck.heavyRain
                                  ? 'bg-red-50 border-red-300 text-red-800'
                                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              }`}
                            >
                              <CloudRain className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>
                                {addressWeatherCheck.heavyRain
                                  ? HEAVY_RAIN_DIRT_ROAD_MSG
                                  : addressWeatherCheck.summary}
                              </span>
                            </div>
                          )}
                        </div>

                        {addressSavedMsg && (
                          <p className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                            {addressSavedMsg}
                          </p>
                        )}

                        <div className="pt-2 space-y-2">
                          {(!structuredAddr.rua.trim() ||
                            !structuredAddr.numero.trim() ||
                            !structuredAddr.bairro.trim() ||
                            !editAddrRealLocationOk) && (
                            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center">
                              Preencha rua, número e bairro e confirme o ponto no mapa (pelo CEP ou tocando no mapa) para liberar o botão Salvar.
                            </p>
                          )}
                          <button
                            type="button"
                            disabled={
                              busy ||
                              !structuredAddr.rua.trim() ||
                              !structuredAddr.numero.trim() ||
                              !structuredAddr.bairro.trim() ||
                              !editAddrRealLocationOk
                            }
                            onClick={async () => {
                              const cleaned = composeStructuredAddressDraft(structuredAddr).trim();
                              if (
                                !structuredAddr.rua.trim() ||
                                !structuredAddr.numero.trim() ||
                                !structuredAddr.bairro.trim() ||
                                !cleaned
                              ) {
                                onNotify?.(
                                  'err',
                                  'Preencha rua, número e bairro antes de salvar o endereço.'
                                );
                                return;
                              }
                              if (
                                !editAddrRealLocationOk ||
                                !isValidNonZeroCoords(
                                  editAddrPinCoords.lat,
                                  editAddrPinCoords.lng
                                )
                              ) {
                                onNotify?.(
                                  'err',
                                  'Confirme o ponto exato no mapa (pelo CEP ou tocando no mapa) antes de salvar.'
                                );
                                return;
                              }
                              const effectiveEstrada = isEstradaDeChaoTravada
                                ? true
                                : estradaDeChaoDraft;
                              const apelidoClean =
                                activeEditingKind === 'CASA'
                                  ? 'Casa'
                                  : activeEditingKind === 'TRABALHO'
                                  ? 'Trabalho'
                                  : addressApelidoDraft.trim() ||
                                    `Outro local ${extraAddresses.length + 1}`;

                              const resolvedCoords = {
                                lat: editAddrPinCoords.lat,
                                lng: editAddrPinCoords.lng,
                              };

                              const targetId =
                                activeEditingKind === 'CASA'
                                  ? 'casa'
                                  : activeEditingKind === 'TRABALHO'
                                  ? 'trabalho'
                                  : editingAddressId === 'NEW'
                                  ? `addr-${Date.now()}`
                                  : editingAddressId;

                              const savedItem: SavedClientAddress = {
                                id: targetId,
                                tipo: activeEditingKind,
                                apelido: apelidoClean,
                                endereco: cleaned,
                                estradaDeChao: effectiveEstrada,
                                lat: resolvedCoords.lat,
                                lng: resolvedCoords.lng,
                              };

                              const existsInList = savedAddresses.some((a) =>
                                activeEditingKind === 'CASA' ||
                                activeEditingKind === 'TRABALHO'
                                  ? detectAddressKind(a) === activeEditingKind
                                  : a.id === targetId
                              );
                              const nextList = existsInList
                                ? savedAddresses.map((a) =>
                                    (activeEditingKind === 'CASA' ||
                                    activeEditingKind === 'TRABALHO'
                                      ? detectAddressKind(a) === activeEditingKind
                                      : a.id === targetId)
                                      ? savedItem
                                      : a
                                  )
                                : [...savedAddresses, savedItem];

                              const targetCli = activeCliente ?? myCliente;
                              persistSavedAddresses(nextList, targetCli?.id);
                              setAddressMode('SAVED');
                              setSelectedAddressId(savedItem.id);
                              setCustomEndereco(cleaned);
                              setDestinoCoords({ lat: savedItem.lat, lng: savedItem.lng });
                              setEstradaDeChaoDraft(effectiveEstrada);
                              setProfileForm((f) => ({
                                ...f,
                                enderecoPadrao: cleaned,
                              }));
                              writeActiveAddressChoice(targetCli?.id, {
                                mode: 'SAVED',
                                addressId: savedItem.id,
                                endereco: cleaned,
                                lat: savedItem.lat,
                                lng: savedItem.lng,
                              });

                              if (targetCli) {
                                await apiFetch(`/api/clientes/${targetCli.id}/flags`, {
                                  method: 'PATCH',
                                  body: JSON.stringify({
                                    estradaDeChao: effectiveEstrada,
                                    cidadeCapital: false,
                                    enderecoPadrao: cleaned,
                                    enderecosSalvos: nextList,
                                    lat: savedItem.lat,
                                    lng: savedItem.lng,
                                  }),
                                });
                                await onRefresh();
                                setQuoteCheckTick((t) => t + 1);
                              }
                              onNotify?.('ok', `Endereço de ${apelidoClean} salvo!`);
                              setEnderecosEditorOpen(false);
                            }}
                            className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
                          >
                            {activeEditingKind === 'CASA'
                              ? 'Salvar endereço de Casa'
                              : activeEditingKind === 'TRABALHO'
                              ? 'Salvar endereço do Trabalho'
                              : 'Salvar Endereço'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* Tela Meus Cartões */}
      {activeMenuScreen === 'cartoes' && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={closeMenuModalToHome}
        >
          <div
            className="bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2">
                {showBackButtons && (
                  <button
                    type="button"
                    onClick={closeMenuModalToHome}
                    aria-label="Voltar"
                    className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center"
                  >
                    <ArrowLeft className="w-4 h-4 text-white" />
                  </button>
                )}
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-white" />
                  <h3 className="text-sm font-extrabold">Meus cartões</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={closeMenuModalToHome}
                aria-label="Fechar"
                className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[82vh]">
              {savedCardsLoading && savedCards.length === 0 ? (
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center space-y-2">
                  <Loader2 className="w-7 h-7 text-[#FF6A00] mx-auto animate-spin" />
                  <p className="text-xs font-bold text-neutral-700">
                    Carregando seus cartões salvos...
                  </p>
                </div>
              ) : savedCards.length === 0 ? (
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-5 text-center space-y-1.5">
                  <CreditCard className="w-8 h-8 text-[#FF6A00] mx-auto" />
                  <p className="text-sm font-extrabold text-neutral-900">
                    Nenhum cartão salvo ainda
                  </p>
                  <p className="text-xs text-neutral-600">
                    Adicione seu cartão pelo Mercado Pago para pagar só com o CVV nas próximas compras.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {savedCards.map((card) => {
                    const isSelected = selectedCard?.id === card.id;
                    const isDeleting = deletingCardId === card.id;
                    return (
                      <div
                        key={card.id}
                        className={`rounded-2xl border-2 p-3.5 flex items-center justify-between gap-3 transition-all ${
                          isSelected
                            ? 'bg-[#FFF0E6] border-[#FF6A00]'
                            : 'bg-white border-[#FFD6BA]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCardId(card.id);
                            setOrderSelectedSavedCardId(card.id);
                          }}
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-[#FF6A00] shrink-0" />
                            <span className="text-sm font-extrabold text-neutral-900 truncate">
                              {card.brand} •••• {card.last4}
                            </span>
                            {isSelected && (
                              <span className="px-2 py-0.5 rounded-md bg-[#FF6A00] text-white text-[10px] font-extrabold shrink-0">
                                Atual
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-neutral-600 mt-0.5 truncate">
                            {card.apelido ? `${card.apelido} · ` : ''}
                            {card.holderName}
                            {card.expiry ? ` · Validade ${card.expiry}` : ''}
                          </p>
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          aria-label={`Excluir cartão ${card.brand} final ${card.last4}`}
                          onClick={() => void handleRemoveSavedCard(card.id)}
                          className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center shrink-0 disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={toggleAddCardForm}
                className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                {showAddCardForm ? 'Fechar formulário' : '+ Adicionar novo cartão'}
              </button>

              {showAddCardForm && (
                <form
                  onSubmit={(e) => void handleSaveNewCard(e)}
                  className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-4 space-y-2.5"
                >
                  <p className="text-xs font-extrabold text-[#FF6A00]">
                    Dados do novo cartão (tokenizado no Mercado Pago)
                  </p>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Número do cartão"
                    value={cardForm.numero}
                    onChange={(e) =>
                      setCardForm((f) => ({
                        ...f,
                        numero: formatCardNumberInput(e.target.value),
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                  <input
                    type="text"
                    placeholder="Nome impresso no cartão"
                    value={cardForm.nome}
                    onChange={(e) =>
                      setCardForm((f) => ({
                        ...f,
                        nome: e.target.value.toUpperCase(),
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 uppercase focus:outline-none focus:border-[#FF6A00]"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Validade (MM/AA)"
                      value={cardForm.validade}
                      onChange={(e) =>
                        setCardForm((f) => ({
                          ...f,
                          validade: formatCardExpiryInput(e.target.value),
                        }))
                      }
                      className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                    <PasswordInput
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="CVV"
                      value={cardForm.cvv}
                      onChange={(e) =>
                        setCardForm((f) => ({
                          ...f,
                          cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                        }))
                      }
                      className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="CPF do titular do cartão"
                    value={cardForm.cpf}
                    onChange={(e) =>
                      setCardForm((f) => ({
                        ...f,
                        cpf: maskCpf(e.target.value),
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                  <input
                    type="text"
                    placeholder="Apelido do cartão (ex: Meu Nubank)"
                    value={cardForm.apelido}
                    onChange={(e) =>
                      setCardForm((f) => ({ ...f, apelido: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-white text-sm font-semibold text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                  {cardFormError && (
                    <p className="text-xs font-bold text-red-600">
                      {cardFormError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={savingNewCard}
                    className="w-full h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold tracking-wide inline-flex items-center justify-center gap-1.5 disabled:opacity-50 transition-colors"
                  >
                    {savingNewCard ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        SALVANDO NO MERCADO PAGO...
                      </>
                    ) : (
                      'SALVAR CARTÃO'
                    )}
                  </button>
                  <p className="text-[11px] text-neutral-500 text-center">
                    Número completo e CVV nunca ficam salvos no banco — apenas o token seguro do Mercado Pago.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal da Sacola (acionado pela sacolinha do topo) */}
      {bagModalOpen && !clientMaintenance.inMaintenance && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setBagModalOpen(false)}
        >
          <div
            className="bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <ShoppingBag className="w-5 h-5 text-white shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm font-black truncate">Minha Sacola</h3>
                  {currentLoja && cartItemCount > 0 && (
                    <p className="text-[11px] text-white/90 truncate">
                      {currentLoja.nome}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBagModalOpen(false)}
                aria-label="Fechar sacola"
                className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[75vh]">
              {cartEntries.length === 0 ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-black text-neutral-900">
                      Sua sacola está vazia
                    </p>
                    <p className="text-xs text-neutral-600">
                      Escolha seus produtos favoritos nas lojas ou confira as ofertas de hoje.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBagModalOpen(false);
                      setPromoPageCategory('TODAS');
                    }}
                    className="w-full h-12 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-sm font-black shadow-md transition-colors cursor-pointer"
                  >
                    Ver promoções
                  </button>
                </div>
              ) : (
                <>
                  <div className="divide-y divide-[#FFF0E6] border border-[#FFD6BA] rounded-2xl overflow-hidden bg-white">
                    {cartEntries.map((entry) => (
                      <div
                        key={entry.cartKey}
                        className="p-3 flex items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-extrabold text-neutral-900 truncate">
                            {entry.item.nome}
                          </p>
                          {entry.montagemEscolha && (
                            <p className="text-[11px] text-neutral-500 truncate">
                              {entry.montagemEscolha}
                            </p>
                          )}
                          <p className="text-xs font-mono-num font-extrabold text-[#FF6A00] mt-0.5">
                            {formatBRL(entry.precoUnitario * entry.qtd)}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleChangeEntryQtd(entry.cartKey, -1)}
                            aria-label={`Diminuir ${entry.item.nome}`}
                            className="w-8 h-8 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-black font-mono-num text-neutral-900">
                            {entry.qtd}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleChangeEntryQtd(entry.cartKey, 1)}
                            aria-label={`Aumentar ${entry.item.nome}`}
                            className="w-8 h-8 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveCartEntry(entry.cartKey)}
                            aria-label={`Remover ${entry.item.nome}`}
                            className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl px-4 py-3 space-y-2">
                    <div className="flex items-center justify-between text-xs text-neutral-700">
                      <span className="font-semibold">Subtotal</span>
                      <span className="font-mono-num font-bold text-neutral-900">
                        {formatBRL(subtotalEfetivo)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-neutral-700">
                      <span className="font-semibold">
                        {tipoEntrega === 'RETIRADA' ? 'Retirada' : 'Frete'}
                      </span>
                      <span
                        className={`font-mono-num font-extrabold ${
                          isCurrentFreteCalculating && tipoEntrega === 'ENTREGA'
                            ? 'text-neutral-500'
                            : (foraAreaEntrega || currentLojaRouteError) &&
                              tipoEntrega === 'ENTREGA'
                            ? 'text-red-600'
                            : tipoEntrega === 'RETIRADA' || taxaEntrega <= 0
                            ? 'text-emerald-600'
                            : 'text-neutral-900'
                        }`}
                      >
                        {tipoEntrega === 'RETIRADA'
                          ? 'Retirada: Grátis'
                          : isCurrentFreteCalculating
                          ? 'Calculando frete...'
                          : currentLojaRouteError
                          ? 'Rota indisponível'
                          : foraAreaEntrega
                          ? 'Fora da área de entrega'
                          : taxaEntrega <= 0
                          ? 'GRÁTIS'
                          : formatBRL(taxaEntrega)}
                      </span>
                    </div>
                    {localCurrentLojaFreight.freteGratisAcimaLabel &&
                      tipoEntrega !== 'RETIRADA' && (
                        <p className="text-[11px] font-bold text-emerald-700">
                          {localCurrentLojaFreight.freteGratisAcimaLabel}
                        </p>
                      )}
                    {descontoCupom > 0 && (
                      <div className="flex items-center justify-between text-xs font-bold text-emerald-700">
                        <span>Desconto do Cupom</span>
                        <span className="font-mono-num">
                          -{formatBRL(descontoCupom)}
                        </span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-[#FFE2CC] flex items-center justify-between">
                      <span className="text-sm font-black text-neutral-900">
                        TOTAL A PAGAR
                      </span>
                      <span className="text-lg font-black font-mono-num text-[#FF6A00]">
                        {isCurrentFreteCalculating && tipoEntrega === 'ENTREGA'
                          ? 'Calculando...'
                          : formatBRL(bagDisplayTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isCurrentFreteCalculating && tipoEntrega === 'ENTREGA'}
                    onClick={handleGoToPaymentFromBag}
                    className="w-full min-h-[52px] py-3 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm sm:text-base font-black tracking-wide shadow-lg shadow-[#FF6A00]/25 transition-all cursor-pointer"
                  >
                    {isCurrentFreteCalculating && tipoEntrega === 'ENTREGA'
                      ? 'Calculando frete...'
                      : 'IR PARA PAGAMENTO'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tela Promoções de Hoje (acionada pelos banners promocionais) */}
      {promoPageCategory && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => setPromoPageCategory(null)}
        >
          <div
            className="bg-white border-2 border-[#FF6A00] rounded-3xl max-w-2xl w-full shadow-2xl apk-modal-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                {showBackButtons && (
                  <button
                    type="button"
                    onClick={() => setPromoPageCategory(null)}
                    aria-label="Voltar"
                    className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-white" />
                  </button>
                )}
                <div className="min-w-0">
                  <h3 className="text-base font-black truncate">
                    Promoções de hoje
                  </h3>
                  <p className="text-[11px] text-white/90 truncate">
                    {promoPageCategory === 'COMBOS_LANCHES'
                      ? 'Combos & Lanches em Oferta'
                      : promoPageCategory === 'PIZZAS_MARMITAS_DOCES'
                      ? 'Pizzas, Marmitas e Doces em Promoção'
                      : 'Todas as ofertas especiais do BTMFood'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPromoPageCategory(null)}
                aria-label="Fechar promoções"
                className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {(promoPageCategory === 'COMBOS_LANCHES' ||
              promoPageCategory === 'PIZZAS_MARMITAS_DOCES') && (
              <div className="bg-[#FFF8F3] border-b border-[#FFD6BA] px-4 sm:px-5 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0">
                {(promoPageCategory === 'COMBOS_LANCHES'
                  ? ([
                      { id: 'TODOS', label: 'Todos' },
                      { id: 'COMBOS', label: 'Combos' },
                      { id: 'LANCHES', label: 'Lanches' },
                    ] as const)
                  : ([
                      { id: 'TODOS', label: 'Todos' },
                      { id: 'PIZZAS', label: 'Pizzas' },
                      { id: 'MARMITAS', label: 'Marmitas' },
                      { id: 'DOCES', label: 'Doces' },
                    ] as const)
                ).map((tab) => {
                  const active = promoSubFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPromoSubFilter(tab.id)}
                      className={`h-9 px-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 border ${
                        active
                          ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-xs'
                          : 'bg-white border-[#FFD6BA] text-[#CC5200] hover:bg-[#FFF0E6]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[74vh]">
              {visiblePromoItems.length === 0 ? (
                <div className="bg-[#FFF8F3] border border-[#FFD6BA] rounded-2xl p-6 text-center text-xs font-semibold text-neutral-600">
                  Nenhuma promoção nesta categoria agora.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {visiblePromoItems.map(({ loja, item, precoAntigo, precoNovo }) => {
                    const promoFrete = getStoreFreightInfo(loja, {
                      subtotal: precoNovo,
                    });
                    return (
                      <div
                        key={`promo-${loja.id}-${item.id}`}
                        className="bg-[#FFF8F3] border-2 border-[#FFD6BA] hover:border-[#FF6A00] rounded-2xl p-3 flex flex-col justify-between gap-3 transition-all"
                      >
                        <div className="flex gap-3">
                          <img
                            src={resolveProductImageUrl(item, loja)}
                            alt={item.nome}
                            className="w-20 h-20 rounded-xl object-cover bg-white border border-[#FFD6BA] shrink-0"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <span className="inline-block px-2 py-0.5 rounded-md bg-[#FF6A00] text-white text-[10px] font-black">
                              PROMOÇÃO HOJE
                            </span>
                            <h4 className="text-sm font-extrabold text-neutral-900 leading-tight line-clamp-2">
                              {item.nome}
                            </h4>
                            <p className="text-[11px] font-semibold text-neutral-500 truncate">
                              {loja.nome}
                            </p>
                            <div className="flex items-baseline gap-2 pt-0.5">
                              <span className="text-xs text-neutral-400 line-through font-mono-num">
                                {formatBRL(precoAntigo)}
                              </span>
                              <span className="text-base font-black text-[#FF6A00] font-mono-num">
                                {formatBRL(precoNovo)}
                              </span>
                            </div>
                            <p
                              className={`text-[11px] font-extrabold ${
                                promoFrete.isGratis
                                  ? 'text-emerald-600'
                                  : promoFrete.foraAreaEntrega
                                  ? 'text-red-600'
                                  : 'text-neutral-700'
                              }`}
                            >
                              {promoFrete.labelLinha}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddItemFromStore(loja, item, true)}
                          className="w-full h-10 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-xs font-black tracking-wide transition-all cursor-pointer"
                        >
                          PEDIR AGORA
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tela Cheia de Detalhe do Produto */}
      {selectedProductModal && (() => {
        const productPrice = Number(selectedProductModal.item.preco) || 0;
        const subtotalProduto = Math.round(productPrice * productModalQty * 100) / 100;
        const modalTipo: TipoEntrega =
          currentLoja?.id === selectedProductModal.loja.id
            ? tipoEntrega
            : 'ENTREGA';
        const productFrete = getStoreFreightInfo(selectedProductModal.loja, {
          tipo: modalTipo,
          subtotal: subtotalProduto,
        });
        const totalComFrete =
          Math.round((subtotalProduto + productFrete.valorFrete) * 100) / 100;
        const canAdd =
          isGuestMode || selectedProductModal.loja.ativa !== false;

        return (
          <div className="fixed inset-0 z-50 bg-[#FFF9F5] flex flex-col w-full h-[100dvh] overflow-hidden">
            {/* Cabeçalho fixo laranja */}
            <header className="bg-[#FF6A00] text-white px-4 py-3 flex items-center justify-between gap-3 shrink-0 shadow-sm">
              <button
                type="button"
                onClick={() => setSelectedProductModal(null)}
                className="h-9 px-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>Voltar</span>
              </button>
              <div className="min-w-0 text-center flex-1">
                <p className="text-sm font-black text-white truncate">
                  {selectedProductModal.loja.nome}
                </p>
                <p className="text-[11px] font-semibold text-white/85 truncate">
                  {selectedProductModal.loja.tempoEntrega || 'Entrega rápida'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProductModal(null)}
                aria-label="Fechar produto"
                className="w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Conteúdo rolável ocupando toda a tela */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-xl mx-auto w-full pb-6">
                <div className="relative w-full h-64 sm:h-80 bg-[#FFF0E6] overflow-hidden sm:rounded-b-3xl">
                  <img
                    src={resolveProductImageUrl(
                      selectedProductModal.item,
                      selectedProductModal.loja
                    )}
                    alt={selectedProductModal.item.nome}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-[#FF6A00] text-white text-xs font-extrabold shadow-sm">
                    {selectedProductModal.loja.nome}
                  </span>
                </div>

                <div className="p-4 sm:p-6 space-y-4">
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-black text-neutral-900 leading-tight">
                      {selectedProductModal.item.nome}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {selectedProductModal.item.descricao ||
                        `Preparado na hora por ${selectedProductModal.loja.nome}.`}
                    </p>
                  </div>

                  {/* Seletor de Quantidade */}
                  <div className="bg-white border border-[#FFD6BA] rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-extrabold text-neutral-700">
                      Quantidade
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setProductModalQty((q) => Math.max(1, q - 1))
                        }
                        aria-label="Diminuir quantidade"
                        className="w-9 h-9 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] hover:bg-[#FFE3D1] flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-7 text-center font-mono-num text-base font-black text-neutral-900">
                        {productModalQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setProductModalQty((q) => q + 1)}
                        aria-label="Aumentar quantidade"
                        className="w-9 h-9 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Resumo de Preço + Frete + Total */}
                  <div className="bg-white border-2 border-[#FFD6BA] rounded-2xl px-4 py-3.5 space-y-2.5 shadow-2xs">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-neutral-600">
                        {productModalQty > 1
                          ? `Preço (${productModalQty}x ${formatBRL(productPrice)})`
                          : 'Preço'}
                      </span>
                      <div className="flex items-baseline gap-2">
                        {selectedProductModal.precoAntigo &&
                          selectedProductModal.precoAntigo > productPrice && (
                            <span className="text-xs text-neutral-400 line-through font-mono-num">
                              {formatBRL(
                                selectedProductModal.precoAntigo * productModalQty
                              )}
                            </span>
                          )}
                        <span className="text-xl font-black text-[#FF6A00] font-mono-num">
                          {formatBRL(subtotalProduto)}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[#FFE2CC] flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-neutral-600 inline-flex items-center gap-1.5">
                        <Bike className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        {productFrete.isRetirada ? 'Retirada' : 'Frete'}
                      </span>
                      <span
                        className={`font-mono-num text-sm font-extrabold ${
                          productFrete.isCalculating
                            ? 'text-neutral-500'
                            : productFrete.isGratis
                            ? 'text-emerald-600'
                            : productFrete.foraAreaEntrega || productFrete.routeUnavailable
                            ? 'text-red-600'
                            : 'text-neutral-900'
                        }`}
                      >
                        {productFrete.isRetirada
                          ? 'Retirada: Grátis'
                          : productFrete.isCalculating
                          ? 'Calculando frete...'
                          : productFrete.routeUnavailable
                          ? 'Rota indisponível'
                          : productFrete.foraAreaEntrega
                          ? 'Fora da área de entrega'
                          : productFrete.isGratis
                          ? 'GRÁTIS'
                          : formatBRL(productFrete.valorFrete)}
                      </span>
                    </div>

                    {!productFrete.isCalculating && productFrete.freteGratisAcimaLabel && (
                      <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5">
                        {productFrete.freteGratisAcimaLabel}
                      </p>
                    )}

                    {!productFrete.foraAreaEntrega && !productFrete.routeUnavailable && (
                      <div className="pt-2.5 border-t border-[#FFE2CC] flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-neutral-900">
                          Total com frete
                        </span>
                        <span className="text-lg font-black font-mono-num text-[#FF6A00]">
                          {productFrete.isCalculating
                            ? 'Calculando...'
                            : formatBRL(totalComFrete)}
                        </span>
                      </div>
                    )}
                  </div>

                  {!canAdd && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-bold text-red-700">
                      Esta loja está fechada no momento.
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Rodapé fixo com botão ADICIONAR indo direto para a Sacola */}
            <div className="shrink-0 bg-white border-t border-[#FFD6BA] px-4 pt-3 pb-[max(0.9rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
              <div className="max-w-xl mx-auto w-full">
                <button
                  type="button"
                  disabled={!canAdd}
                  onClick={() =>
                    handleAddItemFromStore(
                      selectedProductModal.loja,
                      selectedProductModal.item,
                      false,
                      { openBag: true, qty: productModalQty }
                    )
                  }
                  className="w-full min-h-[52px] rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] disabled:opacity-50 text-white text-sm sm:text-base font-black tracking-wide shadow-lg shadow-[#FF6A00]/25 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>ADICIONAR · {formatBRL(totalComFrete)}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal Escolha seu endereço (somente seleção dos endereços já salvos) */}
      {addressPickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
          onClick={() => {
            setAddressPickerOpen(false);
            setAddressQuickAddOpen(false);
          }}
        >
          <div
            className="bg-white border-2 border-[#FF6A00] rounded-3xl max-w-md w-full shadow-2xl apk-modal-card overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#FF6A00] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-5 h-5 shrink-0" />
                <h3 className="text-sm sm:text-base font-extrabold truncate">
                  Escolha seu endereço
                </h3>
              </div>
              <button
                type="button"
                aria-label="Fechar janela de endereços"
                onClick={() => {
                  setAddressPickerOpen(false);
                  setAddressQuickAddOpen(false);
                }}
                className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3 apk-modal-scroll">
              {savedAddresses.length === 0 ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] text-[#FF6A00] flex items-center justify-center mx-auto">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-extrabold text-neutral-900">
                      Nenhum endereço salvo ainda
                    </p>
                    <p className="text-xs text-neutral-500">
                      Cadastre Casa, Trabalho ou outros locais na aba Meus Endereços.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAddressPickerOpen(false);
                      openEnderecosScreen(true);
                    }}
                    className="h-10 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    Adicionar novo endereço
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    {[...savedAddresses]
                      .sort((a, b) => {
                        const rank = (item: SavedClientAddress) => {
                          const k = detectAddressKind(item);
                          return k === 'CASA' ? 0 : k === 'TRABALHO' ? 1 : 2;
                        };
                        return rank(a) - rank(b);
                      })
                      .map((addr) => {
                        const kind = detectAddressKind(addr);
                        const isActive = selectedAddressId === addr.id;
                        return (
                          <button
                            key={addr.id}
                            type="button"
                            onClick={() => void handleSelectSavedAddress(addr)}
                            className={`w-full text-left rounded-2xl border-2 p-3 flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#FFF0E6] border-[#FF6A00]'
                                : 'bg-white border-[#FFE5D4] hover:border-[#FF6A00]/60'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0 flex-1">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                  isActive
                                    ? 'bg-[#FF6A00] text-white'
                                    : 'bg-[#FFF0E6] text-[#FF6A00]'
                                }`}
                              >
                                {kind === 'CASA' ? (
                                  <Home className="w-4 h-4" />
                                ) : kind === 'TRABALHO' ? (
                                  <Briefcase className="w-4 h-4" />
                                ) : (
                                  <MapPin className="w-4 h-4" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-extrabold text-[#FF6A00] truncate">
                                    {kind === 'CASA'
                                      ? 'Casa'
                                      : kind === 'TRABALHO'
                                      ? 'Trabalho'
                                      : addr.apelido}
                                  </span>
                                  {isActive && (
                                    <span className="px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[9px] font-extrabold shrink-0">
                                      ATUAL
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs font-bold text-neutral-800 mt-0.5 break-words leading-snug">
                                  {addr.endereco}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`h-9 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center shrink-0 ${
                                isActive
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#FF6A00] text-white'
                              }`}
                            >
                              {isActive ? 'Usando' : 'Usar'}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAddressPickerOpen(false);
                      openEnderecosScreen(true);
                    }}
                    className="w-full h-11 px-4 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    Adicionar novo endereço
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tela cheia do Chat de Atendimento com Robô BTMFood */}
      {supportChatOpen && (
        <div className="fixed inset-0 z-50 bg-[#FFF8F3] flex flex-col w-full h-[100dvh]">
          <header className="bg-[#FF6A00] text-white px-3 sm:px-5 py-3 shadow-sm shrink-0">
            <div className="max-w-2xl w-full mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {showBackButtons && (
                  <button
                    type="button"
                    onClick={() => setSupportChatOpen(false)}
                    aria-label="Voltar para o app"
                    className="inline-flex items-center gap-1 h-9 px-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0" />
                    <span>Voltar</span>
                  </button>
                )}
                <div className="w-9 h-9 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-black text-white leading-tight truncate">
                    Suporte BTMFood · Robô
                  </p>
                  <p className="text-[11px] font-semibold text-white/90 truncate">
                    Atendimento imediato e encaminhamento organizado
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSupportChatOpen(false)}
                aria-label="Fechar atendimento"
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 min-h-0 flex flex-col max-w-2xl w-full mx-auto">
            <SupportRobotChat
              origem="CLIENTE"
              remetenteNome={clientSupportContext.nome}
              userContext={clientSupportContext}
              myTickets={mySupportTickets}
              onSubmitTicket={handleSubmitClientSupportTicket}
              onViewOrders={(orderId) => {
                setSupportChatOpen(false);
                setViewMode('pedidos');
                if (orderId) setHighlightedOrderId(orderId);
              }}
              onClose={() => setSupportChatOpen(false)}
            />
          </div>
        </div>
      )}

      {outsideAddressConfirmModal && (
        <div
          className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setOutsideAddressConfirmModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="outside-address-modal-title"
            className="bg-white w-full max-w-sm rounded-3xl border-2 border-[#FFD6BA] shadow-2xl p-6 text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-14 h-14 rounded-full bg-[#FFF0E6] border border-[#FFD6BA] flex items-center justify-center">
              <MapPin className="w-7 h-7 text-[#FF6A00]" />
            </div>

            <div className="space-y-1.5">
              <h3
                id="outside-address-modal-title"
                className="text-base sm:text-lg font-extrabold text-neutral-900 leading-snug"
              >
                Você está fora do endereço de entrega
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Sua localização atual é{' '}
                <strong className="text-neutral-900">
                  {outsideAddressConfirmModal.currentCity}
                </strong>
                , mas o pedido será entregue em{' '}
                <strong className="text-neutral-900">
                  {outsideAddressConfirmModal.deliveryCity}
                </strong>
                . Deseja continuar mesmo assim?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setOutsideAddressConfirmModal(null)}
                className="h-11 px-3 rounded-2xl bg-white hover:bg-[#FFF8F3] border border-[#FFD6BA] text-neutral-800 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
              >
                Não
              </button>
              <button
                type="button"
                disabled={submittingOrder}
                onClick={() => {
                  const nextStatus = outsideAddressConfirmModal.orderStatus;
                  setOutsideAddressConfirmModal(null);
                  void submitOrder(nextStatus);
                }}
                className="h-11 px-3 rounded-2xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold shadow-md shadow-[#FF6A00]/25 transition-all active:scale-[0.98] disabled:opacity-60 cursor-pointer"
              >
                Sim, continuar
              </button>
            </div>
          </div>
        </div>
      )}

      {closedFeaturedNotice && (
        <div
          className="fixed inset-0 z-[96] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setClosedFeaturedNotice(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="closed-featured-modal-title"
            className="bg-white w-full max-w-sm rounded-3xl border-2 border-red-200 shadow-2xl p-6 text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center">
              <Store className="w-7 h-7 text-red-600" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wide">
                Loja fechada
              </span>
              <h3
                id="closed-featured-modal-title"
                className="text-base sm:text-lg font-extrabold text-neutral-900 leading-snug"
              >
                {closedFeaturedNotice.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {closedFeaturedNotice.message}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setClosedFeaturedNotice(null)}
              className="w-full h-11 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-extrabold shadow-md shadow-red-600/25 transition-all active:scale-[0.98] cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      <EmailVerificationModal
        pending={pendingVerify}
        busy={busy}
        onClose={() => setPendingVerify(null)}
        onVerifyCode={onVerifyEmailCode}
        onResendCode={onResendEmailCode}
      />
      </div>
    </div>
  );
};
