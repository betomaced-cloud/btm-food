import { and, desc, eq, gt, like, sql } from 'drizzle-orm';
import { db, isSqlProxySocketReady } from './index.ts';
import {
  chamadosSuporte,
  clientes,
  colaboradores,
  configuracoes,
  cupons,
  emailVerificacoes,
  entregadorAlteracoesPendentes,
  entregadorLockouts,
  entregadorLogins,
  entregadores,
  feedbacks,
  lojas,
  type MenuCustomizationOption,
  type MenuItem,
  notificacoes,
  type OrderItem,
  type ClimaDeclaracaoTipo,
  type PedidoClimaRegistro,
  pedidoMensagens,
  pedidos,
  registros,
  socios,
  users,
} from './schema.ts';
import { adminAuth } from '../lib/firebase-admin.ts';
import {
  compareFacePhotos,
  parseAndValidateFaceImage,
  validateSingleFacePhoto,
} from '../lib/face-recognition.ts';
import { geocodeBrazilianAddressServer } from '../lib/server-geocoder.ts';
import { computeSingleRouteDistanceKmServer } from '../lib/server-routes.ts';
import {
  DRIVER_ONLINE_HEARTBEAT_TTL_MS,
  isDriverHeartbeatFresh,
  isLegacyStorePlaceholderCoords,
  isValidNonZeroCoords,
} from '../lib/geo-validation.ts';
import {
  generateSixDigitCode,
  hashOtpCode,
  hashPasswordScrypt,
  isSmtpConfigured,
  sendSecurityAlertEmail,
  sendVerificationCodeEmail,
  verifyOtpCode,
} from '../lib/mailer.ts';
import { createEmailVerificationToken, encryptAdmSecret } from '../middleware/auth.ts';
import { AMBIENTE } from '../lib/ambiente.ts';
import {
  canDriverSeeCustomerName,
  extractPedidoPinHash,
} from '../lib/delivery-pin.ts';
import {
  checkHeavyRainOpenMeteo,
  HEAVY_RAIN_DIRT_ROAD_MSG,
  summarizeRegionalWeather,
} from '../lib/weather.ts';
import {
  AGUA_E_GAS_COMMISSION_PCT,
  AGUA_E_GAS_DELIVERY_FEE_CONFIG_KEY,
  type AppMode,
  BLOCKED_DELIVERED_CANCEL_LOG,
  CAIXA_MOVIMENTACOES_CONFIG_KEY,
  CAIXA_PIN_CONFIG_KEY,
  LOJA_LOCKED_BY_DRIVER_ERROR,
  calculateBatchAdditionalOrderPayout,
  calculateOrderPricing,
  canClienteCancelPedido,
  canDriverAcceptBatchOrder,
  isPedidoLockedByAppDriver,
  type ClientPricingQuote,
  DEFAULT_GFOOD_STORE_FEE_TABLE,
  DELIVERY_AUTO_CONFIRM_MS,
  DELIVERY_OWN_DRIVER_COMMISSION_PCT,
  DRIVER_CALL_TIMEOUT_MS,
  DRIVER_GPS_ACTION_RADIUS_METERS,
  DRIVER_GPS_CUSTOMER_BLOCKED_MSG,
  DRIVER_RETRY_ALONE_MS,
  type EntregadorOrigem,
  haversineKm,
  evaluateOrderWeightRules,
  fromCents,
  generateRandomBtmPixKey,
  getBrazilDateKey,
  getDriverVehicleDisplayLabel,
  getEffectiveDriverMaxKm,
  getLojaFreteProprio,
  getNextBrazilDayInfo,
  type GfoodPlatformRules,
  getPlatformPixConfig,
  getVehicleMaxKm,
  normalizeDriverVehicleType,
  isAguaEGasCategory,
  isDeliveryCategory,
  isEmailLikePixKey,
  isSupermercadoCategory,
  isValidCpf,
  isValidCpfOrCnpj,
  isValidEmail,
  LOJA_DELIVERY_MODE_SWITCH_CONFIG_KEY,
  type LojaAguaGasEntregaConfig,
  type LojaEntregaTrocaRecord,
  type LojaTaxaEntregaModo,
  maskCpf,
  maskCpfOrCnpj,
  MAX_DISPATCH_RADIUS_KM,
  OWNER_BYPASS_EMAIL,
  parseDeliveryPricingRules,
  parseDispatchTimeoutRules,
  parseGfoodPlatformRules,
  type PedidoStatus,
  PIX_CONFIG_DEFAULTS,
  PLATFORM_CONFIG_KEYS,
  sanitizePublicPixKey,
  stripDocumentDigits,
  type TipoEntrega,
  toCents,
  validateAdultBirthDate,
  validateStrongPassword,
} from '../types/btm.ts';

const ACCOUNT_BIRTH_DATES_KEY = 'account_birth_dates_v1';
const PEDIDO_DELIVERY_META_CONFIG_KEY = 'pedido_delivery_meta_v1';

interface PedidoDeliveryMetaEntryRepo {
  entregueEm?: string | null;
  avaliacaoLoja?: number | null;
  avaliadoEm?: string | null;
  confirmadoAutomaticamenteApp?: boolean;
}

function parsePedidoDeliveryMetaMapRepo(
  allConfigs: Array<{ chave: string; valor: string }>
): Record<string, PedidoDeliveryMetaEntryRepo> {
  const row = allConfigs.find((c) => c.chave === PEDIDO_DELIVERY_META_CONFIG_KEY);
  if (!row?.valor) return {};
  try {
    const parsed = JSON.parse(row.valor);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, PedidoDeliveryMetaEntryRepo>)
      : {};
  } catch {
    return {};
  }
}

async function upsertPedidoDeliveryMetaRepo(
  pedidoId: number,
  patch: Partial<PedidoDeliveryMetaEntryRepo>
): Promise<void> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, PEDIDO_DELIVERY_META_CONFIG_KEY))
    .limit(1);
  let map: Record<string, PedidoDeliveryMetaEntryRepo> = {};
  if (row?.valor) {
    try {
      const parsed = JSON.parse(row.valor);
      if (parsed && typeof parsed === 'object') {
        map = parsed as Record<string, PedidoDeliveryMetaEntryRepo>;
      }
    } catch {
      map = {};
    }
  }
  const key = String(pedidoId);
  map[key] = {
    ...(map[key] ?? {}),
    ...patch,
  };
  const serialized = JSON.stringify(map);
  await db
    .insert(configuracoes)
    .values({
      chave: PEDIDO_DELIVERY_META_CONFIG_KEY,
      valor: serialized,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized },
    });
}

async function loadAccountBirthDatesMap(): Promise<Record<string, string>> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, ACCOUNT_BIRTH_DATES_KEY))
    .limit(1);
  if (!row?.valor) return {};
  try {
    const parsed = JSON.parse(row.valor);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export async function getAccountBirthDate(key: string): Promise<string | null> {
  const map = await loadAccountBirthDatesMap();
  return typeof map[key] === 'string' && map[key] ? map[key] : null;
}

export async function saveAccountBirthDate(key: string, isoDate: string): Promise<void> {
  const map = await loadAccountBirthDatesMap();
  map[key] = isoDate;
  const serialized = JSON.stringify(map);
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({ chave: ACCOUNT_BIRTH_DATES_KEY, valor: serialized, updatedAt: now })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized, updatedAt: now },
    });
}

export async function deleteAccountBirthDate(key: string): Promise<void> {
  const map = await loadAccountBirthDatesMap();
  if (!(key in map)) return;
  delete map[key];
  const serialized = JSON.stringify(map);
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({ chave: ACCOUNT_BIRTH_DATES_KEY, valor: serialized, updatedAt: now })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized, updatedAt: now },
    });
}

export function parseAguaGasDeliveryFeeMap(
  allConfigs: Array<{ chave: string; valor: string }>
): Record<string, LojaAguaGasEntregaConfig> {
  const row = allConfigs.find(
    (c) => c.chave === AGUA_E_GAS_DELIVERY_FEE_CONFIG_KEY
  );
  if (!row?.valor) return {};
  try {
    const parsed = JSON.parse(row.valor);
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, LojaAguaGasEntregaConfig> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const rec = v as Record<string, unknown>;
      const modo: LojaTaxaEntregaModo =
        rec.modo === 'PERCENTUAL' ? 'PERCENTUAL' : 'FIXO';
      const numVal = Number(rec.valor);
      const valor = Number.isFinite(numVal) && numVal >= 0 ? Math.round(numVal * 100) / 100 : 0;
      out[k] = { modo, valor };
    }
    return out;
  } catch {
    return {};
  }
}

export function resolveAguaGasDeliveryFeeForLoja(
  loja: { id: number; taxaEntrega?: string | number | null },
  feeMap: Record<string, LojaAguaGasEntregaConfig>
): LojaAguaGasEntregaConfig {
  const saved = feeMap[String(loja.id)];
  if (saved) return saved;
  const fallbackVal = Number(loja.taxaEntrega);
  return {
    modo: 'FIXO',
    valor:
      Number.isFinite(fallbackVal) && fallbackVal >= 0
        ? Math.round(fallbackVal * 100) / 100
        : 5,
  };
}

export async function saveAguaGasDeliveryFeeConfig(
  lojaId: number,
  config: LojaAguaGasEntregaConfig
): Promise<void> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, AGUA_E_GAS_DELIVERY_FEE_CONFIG_KEY))
    .limit(1);
  const current = parseAguaGasDeliveryFeeMap(row ? [row] : []);
  current[String(lojaId)] = {
    modo: config.modo === 'PERCENTUAL' ? 'PERCENTUAL' : 'FIXO',
    valor: Math.max(0, Math.round((Number(config.valor) || 0) * 100) / 100),
  };
  const serialized = JSON.stringify(current);
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({
      chave: AGUA_E_GAS_DELIVERY_FEE_CONFIG_KEY,
      valor: serialized,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized, updatedAt: now },
    });
}

export function parseDeliveryModeSwitchMap(
  allConfigs: Array<{ chave: string; valor: string }>
): Record<string, LojaEntregaTrocaRecord> {
  const row = allConfigs.find(
    (c) => c.chave === LOJA_DELIVERY_MODE_SWITCH_CONFIG_KEY
  );
  if (!row?.valor) return {};
  try {
    const parsed = JSON.parse(row.valor);
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, LojaEntregaTrocaRecord> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (!v || typeof v !== 'object') continue;
      const rec = v as Record<string, unknown>;
      const dataDiaBrt = String(rec.dataDiaBrt ?? '').trim();
      const ultimaTrocaEm = String(rec.ultimaTrocaEm ?? '').trim();
      if (!dataDiaBrt || !ultimaTrocaEm) continue;
      out[k] = {
        ultimaTrocaEm,
        dataDiaBrt,
        modoAtual: rec.modoAtual === 'PROPRIO' ? 'PROPRIO' : 'APP',
      };
    }
    return out;
  } catch {
    return {};
  }
}

export const LOJA_DELIVERY_MODE_LOCK_HOURS = 36;
const LOJA_DELIVERY_MODE_LOCK_MS = LOJA_DELIVERY_MODE_LOCK_HOURS * 60 * 60 * 1000;

export function resolveDeliveryModeSwitchStatus(
  lojaId: number,
  switchMap: Record<string, LojaEntregaTrocaRecord>,
  now: Date = new Date()
): {
  ultimaTrocaEntregaEm: string | null;
  proximaTrocaEntregaEm: string | null;
  proximaTrocaEntregaTexto: string | null;
  podeTrocarEntregaHoje: boolean;
} {
  const rec = switchMap[String(lojaId)];
  if (!rec) {
    return {
      ultimaTrocaEntregaEm: null,
      proximaTrocaEntregaEm: null,
      proximaTrocaEntregaTexto: null,
      podeTrocarEntregaHoje: true,
    };
  }
  const lastMs = Date.parse(rec.ultimaTrocaEm);
  if (Number.isFinite(lastMs)) {
    const unlockMs = lastMs + LOJA_DELIVERY_MODE_LOCK_MS;
    if (now.getTime() < unlockMs) {
      const unlockDate = new Date(unlockMs);
      const unlockLabel = new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(unlockDate);
      return {
        ultimaTrocaEntregaEm: rec.ultimaTrocaEm,
        proximaTrocaEntregaEm: unlockDate.toISOString(),
        proximaTrocaEntregaTexto: unlockLabel,
        podeTrocarEntregaHoje: false,
      };
    }
  }
  return {
    ultimaTrocaEntregaEm: rec.ultimaTrocaEm,
    proximaTrocaEntregaEm: null,
    proximaTrocaEntregaTexto: null,
    podeTrocarEntregaHoje: false,
  };
}

export async function saveDeliveryModeSwitchRecord(
  lojaId: number,
  record: LojaEntregaTrocaRecord
): Promise<void> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, LOJA_DELIVERY_MODE_SWITCH_CONFIG_KEY))
    .limit(1);
  const current = parseDeliveryModeSwitchMap(row ? [row] : []);
  current[String(lojaId)] = record;
  const serialized = JSON.stringify(current);
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({
      chave: LOJA_DELIVERY_MODE_SWITCH_CONFIG_KEY,
      valor: serialized,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized, updatedAt: now },
    });
}

export async function resetDeliveryModeSwitchRecord(
  lojaId: number
): Promise<void> {
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, LOJA_DELIVERY_MODE_SWITCH_CONFIG_KEY))
    .limit(1);
  const current = parseDeliveryModeSwitchMap(row ? [row] : []);
  if (!(String(lojaId) in current)) return;
  delete current[String(lojaId)];
  const serialized = JSON.stringify(current);
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({
      chave: LOJA_DELIVERY_MODE_SWITCH_CONFIG_KEY,
      valor: serialized,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor: serialized, updatedAt: now },
    });
}

export class ValidationError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = 'ValidationError';
    if (code) this.code = code;
  }
}

export class FakeGpsError extends ValidationError {
  code = 'FAKE_GPS_DETECTED';
  constructor(
    message = 'Detectamos que você está usando um app de GPS Fake, tipo Fake GPS ou GPS Joystick.'
  ) {
    super(message);
    this.name = 'FakeGpsError';
  }
}

function toMoneyString(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, value) : 0;
  return safe.toFixed(2);
}

function parseMoney(value: string | number | null | undefined): number {
  const num = typeof value === 'number' ? value : Number(value ?? 0);
  return Number.isFinite(num) ? num : 0;
}

export function haversineKmServer(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export async function logRegistro(
  tipo: string,
  descricao: string,
  valor?: number,
  admNome = 'ADM'
) {
  try {
    await db.insert(registros).values({
      tipo,
      admNome: String(admNome || 'ADM').trim().slice(0, 80),
      descricao,
      valor: valor !== undefined ? toMoneyString(valor) : null,
    });
  } catch (error) {
    console.error('Failed to insert registro:', error);
  }
}

export function normCityText(v: string | null | undefined): string {
  return String(v ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function cityMatchesTarget(
  entityCity: string | null | undefined,
  entityAddress: string | null | undefined,
  allowedCity: string
): boolean {
  const target = normCityText(allowedCity);
  if (!target) return true;
  const c = normCityText(entityCity);
  if (c) return c === target || c.includes(target) || target.includes(c);
  const addr = normCityText(entityAddress);
  return Boolean(addr && addr.includes(target));
}

let pricingConfigsEnsured = false;
let pricingConfigsInFlight: Promise<void> | null = null;
let lastBackgroundMaintenanceMs = 0;
let lastDriverPresenceSweepMs = 0;

export async function ensurePricingConfigs() {
  if (pricingConfigsEnsured) return;
  if (pricingConfigsInFlight) {
    await pricingConfigsInFlight;
    return;
  }

  pricingConfigsInFlight = (async () => {
    for (const cfg of PLATFORM_CONFIG_KEYS) {
      await db
        .insert(configuracoes)
        .values({
          chave: cfg.chave,
          valor: cfg.defaultValor,
          updatedAt: new Date(),
        })
        .onConflictDoNothing({ target: configuracoes.chave });
    }

    const [v3Done] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'btmfood_loja_v3_migrated'))
      .limit(1);

    if (!v3Done) {
      const updates: Array<{ chave: string; valor: string }> = [
        { chave: 'taxa_servico_entregador_proprio', valor: '0.00' },
        { chave: 'taxa_pedido_loja', valor: '0.00' },
        {
          chave: 'tabela_taxas_loja_json',
          valor: JSON.stringify(DEFAULT_GFOOD_STORE_FEE_TABLE),
        },
        { chave: 'btmfood_loja_v3_migrated', valor: 'true' },
      ];
      for (const item of updates) {
        await db
          .insert(configuracoes)
          .values({
            chave: item.chave,
            valor: item.valor,
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: configuracoes.chave,
            set: { valor: item.valor, updatedAt: new Date() },
          });
      }
    }

    const [frete490Done] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'btmfood_frete_490_22_migrated_v1'))
      .limit(1);

    if (!frete490Done) {
      const [pctRow, initRow, kmRow] = await Promise.all([
        db
          .select()
          .from(configuracoes)
          .where(eq(configuracoes.chave, 'taxa_entregador_app_pct'))
          .limit(1),
        db
          .select()
          .from(configuracoes)
          .where(eq(configuracoes.chave, 'entregador_app_taxa_inicial'))
          .limit(1),
        db
          .select()
          .from(configuracoes)
          .where(eq(configuracoes.chave, 'entregador_app_valor_km'))
          .limit(1),
      ]);
      const freteFixes: Array<{ chave: string; valor: string }> = [
        { chave: 'btmfood_frete_490_22_migrated_v1', valor: 'true' },
      ];
      if (!pctRow[0] || String(pctRow[0].valor ?? '').trim() === '25' || String(pctRow[0].valor ?? '').trim() === '25.00') {
        freteFixes.push({ chave: 'taxa_entregador_app_pct', valor: '22' });
      }
      const initVal = String(initRow[0]?.valor ?? '').trim();
      if (!initRow[0] || initVal === '3.5' || initVal === '3.50') {
        freteFixes.push({ chave: 'entregador_app_taxa_inicial', valor: '4.90' });
      }
      const kmVal = String(kmRow[0]?.valor ?? '').trim();
      if (!kmRow[0] || kmVal === '1' || kmVal === '1.0' || kmVal === '1.00') {
        freteFixes.push({ chave: 'entregador_app_valor_km', valor: '0.00' });
      }
      for (const fix of freteFixes) {
        await db
          .insert(configuracoes)
          .values({
            chave: fix.chave,
            valor: fix.valor,
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: configuracoes.chave,
            set: { valor: fix.valor, updatedAt: new Date() },
          });
      }
    }

    const [admInitDone] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_master_beto2103_v1_applied'))
      .limit(1);

    if (!admInitDone) {
      const initPass = process.env.ADM_INITIAL_PASSCODE?.trim();

      await db
        .insert(configuracoes)
        .values({
          chave: 'adm_master_email',
          valor: OWNER_BYPASS_EMAIL,
          updatedAt: new Date(),
        })
        .onConflictDoNothing({ target: configuracoes.chave });

      if (initPass) {
        const initHash = hashPasswordScrypt(initPass);
        const initEnc = encryptAdmSecret(initPass);
        for (const item of [
          { chave: 'adm_master_senha_hash', valor: initHash },
          { chave: 'adm_master_senha_enc', valor: initEnc },
          { chave: 'adm_master_beto2103_v1_applied', valor: 'true' },
        ]) {
          await db
            .insert(configuracoes)
            .values({
              chave: item.chave,
              valor: item.valor,
              updatedAt: new Date(),
            })
            .onConflictDoUpdate({
              target: configuracoes.chave,
              set: { valor: item.valor, updatedAt: new Date() },
            });
        }
      }
    }

    const [colabSynced] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'adm_colab_beto2103_synced_v1'))
      .limit(1);

    if (!colabSynced) {
      const [masterHashRow] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_senha_hash'))
        .limit(1);
      const [masterEmailRow] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'adm_master_email'))
        .limit(1);
      const resolvedMasterEmail = (
        masterEmailRow?.valor || OWNER_BYPASS_EMAIL
      )
        .trim()
        .toLowerCase();

      if (masterHashRow?.valor) {
        await db
          .update(colaboradores)
          .set({ senhaHash: masterHashRow.valor })
          .where(
            and(
              eq(colaboradores.email, resolvedMasterEmail),
              eq(colaboradores.isAdmin, true)
            )
          );
      }

      await db
        .insert(configuracoes)
        .values({
          chave: 'adm_colab_beto2103_synced_v1',
          valor: 'true',
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: configuracoes.chave,
          set: { valor: 'true', updatedAt: new Date() },
        });
    }

    const [pixPrivacyDone] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'pix_privacy_random_key_v1'))
      .limit(1);

    if (!pixPrivacyDone) {
      const [currentPixRow] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'chave_pix_plataforma'))
        .limit(1);

      if (
        !currentPixRow ||
        !currentPixRow.valor.trim() ||
        isEmailLikePixKey(currentPixRow.valor)
      ) {
        const freshRandomKey = generateRandomBtmPixKey();
        await db
          .insert(configuracoes)
          .values({
            chave: 'chave_pix_plataforma',
            valor: freshRandomKey,
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: configuracoes.chave,
            set: { valor: freshRandomKey, updatedAt: new Date() },
          });
      }

      const [currentReceiverRow] = await db
        .select()
        .from(configuracoes)
        .where(eq(configuracoes.chave, 'nome_recebedor_pix'))
        .limit(1);

      if (currentReceiverRow && isEmailLikePixKey(currentReceiverRow.valor)) {
        await db
          .update(configuracoes)
          .set({
            valor: PIX_CONFIG_DEFAULTS.nomeRecebedorPix,
            updatedAt: new Date(),
          })
          .where(eq(configuracoes.chave, 'nome_recebedor_pix'));
      }

      const emailPixOrders = await db
        .select({ id: pedidos.id })
        .from(pedidos)
        .where(like(pedidos.pixChaveUsada, '%@%'));

      for (const row of emailPixOrders) {
        await db
          .update(pedidos)
          .set({ pixChaveUsada: generateRandomBtmPixKey() })
          .where(eq(pedidos.id, row.id));
      }

      await db
        .insert(configuracoes)
        .values({
          chave: 'pix_privacy_random_key_v1',
          valor: 'true',
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: configuracoes.chave,
          set: { valor: 'true', updatedAt: new Date() },
        });
    }

    pricingConfigsEnsured = true;
  })();

  try {
    await pricingConfigsInFlight;
  } finally {
    pricingConfigsInFlight = null;
  }
}

const AUTO_BACKUP_LAST_KEY = 'backup_automatico_producao_ultimo';
const AUTO_BACKUP_HISTORY_KEY = 'backup_automatico_producao_historico';
const MAINTENANCE_MODE_KEY = 'modo_manutencao_ativo';
export const ADM_FACE_EXEMPT_DRIVERS_CONFIG_KEY = 'entregadores_dispensa_facial_adm_v1';

function parseAdmFaceExemptDriverIds(
  configs: Array<{ chave: string; valor: string }>
): Set<number> {
  const row = configs.find((c) => c.chave === ADM_FACE_EXEMPT_DRIVERS_CONFIG_KEY);
  if (!row?.valor) return new Set<number>();
  try {
    const parsed = JSON.parse(row.valor);
    if (!Array.isArray(parsed)) return new Set<number>();
    return new Set(
      parsed
        .map((v) => Number(v))
        .filter((n) => Number.isInteger(n) && n > 0)
    );
  } catch {
    return new Set<number>();
  }
}

export async function getAdmFaceExemptDriverIds(): Promise<Set<number>> {
  try {
    const [row] = await db
      .select({ chave: configuracoes.chave, valor: configuracoes.valor })
      .from(configuracoes)
      .where(eq(configuracoes.chave, ADM_FACE_EXEMPT_DRIVERS_CONFIG_KEY))
      .limit(1);
    return row ? parseAdmFaceExemptDriverIds([row]) : new Set<number>();
  } catch {
    return new Set<number>();
  }
}

async function markDriverAdmFaceExempt(entregadorId: number): Promise<void> {
  if (!Number.isInteger(entregadorId) || entregadorId <= 0) return;
  const ids = await getAdmFaceExemptDriverIds();
  ids.add(entregadorId);
  const valor = JSON.stringify(Array.from(ids));
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({
      chave: ADM_FACE_EXEMPT_DRIVERS_CONFIG_KEY,
      valor,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor, updatedAt: now },
    });
}

async function removeDriverAdmFaceExempt(entregadorId: number): Promise<void> {
  if (!Number.isInteger(entregadorId) || entregadorId <= 0) return;
  const ids = await getAdmFaceExemptDriverIds();
  if (!ids.has(entregadorId)) return;
  ids.delete(entregadorId);
  const valor = JSON.stringify(Array.from(ids));
  const now = new Date();
  await db
    .insert(configuracoes)
    .values({
      chave: ADM_FACE_EXEMPT_DRIVERS_CONFIG_KEY,
      valor,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor, updatedAt: now },
    });
}

let cachedMaintenanceMode = false;
let cachedMaintenanceModeAt = 0;
const MAINTENANCE_MODE_CACHE_TTL_MS = 5000;

function isTransientSqlConnectionError(error: unknown): boolean {
  const seen = new Set<unknown>();
  let cur: unknown = error;
  while (cur && typeof cur === 'object' && !seen.has(cur)) {
    seen.add(cur);
    const rec = cur as { code?: unknown; message?: unknown; cause?: unknown };
    const code = String(rec.code ?? '');
    const msg = String(rec.message ?? '');
    if (
      code === 'ENOENT' ||
      code === 'ECONNREFUSED' ||
      code === 'ECONNRESET' ||
      code === 'ETIMEDOUT' ||
      code === '57P01' ||
      msg.includes('.s.PGSQL.') ||
      msg.includes('Connection terminated unexpectedly')
    ) {
      return true;
    }
    cur = rec.cause;
  }
  return false;
}

export async function getMaintenanceMode(): Promise<boolean> {
  const now = Date.now();
  if (cachedMaintenanceModeAt > 0 && now - cachedMaintenanceModeAt < MAINTENANCE_MODE_CACHE_TTL_MS) {
    return cachedMaintenanceMode;
  }
  if (!isSqlProxySocketReady()) {
    return cachedMaintenanceMode;
  }
  try {
    const [row] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, MAINTENANCE_MODE_KEY))
      .limit(1);
    cachedMaintenanceMode = String(row?.valor ?? '').trim().toLowerCase() === 'true';
    cachedMaintenanceModeAt = Date.now();
    return cachedMaintenanceMode;
  } catch (error) {
    if (isTransientSqlConnectionError(error)) {
      return cachedMaintenanceMode;
    }
    console.error('Failed to read maintenance mode:', error);
    return cachedMaintenanceMode;
  }
}

export async function setMaintenanceMode(
  active: boolean,
  admNome = 'Administrador'
): Promise<{ maintenanceMode: boolean; updatedAt: string }> {
  const now = new Date();
  const valor = active ? 'true' : 'false';
  await db
    .insert(configuracoes)
    .values({
      chave: MAINTENANCE_MODE_KEY,
      valor,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: { valor, updatedAt: now },
    });

  cachedMaintenanceMode = active;
  cachedMaintenanceModeAt = Date.now();

  await logRegistro(
    'MANUTENCAO',
    active
      ? `Modo MANUTENÇÃO ATIVADO por ${admNome} — aplicativo bloqueado para clientes, entregadores e lojas.`
      : `Modo MANUTENÇÃO DESATIVADO por ${admNome} — aplicativo liberado normalmente.`
  );

  return { maintenanceMode: active, updatedAt: now.toISOString() };
}

function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function createAutomaticProductionBackup(motivo = 'ATUALIZACAO_AUTOMATICA') {
  try {
    const [allLojasRaw, allEntregadoresRaw, allClientesRaw, allPedidosRaw] = await Promise.all([
      db.select().from(lojas).orderBy(lojas.id),
      db.select().from(entregadores).orderBy(entregadores.id),
      db.select().from(clientes).orderBy(clientes.id),
      db.select().from(pedidos).orderBy(pedidos.id),
    ]);

    const snapshot = {
      ambiente: AMBIENTE,
      motivo,
      criadoEm: new Date().toISOString(),
      totais: {
        lojas: allLojasRaw.length,
        entregadores: allEntregadoresRaw.length,
        clientes: allClientesRaw.length,
        pedidos: allPedidosRaw.length,
      },
      lojas: allLojasRaw.map(({ senhaHash: _s, ...safe }) => safe),
      entregadores: allEntregadoresRaw.map(
        ({ senhaHash: _s, codigoSemCameraHash: _c, ...safe }) => safe
      ),
      clientes: allClientesRaw.map(({ senhaHash: _s, ...safe }) => safe),
      pedidos: allPedidosRaw,
    };

    const snapshotJson = JSON.stringify(snapshot);
    await db
      .insert(configuracoes)
      .values({
        chave: AUTO_BACKUP_LAST_KEY,
        valor: snapshotJson,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: configuracoes.chave,
        set: { valor: snapshotJson, updatedAt: new Date() },
      });

    const [histRow] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, AUTO_BACKUP_HISTORY_KEY))
      .limit(1);
    let history: Array<{ criadoEm: string; motivo: string; totais: typeof snapshot.totais }> = [];
    if (histRow?.valor) {
      try {
        const parsed = JSON.parse(histRow.valor);
        if (Array.isArray(parsed)) history = parsed;
      } catch {
        history = [];
      }
    }
    const nextHistory = [
      { criadoEm: snapshot.criadoEm, motivo, totais: snapshot.totais },
      ...history,
    ].slice(0, 10);
    await db
      .insert(configuracoes)
      .values({
        chave: AUTO_BACKUP_HISTORY_KEY,
        valor: JSON.stringify(nextHistory),
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: configuracoes.chave,
        set: { valor: JSON.stringify(nextHistory), updatedAt: new Date() },
      });

    return snapshot;
  } catch (error) {
    console.error('Automatic production backup failed:', error);
    return null;
  }
}

export async function buildLojasBackupCsv(options?: { allowedCity?: string }) {
  const allLojasRaw = await db.select().from(lojas).orderBy(lojas.id);
  const lockedCity = String(options?.allowedCity ?? '').trim();
  const filteredLojas = lockedCity
    ? allLojasRaw.filter((l) => cityMatchesTarget(l.cidade, l.endereco, lockedCity))
    : allLojasRaw;

  const headers = [
    'ID',
    'Nome',
    'Categoria',
    'Categoria Outro',
    'Status',
    'Aprovada ADM',
    'CPF/CNPJ',
    'E-mail',
    'E-mail Verificado',
    'Chave PIX',
    'Endereço',
    'Cidade',
    'Estado',
    'Tempo Entrega',
    'Taxa Entrega (R$)',
    'Comissão (%)',
    'Saldo a Receber (R$)',
    'Saldo Devedor (R$)',
    'Total Pago (R$)',
    'Entregador Próprio',
    'Plano Mensalista',
    'Qtd Itens Cardápio',
    'Cardápio (JSON)',
    'Criada em',
  ];

  const rows = filteredLojas.map((l) => [
    l.id,
    l.nome,
    l.categoria,
    l.categoriaOutro || '',
    l.ativa ? 'Ativa' : 'Pausada',
    l.aprovadoAdm ? 'Sim' : 'Pendente',
    l.documento || '',
    l.email || '',
    l.emailVerificado ? 'Sim' : 'Não',
    l.chavePix || '',
    l.endereco || '',
    l.cidade || '',
    l.estado || '',
    l.tempoEntrega || '',
    l.taxaEntrega ?? '0.00',
    l.comissaoPct ?? '0.00',
    l.saldoReceber ?? '0.00',
    l.saldoDevedor ?? '0.00',
    l.totalPago ?? '0.00',
    l.usaEntregadorProprio ? 'Sim' : 'Não',
    l.planoMensalista ? 'Sim' : 'Não',
    Array.isArray(l.cardapio) ? l.cardapio.length : 0,
    JSON.stringify(Array.isArray(l.cardapio) ? l.cardapio : []),
    l.createdAt ? new Date(l.createdAt).toISOString() : '',
  ]);

  const csvLines = [
    headers.map(sanitizeCsvCell).join(';'),
    ...rows.map((row) => row.map(sanitizeCsvCell).join(';')),
  ];
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10);
  return {
    filename: `btmfood-backup-lojas-producao-${datePart}.csv`,
    csv: '\uFEFF' + csvLines.join('\r\n'),
    totalLojas: filteredLojas.length,
    ambiente: AMBIENTE,
    generatedAt: now.toISOString(),
  };
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const INACTIVITY_WARN_GRACE_MS = 24 * 60 * 60 * 1000;

async function processEntregadorInactivity30Days() {
  const activeDrivers = await db.select().from(entregadores);
  const now = new Date();
  const nowMs = now.getTime();

  for (const ent of activeDrivers) {
    if (ent.status === 'RESERVA') continue;

    const lastActivity =
      ent.ultimaAtividadeEm ?? ent.ultimoLoginEm ?? ent.gpsUpdatedAt ?? ent.createdAt;
    if (!lastActivity) continue;

    const inactiveMs = nowMs - lastActivity.getTime();
    if (inactiveMs < THIRTY_DAYS_MS) continue;

    if (!ent.avisoInatividadeEm) {
      await db
        .update(entregadores)
        .set({ avisoInatividadeEm: now })
        .where(eq(entregadores.id, ent.id));

      await logRegistro(
        'AVISO_INATIVIDADE',
        `Aviso de 30 dias de inatividade emitido para ${ent.nome} antes de retornar para RESERVA.`
      );

      if (isValidEmail(ent.email)) {
        await sendSecurityAlertEmail({
          to: ent.email,
          nome: ent.nome,
          subject: 'BTMFood — Aviso de inatividade (30 dias)',
          headline: 'Você está há 30 dias sem atividade no BTMFood.',
          details:
            'Após este aviso, sua conta retornará automaticamente para a RESERVA se não houver login ou corrida.',
        }).catch(() => {});
      }
    } else if (nowMs - ent.avisoInatividadeEm.getTime() >= INACTIVITY_WARN_GRACE_MS) {
      await db
        .update(entregadores)
        .set({
          status: 'RESERVA',
          gpsAtivo: false,
        })
        .where(eq(entregadores.id, ent.id));

    await logRegistro(
        'ENTREGADOR_STATUS',
        `Entregador ${ent.nome} retornou para RESERVA após aviso de 30 dias de inatividade.`
      );
    }
  }
}

/**
 * Marca automaticamente como OFFLINE (gpsAtivo = false) qualquer entregador
 * que ficou preso como ONLINE sem enviar batimento de GPS dentro do TTL.
 * Mantém gpsUpdatedAt intacto para registrar corretamente a última vez em que esteve ativo.
 */
export async function expireStaleOnlineEntregadores(nowMs: number = Date.now()) {
  try {
    const candidates = await db
      .select({
        id: entregadores.id,
        status: entregadores.status,
        gpsAtivo: entregadores.gpsAtivo,
        gpsUpdatedAt: entregadores.gpsUpdatedAt,
      })
      .from(entregadores)
      .where(eq(entregadores.gpsAtivo, true));

    const onlineWithoutGps = await db
      .select({
        id: entregadores.id,
        status: entregadores.status,
        gpsAtivo: entregadores.gpsAtivo,
        gpsUpdatedAt: entregadores.gpsUpdatedAt,
      })
      .from(entregadores)
      .where(eq(entregadores.status, 'ONLINE'));

    const seen = new Set<number>();
    const combined = [...candidates, ...onlineWithoutGps].filter((row) => {
      if (seen.has(row.id)) return false;
      seen.add(row.id);
      return true;
    });

    for (const ent of combined) {
      if (ent.status === 'RESERVA') {
        if (ent.gpsAtivo) {
          await db
            .update(entregadores)
            .set({ gpsAtivo: false })
            .where(eq(entregadores.id, ent.id));
        }
        continue;
      }

      // Não interrompe entregador com corrida ativa em andamento (EM_ROTA)
      if (ent.status === 'EM_ROTA') continue;

      const fresh =
        ent.gpsAtivo &&
        isDriverHeartbeatFresh(
          ent.gpsUpdatedAt,
          nowMs,
          DRIVER_ONLINE_HEARTBEAT_TTL_MS
        );

      if (!fresh && (ent.status === 'ONLINE' || ent.gpsAtivo)) {
        await db
          .update(entregadores)
          .set({
            status: 'OFFLINE',
            gpsAtivo: false,
          })
          .where(eq(entregadores.id, ent.id));
      }
    }
  } catch (err) {
    console.warn('Falha ao expirar entregadores ONLINE sem batimento GPS:', err);
  }
}


async function hasOtherActiveDriverOrdersDb(
  driverId: number,
  excludePedidoId: number
): Promise<boolean> {
  const rows = await db
    .select({ id: pedidos.id })
    .from(pedidos)
    .where(and(eq(pedidos.entregadorId, driverId), eq(pedidos.status, 'EM_ENTREGA')));
  return rows.some((r) => r.id !== excludePedidoId);
}

async function findEligibleProximityDriversForPedido(params: {
  loja: typeof lojas.$inferSelect | undefined;
  entregadoresList: Array<typeof entregadores.$inferSelect>;
  recusadoPorIds: number[];
  tipoEntrega?: string | null;
  entregadorOrigem?: string | null;
  destinoLat?: number | null;
  destinoLng?: number | null;
  nowMs?: number;
  platformRules?: GfoodPlatformRules;
}) {
  const {
    loja,
    entregadoresList,
    recusadoPorIds,
    tipoEntrega = 'ENTREGA',
    entregadorOrigem = 'APP',
    destinoLat = null,
    destinoLng = null,
    nowMs = Date.now(),
  } = params;

  if (
    !loja ||
    loja.aprovadoAdm === false ||
    tipoEntrega === 'RETIRADA' ||
    entregadorOrigem === 'PROPRIO'
  ) {
    return [];
  }

  const hasValidDestino =
    typeof destinoLat === 'number' &&
    Number.isFinite(destinoLat) &&
    typeof destinoLng === 'number' &&
    Number.isFinite(destinoLng) &&
    (destinoLat !== 0 || destinoLng !== 0);

  const routeKm = hasValidDestino
    ? haversineKmServer(
        loja.lat,
        loja.lng,
        destinoLat as number,
        destinoLng as number
      )
    : 0;

  const activeDeliveryRows = await db
    .select({
      id: pedidos.id,
      lojaId: pedidos.lojaId,
      entregadorId: pedidos.entregadorId,
      destinoLat: pedidos.destinoLat,
      destinoLng: pedidos.destinoLng,
      coletadoLojaEm: pedidos.coletadoLojaEm,
      chegouClienteEm: pedidos.chegouClienteEm,
      tipoEntrega: pedidos.tipoEntrega,
      entregadorOrigem: pedidos.entregadorOrigem,
    })
    .from(pedidos)
    .where(eq(pedidos.status, 'EM_ENTREGA'));

  const recusados = new Set(recusadoPorIds);
  return entregadoresList
    .filter((e) => {
      const inativoCooldown = e.inativoAte && e.inativoAte.getTime() > nowMs;
      if (
        inativoCooldown ||
        !e.gpsAtivo ||
        !isDriverHeartbeatFresh(e.gpsUpdatedAt, nowMs) ||
        e.lat === null ||
        e.lng === null ||
        recusados.has(e.id)
      ) {
        return false;
      }
      if (e.status === 'ONLINE') return true;
      if (e.status === 'EM_ROTA' && hasValidDestino) {
        const driverActive = activeDeliveryRows
          .filter(
            (r) =>
              r.entregadorId === e.id &&
              r.tipoEntrega !== 'RETIRADA' &&
              r.entregadorOrigem !== 'PROPRIO'
          )
          .map((r) => ({
            id: r.id,
            lojaId: r.lojaId,
            destinoLat: Number(r.destinoLat ?? 0),
            destinoLng: Number(r.destinoLng ?? 0),
            coletadoLojaEm: r.coletadoLojaEm ? r.coletadoLojaEm.toISOString() : null,
            chegouClienteEm: r.chegouClienteEm ? r.chegouClienteEm.toISOString() : null,
          }));
        if (driverActive.length > 0) {
          return canDriverAcceptBatchOrder(
            {
              lojaId: loja.id,
              destinoLat: destinoLat as number,
              destinoLng: destinoLng as number,
              tipoEntrega: tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA',
              entregadorOrigem: entregadorOrigem === 'PROPRIO' ? 'PROPRIO' : 'APP',
            },
            driverActive
          ).allowed;
        }
      }
      return false;
    })
    .map((e) => {
      const reach = getEffectiveDriverMaxKm(
        { veiculo: e.veiculo },
        loja as unknown as { raioEntregadorKm?: number | null },
        params.platformRules,
        MAX_DISPATCH_RADIUS_KM
      );
      return {
        entregador: e,
        maxKm: reach.effectiveMaxKm,
        distanciaKm: haversineKmServer(
          loja.lat,
          loja.lng,
          e.lat as number,
          e.lng as number
        ),
        distanciaClienteKm: hasValidDestino
          ? haversineKmServer(
              destinoLat as number,
              destinoLng as number,
              e.lat as number,
              e.lng as number
            )
          : 0,
      };
    })
    .filter(
      (item) =>
        item.distanciaKm <= item.maxKm &&
        (!hasValidDestino ||
          (routeKm <= item.maxKm && item.distanciaClienteKm <= item.maxKm))
    )
    .sort((a, b) => {
      if (a.distanciaKm !== b.distanciaKm) {
        return a.distanciaKm - b.distanciaKm;
      }
      return (a.entregador.nivel ?? 1) - (b.entregador.nivel ?? 1);
    });
}

export async function processOrderDispatchTimeouts() {
  try {
    const [allConfigs, allLojas, allEntregadores, activePedidos] =
      await Promise.all([
        db.select().from(configuracoes),
        db.select().from(lojas),
        db.select().from(entregadores),
        db.select().from(pedidos),
      ]);

    const { acceptSeconds, pickupMinutes } =
      parseDispatchTimeoutRules(allConfigs);
    const acceptMs = acceptSeconds * 1000;
    const pickupMs = pickupMinutes * 60 * 1000;
    const now = new Date();
    const nowMs = now.getTime();

    const lojaById = new Map(allLojas.map((l) => [l.id, l]));
    const entregadorById = new Map(allEntregadores.map((e) => [e.id, e]));

    // 1. Verifica atraso de coleta na loja (padrão 10 min após aceite do entregador)
    for (const pedido of activePedidos) {
      if (
        pedido.status === 'EM_ENTREGA' &&
        pedido.tipoEntrega !== 'RETIRADA' &&
        pedido.entregadorOrigem === 'APP' &&
        pedido.entregadorId !== null &&
        !pedido.coletadoLojaEm &&
        pedido.trocaVeiculoStatus !== 'PENDENTE'
      ) {
        const acceptedAt =
          pedido.aceitoEntregadorEm ?? pedido.updatedAt ?? pedido.createdAt;
        if (acceptedAt && nowMs - acceptedAt.getTime() >= pickupMs) {
          const oldDriverId = pedido.entregadorId;
          const oldDriver = entregadorById.get(oldDriverId);
          if (oldDriver) {
            const restoredStatus = oldDriver.gpsAtivo ? 'ONLINE' : 'OFFLINE';
            await db
              .update(entregadores)
              .set({ status: restoredStatus })
              .where(eq(entregadores.id, oldDriverId));
            oldDriver.status = restoredStatus;
          }

          const currentRecusados = Array.isArray(pedido.recusadoPorIds)
            ? pedido.recusadoPorIds
            : [];
          const nextRecusados = currentRecusados.includes(oldDriverId)
            ? currentRecusados
            : [...currentRecusados, oldDriverId];

          const loja = lojaById.get(pedido.lojaId);
          const queue = await findEligibleProximityDriversForPedido({
            loja,
            entregadoresList: allEntregadores,
            recusadoPorIds: nextRecusados,
            tipoEntrega: pedido.tipoEntrega,
            entregadorOrigem: pedido.entregadorOrigem,
            destinoLat: pedido.destinoLat,
            destinoLng: pedido.destinoLng,
            nowMs,
          });
          const nextDriver = queue[0]?.entregador ?? null;

          await db
            .update(pedidos)
            .set({
              status: 'PRONTO',
              entregadorId: null,
              recusadoPorIds: nextRecusados,
              aceitoEntregadorEm: null,
              coletadoLojaEm: null,
              chamadaEntregadorId: nextDriver?.id ?? null,
              chamadaIniciadaEm: nextDriver ? now : null,
              updatedAt: now,
            })
            .where(eq(pedidos.id, pedido.id));

          pedido.status = 'PRONTO';
          pedido.entregadorId = null;
          pedido.recusadoPorIds = nextRecusados;
          pedido.chamadaEntregadorId = nextDriver?.id ?? null;
          pedido.chamadaIniciadaEm = nextDriver ? now : null;

          await logRegistro(
            'TIMEOUT_COLETA',
            `Pedido #${pedido.id}: ${
              oldDriver?.nome ?? `Entregador #${oldDriverId}`
            } passou de ${pickupMinutes} min sem buscar na loja. Pedido voltou para PRONTO e foi passado para ${
              nextDriver ? nextDriver.nome : 'a fila disponível'
            }.`
          );
        }
      }
    }

    // 2. Verifica tempo de aceite para pedidos PRONTO ou AGUARDANDO_ENTREGADOR
    for (const pedido of activePedidos) {
      if (
        (pedido.status !== 'PRONTO' &&
          pedido.status !== 'AGUARDANDO_ENTREGADOR') ||
        pedido.entregadorId !== null ||
        pedido.tipoEntrega === 'RETIRADA' ||
        pedido.entregadorOrigem === 'PROPRIO'
      ) {
        continue;
      }

      // Se a loja chamou entregador (AGUARDANDO_ENTREGADOR) e passaram 2 minutos sem ninguém aceitar, volta para PRONTO
      if (
        pedido.status === 'AGUARDANDO_ENTREGADOR' &&
        pedido.chamadaIniciadaEm &&
        nowMs - pedido.chamadaIniciadaEm.getTime() >= DRIVER_CALL_TIMEOUT_MS
      ) {
        await db
          .update(pedidos)
          .set({
            status: 'PRONTO',
            recusadoPorIds: [],
            chamadaEntregadorId: null,
            chamadaIniciadaEm: null,
            updatedAt: now,
          })
          .where(eq(pedidos.id, pedido.id));

        pedido.status = 'PRONTO';
        pedido.recusadoPorIds = [];
        pedido.chamadaEntregadorId = null;
        pedido.chamadaIniciadaEm = null;

        await logRegistro(
          'CHAMADA_EXPIRADA',
          `Pedido #${pedido.id}: nenhum entregador aceitou em 2 minutos; botão "Chamar Entregador" liberado novamente.`
        );
        continue;
      }

      const loja = lojaById.get(pedido.lojaId);
      const currentRecusados = Array.isArray(pedido.recusadoPorIds)
        ? pedido.recusadoPorIds
        : [];
      const queue = await findEligibleProximityDriversForPedido({
        loja,
        entregadoresList: allEntregadores,
        recusadoPorIds: currentRecusados,
        tipoEntrega: pedido.tipoEntrega,
        entregadorOrigem: pedido.entregadorOrigem,
        destinoLat: pedido.destinoLat,
        destinoLng: pedido.destinoLng,
        nowMs,
      });

      // Se nenhum outro entregador está disponível porque o único disponível não atendeu,
      // após 1 minuto limpa recusadoPorIds e volta o pedido automaticamente para ele.
      if (queue.length === 0 && currentRecusados.length > 0) {
        const lastUpdateMs = pedido.updatedAt?.getTime() ?? 0;
        if (lastUpdateMs > 0 && nowMs - lastUpdateMs >= DRIVER_RETRY_ALONE_MS) {
          const freshQueue = await findEligibleProximityDriversForPedido({
            loja,
            entregadoresList: allEntregadores,
            recusadoPorIds: [],
            tipoEntrega: pedido.tipoEntrega,
            entregadorOrigem: pedido.entregadorOrigem,
            destinoLat: pedido.destinoLat,
            destinoLng: pedido.destinoLng,
            nowMs,
          });
          const retryDriver = freshQueue[0]?.entregador ?? null;
          if (retryDriver) {
            await db
              .update(pedidos)
              .set({
                recusadoPorIds: [],
                chamadaEntregadorId: retryDriver.id,
                chamadaIniciadaEm: now,
                updatedAt: now,
              })
              .where(eq(pedidos.id, pedido.id));
            await logRegistro(
              'DESPACHO_RECONVOCACAO',
              `Pedido #${pedido.id}: sem outro entregador disponível após 1 minuto; tocando novamente para ${retryDriver.nome}.`
            );
          }
        }
        continue;
      }

      const currentCalledIsEligible =
        pedido.chamadaEntregadorId !== null &&
        queue.some((q) => q.entregador.id === pedido.chamadaEntregadorId);

      if (!currentCalledIsEligible) {
        const nextDriver = queue[0]?.entregador ?? null;
        const nextId = nextDriver?.id ?? null;
        const nextStarted =
          pedido.status === 'AGUARDANDO_ENTREGADOR'
            ? pedido.chamadaIniciadaEm ?? now
            : nextDriver
            ? now
            : null;
        if (
          (pedido.chamadaEntregadorId ?? null) !== nextId ||
          (nextStarted && !pedido.chamadaIniciadaEm)
        ) {
          await db
            .update(pedidos)
            .set({
              chamadaEntregadorId: nextId,
              chamadaIniciadaEm: nextStarted,
            })
            .where(eq(pedidos.id, pedido.id));
        }
        continue;
      }

      if (!pedido.chamadaIniciadaEm) {
        await db
          .update(pedidos)
          .set({ chamadaIniciadaEm: now })
          .where(eq(pedidos.id, pedido.id));
        continue;
      }

      // Em AGUARDANDO_ENTREGADOR, se só existe 1 entregador elegível, mantém o tempo completo de 2 minutos
      if (
        pedido.status === 'AGUARDANDO_ENTREGADOR' &&
        queue.length <= 1
      ) {
        continue;
      }

      if (nowMs - pedido.chamadaIniciadaEm.getTime() >= acceptMs) {
        const expiredId = pedido.chamadaEntregadorId as number;
        const nextRecusados = currentRecusados.includes(expiredId)
          ? currentRecusados
          : [...currentRecusados, expiredId];
        const nextQueue = await findEligibleProximityDriversForPedido({
          loja,
          entregadoresList: allEntregadores,
          recusadoPorIds: nextRecusados,
          tipoEntrega: pedido.tipoEntrega,
          entregadorOrigem: pedido.entregadorOrigem,
          destinoLat: pedido.destinoLat,
          destinoLng: pedido.destinoLng,
          nowMs,
        });
        const nextDriver = nextQueue[0]?.entregador ?? null;
        const expiredDriverName =
          entregadorById.get(expiredId)?.nome ?? `Entregador #${expiredId}`;

        await db
          .update(pedidos)
          .set({
            recusadoPorIds: nextRecusados,
            chamadaEntregadorId: nextDriver?.id ?? null,
            chamadaIniciadaEm:
              pedido.status === 'AGUARDANDO_ENTREGADOR'
                ? pedido.chamadaIniciadaEm ?? now
                : nextDriver
                ? now
                : null,
            updatedAt: now,
          })
          .where(eq(pedidos.id, pedido.id));

        await logRegistro(
          'DESPACHO_TIMEOUT',
          `Pedido #${pedido.id}: ${expiredDriverName} não aceitou em ${acceptSeconds}s; ${
            nextDriver
              ? `chamada passou para ${nextDriver.nome}`
              : 'aguardando próximo entregador online'
          }.`
        );
      }
    }
  } catch (error) {
    console.warn('Could not process dispatch timeouts:', error);
  }
}

export async function getBootstrapData(
  callerPortal: AppMode = 'CLIENTE',
  options?: { allowedCity?: string; callerTargetId?: number | null }
) {
  try {
    await ensurePricingConfigs();
    const nowMs = Date.now();
    if (nowMs - lastDriverPresenceSweepMs > 10_000) {
      lastDriverPresenceSweepMs = nowMs;
      await expireStaleOnlineEntregadores(nowMs);
    }
    if (nowMs - lastBackgroundMaintenanceMs > 20000) {
      lastBackgroundMaintenanceMs = nowMs;
      await processEntregadorInactivity30Days();
      await processOrderDispatchTimeouts();
    }

    const [
      allLojasRaw,
      allEntregadoresRaw,
      allEntregadorLogins,
      allClientesRaw,
      allColaboradoresRaw,
      allPedidosRaw,
      allRegistros,
      allConfigs,
      allChamados,
      allMensagens,
      allCupons,
      allNotificacoes,
      allFeedbacks,
      allSociosRaw,
    ] = await Promise.all([
      db.select().from(lojas).orderBy(lojas.id),
      db.select().from(entregadores).orderBy(desc(entregadores.id)),
      db
        .select()
        .from(entregadorLogins)
        .orderBy(desc(entregadorLogins.id))
        .limit(100),
      db.select().from(clientes).orderBy(desc(clientes.id)),
      db.select().from(colaboradores).orderBy(desc(colaboradores.id)),
      db.select().from(pedidos).orderBy(desc(pedidos.id)),
      db.select().from(registros).orderBy(desc(registros.id)).limit(200),
      db.select().from(configuracoes).orderBy(configuracoes.id),
      db.select().from(chamadosSuporte).orderBy(desc(chamadosSuporte.id)),
      db.select().from(pedidoMensagens).orderBy(pedidoMensagens.id).limit(500),
      db.select().from(cupons).orderBy(desc(cupons.id)),
      db.select().from(notificacoes).orderBy(desc(notificacoes.id)).limit(150),
      db.select().from(feedbacks).orderBy(desc(feedbacks.id)).limit(100),
      db.select().from(socios).orderBy(desc(socios.id)),
    ]);

    const isAdmCaller = callerPortal === 'ADM';
    const lockedCity = String(options?.allowedCity ?? '').trim();
    const aguaGasFeeMap = parseAguaGasDeliveryFeeMap(allConfigs);
    const deliverySwitchMap = parseDeliveryModeSwitchMap(allConfigs);

    let allLojas = allLojasRaw.map(({ senhaHash: _s, ...safe }) => {
      const isAguaGas = isAguaEGasCategory(safe.categoria);
      const feeCfg = resolveAguaGasDeliveryFeeForLoja(safe, aguaGasFeeMap);
      const switchStatus = resolveDeliveryModeSwitchStatus(
        safe.id,
        deliverySwitchMap
      );
      return {
        ...safe,
        ...(isAguaGas
          ? {
              usaEntregadorProprio: true,
              comissaoPct: AGUA_E_GAS_COMMISSION_PCT.toFixed(2),
            }
          : {}),
        taxaEntregaModo: feeCfg.modo,
        taxaEntregaValor: feeCfg.valor,
        ...switchStatus,
      };
    });
    const admFaceExemptIds = parseAdmFaceExemptDriverIds(allConfigs);
    let allEntregadores = allEntregadoresRaw.map(
      ({ codigoSemCameraHash: _omit, senhaHash: _s, ...safe }) => ({
        ...safe,
        dispensaReconhecimentoFacial: admFaceExemptIds.has(safe.id),
      })
    );
    let allClientes = allClientesRaw.map(({ senhaHash: _s, ...safe }) => safe);
    let allColaboradores = isAdmCaller
      ? allColaboradoresRaw.map(({ senhaHash: _s, ...safe }) => safe)
      : [];
    const allSociosSafe = allSociosRaw.map(({ senhaHash: _s, ...safe }) => safe);
    const allConfigsFiltered = allConfigs
      .filter(
        (c) =>
          c.chave !== 'adm_master_senha_hash' &&
          c.chave !== 'adm_master_senha_enc' &&
          c.chave !== 'adm_master_beto2103_v1_applied' &&
          c.chave !== 'adm_colab_beto2103_synced_v1' &&
          c.chave !== 'pix_privacy_random_key_v1' &&
          c.chave !== 'mp_access_token_test_enc' &&
          c.chave !== 'mp_access_token_prod_enc' &&
          c.chave !== ADM_FACE_EXEMPT_DRIVERS_CONFIG_KEY &&
          !c.chave.startsWith('cliente_active_session_v1_') &&
          !c.chave.startsWith('signature_review_v1_') &&
          c.chave !== PEDIDO_DELIVERY_META_CONFIG_KEY &&
          c.chave !== AUTO_BACKUP_LAST_KEY &&
          c.chave !== AUTO_BACKUP_HISTORY_KEY &&
          c.chave !== CAIXA_PIN_CONFIG_KEY &&
          (isAdmCaller ||
            (c.chave !== 'adm_master_email' &&
              c.chave !== 'btm_cartoes_presente_v1' &&
              c.chave !== 'btm_recargas_saldo_v1' &&
              c.chave !== CAIXA_MOVIMENTACOES_CONFIG_KEY))
      )
      .map((c) => {
        if (c.chave === 'chave_pix_plataforma') {
          return {
            ...c,
            valor: sanitizePublicPixKey(
              c.valor,
              PIX_CONFIG_DEFAULTS.chavePixPlataforma
            ),
          };
        }
        if (c.chave === 'nome_recebedor_pix' && isEmailLikePixKey(c.valor)) {
          return {
            ...c,
            valor: PIX_CONFIG_DEFAULTS.nomeRecebedorPix,
          };
        }
        return c;
      });

    const pedidoDeliveryMetaMap = parsePedidoDeliveryMetaMapRepo(allConfigs);

    // Reverte automaticamente chamadas de entregador que passaram de 2 minutos sem aceite
    // e conclui automaticamente entregas sem confirmação do cliente após 3 horas
    for (const p of allPedidosRaw) {
      if (
        p.status === 'AGUARDANDO_ENTREGADOR' &&
        p.entregadorId === null &&
        p.chamadaIniciadaEm &&
        nowMs - p.chamadaIniciadaEm.getTime() >= DRIVER_CALL_TIMEOUT_MS
      ) {
        await db
          .update(pedidos)
          .set({
            status: 'PRONTO',
            recusadoPorIds: [],
            chamadaEntregadorId: null,
            chamadaIniciadaEm: null,
            updatedAt: new Date(nowMs),
          })
          .where(eq(pedidos.id, p.id));
        p.status = 'PRONTO';
        p.recusadoPorIds = [];
        p.chamadaEntregadorId = null;
        p.chamadaIniciadaEm = null;
      }

      if (p.status === 'ENTREGUE' && !p.clienteConfirmouRecebimento) {
        const meta = pedidoDeliveryMetaMap[String(p.id)];
        const refMs = meta?.entregueEm
          ? Date.parse(meta.entregueEm)
          : p.updatedAt instanceof Date
          ? p.updatedAt.getTime()
          : Date.parse(String(p.updatedAt));
        if (Number.isFinite(refMs) && nowMs - refMs >= DELIVERY_AUTO_CONFIRM_MS) {
          await db
            .update(pedidos)
            .set({
              clienteConfirmouRecebimento: true,
              updatedAt: new Date(nowMs),
            })
            .where(eq(pedidos.id, p.id));
          await upsertPedidoDeliveryMetaRepo(p.id, {
            confirmadoAutomaticamenteApp: true,
          });
          p.clienteConfirmouRecebimento = true;
          pedidoDeliveryMetaMap[String(p.id)] = {
            ...(meta ?? {}),
            confirmadoAutomaticamenteApp: true,
          };
        }
      }
    }

    // Privacidade estrita: avaliação em estrelas do entregador visível para ADM e para o próprio CLIENTE;
    // nunca expor email pessoal em pixChaveUsada
    const isClientCaller = callerPortal === 'CLIENTE';
    let allPedidos = allPedidosRaw.map((p) => {
      const safePixChave = isEmailLikePixKey(p.pixChaveUsada)
        ? `btmfood-p${String(p.id).padStart(3, '0')}-92md-pagamento`
        : p.pixChaveUsada;
      const meta = pedidoDeliveryMetaMap[String(p.id)];
      const enriched = {
        ...p,
        pixChaveUsada: safePixChave,
        entregueEm: meta?.entregueEm ?? null,
        avaliacaoLoja: meta?.avaliacaoLoja ?? null,
        avaliadoEm: meta?.avaliadoEm ?? null,
        confirmadoAutomaticamenteApp: Boolean(meta?.confirmadoAutomaticamenteApp),
      };
      return isAdmCaller || isClientCaller
        ? enriched
        : { ...enriched, avaliacaoEntregador: null };
    });
    let scopedMensagens = allMensagens;
    let scopedCupons = allCupons;
    let scopedNotificacoes = allNotificacoes;
    let scopedLogins = allEntregadorLogins;
    let scopedRegistros = allRegistros;
    let scopedSocios = isAdmCaller ? allSociosSafe : [];

    if (lockedCity) {
      allLojas = allLojas.filter((l) =>
        cityMatchesTarget(l.cidade, l.endereco, lockedCity)
      );
      const allowedLojaIds = new Set(allLojas.map((l) => l.id));

      allEntregadores = allEntregadores.filter((e) =>
        cityMatchesTarget(e.cidade, e.endereco, lockedCity)
      );
      const allowedDriverIds = new Set(allEntregadores.map((e) => e.id));

      allClientes = allClientes.filter((c) =>
        cityMatchesTarget(c.cidade, c.enderecoPadrao, lockedCity)
      );
      const allowedClientIds = new Set(allClientes.map((c) => c.id));

      allPedidos = allPedidos.filter(
        (p) =>
          allowedLojaIds.has(p.lojaId) ||
          cityMatchesTarget('', p.enderecoEntrega, lockedCity)
      );
      const allowedOrderIds = new Set(allPedidos.map((p) => p.id));

      scopedMensagens = allMensagens.filter((m) => allowedOrderIds.has(m.pedidoId));
      scopedLogins = allEntregadorLogins.filter(
        (l) => l.entregadorId !== null && allowedDriverIds.has(l.entregadorId)
      );

      scopedCupons = allCupons.filter((c) => {
        if (c.cidade) return cityMatchesTarget(c.cidade, '', lockedCity);
        if (c.clienteId) return allowedClientIds.has(c.clienteId);
        if (c.lojaId) return allowedLojaIds.has(c.lojaId);
        if (Array.isArray(c.lojasIds) && c.lojasIds.length > 0) {
          return c.lojasIds.some((id) => allowedLojaIds.has(id));
        }
        return true;
      });

      scopedNotificacoes = allNotificacoes.filter((n) => {
        if (n.cidade) return cityMatchesTarget(n.cidade, '', lockedCity);
        return true;
      });

      allColaboradores = [];
      scopedSocios = [];
      scopedRegistros = [];
    }

    const callerTargetId =
      typeof options?.callerTargetId === 'number' &&
      Number.isInteger(options.callerTargetId) &&
      options.callerTargetId > 0
        ? options.callerTargetId
        : null;

    let scopedChamados = allChamados;

    // Strict per-user scoping so CLIENTE never sees other clients' profiles/chats
    // and LOJA strictly sees only their own real store from DB by ID.
    if (callerPortal === 'CLIENTE' && callerTargetId) {
      allClientes = allClientes.filter((c) => c.id === callerTargetId);
      allPedidos = allPedidos.filter((p) => p.clienteId === callerTargetId);
      const ownOrderIds = new Set(allPedidos.map((p) => p.id));
      scopedMensagens = scopedMensagens.filter((m) => ownOrderIds.has(m.pedidoId));
      const myCliente = allClientes[0];
      const myName = String(myCliente?.nome ?? '').trim().toLowerCase();
      const myEmail = String(myCliente?.email ?? '').trim().toLowerCase();
      scopedChamados = allChamados.filter((ch) => {
        if (ch.origem !== 'CLIENTE') return false;
        const rem = String(ch.remetenteNome ?? '').trim().toLowerCase();
        return (
          (Boolean(myName) && rem === myName) ||
          (Boolean(myEmail) && rem.includes(myEmail))
        );
      });
      scopedLogins = [];
      scopedRegistros = [];
      allColaboradores = [];
      scopedSocios = [];
    } else if (callerPortal === 'LOJA' && callerTargetId) {
      allLojas = allLojas.filter((l) => l.id === callerTargetId);
      allPedidos = allPedidos.filter((p) => p.lojaId === callerTargetId);
      const ownOrderIds = new Set(allPedidos.map((p) => p.id));
      const ownClientIds = new Set(
        allPedidos.map((p) => p.clienteId).filter((id): id is number => typeof id === 'number')
      );
      allClientes = allClientes.filter((c) => ownClientIds.has(c.id));
      scopedMensagens = scopedMensagens.filter((m) => ownOrderIds.has(m.pedidoId));
      const myLoja = allLojas[0];
      const myName = String(myLoja?.nome ?? '').trim().toLowerCase();
      const myEmail = String(myLoja?.email ?? '').trim().toLowerCase();
      scopedChamados = allChamados.filter((ch) => {
        if (ch.origem !== 'LOJA') return false;
        const rem = String(ch.remetenteNome ?? '').trim().toLowerCase();
        return (
          (Boolean(myName) && rem === myName) ||
          (Boolean(myEmail) && rem.includes(myEmail))
        );
      });
      scopedLogins = [];
      scopedRegistros = [];
      allColaboradores = [];
      scopedSocios = [];
    } else if (callerPortal === 'ENTREGADOR') {
      if (callerTargetId) {
        const myDriver = allEntregadores.find((e) => e.id === callerTargetId);
        const myName = String(myDriver?.nome ?? '').trim().toLowerCase();
        const myEmail = String(myDriver?.email ?? '').trim().toLowerCase();
        scopedChamados = allChamados.filter((ch) => {
          if (ch.origem !== 'ENTREGADOR') return false;
          const rem = String(ch.remetenteNome ?? '').trim().toLowerCase();
          return (
            (Boolean(myName) && rem === myName) ||
            (Boolean(myEmail) && rem.includes(myEmail))
          );
        });
      }
      const revealedOrderIds = new Set<number>();
      const revealedClientIds = new Set<number>();
      allPedidos = allPedidos.map((p) => {
        const checkObj = {
          chegouLojaEm:
            'chegouLojaEm' in p && p.chegouLojaEm
              ? p.chegouLojaEm instanceof Date
                ? p.chegouLojaEm.toISOString()
                : String(p.chegouLojaEm)
              : null,
          coletadoLojaEm: p.coletadoLojaEm
            ? p.coletadoLojaEm instanceof Date
              ? p.coletadoLojaEm.toISOString()
              : String(p.coletadoLojaEm)
            : null,
          chegouClienteEm:
            'chegouClienteEm' in p && p.chegouClienteEm
              ? p.chegouClienteEm instanceof Date
                ? p.chegouClienteEm.toISOString()
                : String(p.chegouClienteEm)
              : null,
          entregueEm: p.entregueEm ?? null,
          status: p.status as 'EM_ENTREGA' | 'ENTREGUE' | 'DEVOLVIDO' | 'NAO_DEVOLVIDO' | 'PRONTO',
        };
        const canSee = canDriverSeeCustomerName(checkObj);
        if (canSee) {
          revealedOrderIds.add(p.id);
          if (p.clienteId) revealedClientIds.add(p.clienteId);
        }
        const pinHash = extractPedidoPinHash({
          id: p.id,
          codigoEntrega: p.codigoEntrega,
          codigoEntregaHash:
            'codigoEntregaHash' in p
              ? String((p as { codigoEntregaHash?: string | null }).codigoEntregaHash ?? '')
              : null,
        });
        return {
          ...p,
          clienteNome: canSee ? p.clienteNome : '',
          codigoEntrega: '',
          codigoEntregaHash: pinHash,
          temCodigoEntrega: Boolean(pinHash || p.codigoEntrega),
        };
      });
      allClientes = allClientes.map((c) =>
        revealedClientIds.has(c.id)
          ? c
          : { ...c, nome: '', telefone: '', email: '' }
      );
      scopedMensagens = scopedMensagens.map((m) =>
        m.remetenteTipo === 'CLIENTE' && !revealedOrderIds.has(m.pedidoId)
          ? { ...m, remetenteNome: 'Cliente' }
          : m
      );
    }

    if (!isAdmCaller) {
      allLojas = allLojas.map((l) => {
        if (callerPortal === 'LOJA' && callerTargetId && l.id === callerTargetId) {
          return l;
        }
        return {
          ...l,
          saldoReceber: '0.00',
          saldoDevedor: '0.00',
          totalPago: '0.00',
          chavePix: '',
          documento: '',
          email: '',
        };
      });

      allEntregadores = allEntregadores.map((e) => {
        if (callerPortal === 'ENTREGADOR' && callerTargetId && e.id === callerTargetId) {
          return e;
        }
        return {
          ...e,
          cpf: '',
          pix: '',
          cnh: '',
          crlv: '',
          dispositivosConfiaveis: [],
          saldoReceber: '0.00',
          saldoDevedor: '0.00',
          totalPago: '0.00',
          email: '',
        };
      });
    }

    const maintenanceMode =
      String(
        allConfigs.find((c) => c.chave === MAINTENANCE_MODE_KEY)?.valor ?? ''
      )
        .trim()
        .toLowerCase() === 'true';

    return {
      ambiente: AMBIENTE,
      maintenanceMode,
      lojas: allLojas,
      entregadores: allEntregadores,
      entregadorLogins: scopedLogins,
      clientes: allClientes,
      colaboradores: allColaboradores,
      pedidos: allPedidos,
      registros: scopedRegistros,
      configuracoes: allConfigsFiltered,
      chamadosSuporte: scopedChamados,
      pedidoMensagens: scopedMensagens,
      cupons: scopedCupons,
      notificacoes: scopedNotificacoes,
      feedbacks: allFeedbacks,
      socios: scopedSocios,
    };
  } catch (error) {
    console.error('Failed to load bootstrap data:', error);
    throw new Error('Erro ao carregar dados do banco PostgreSQL.', { cause: error });
  }
}

const PUBLIC_CATALOG_ALLOWED_CONFIG_KEYS = new Set([
  'taxa_entregador_app_pct',
  'taxa_loja_app_pct',
  'entregador_app_taxa_inicial',
  'entregador_app_valor_km',
  'cobertura_entrega_km',
  'raio_entregador_km',
  'veiculo_km_bicicleta',
  'veiculo_km_moto',
  'raio_cliente_padrao_km',
  'raio_cliente_capital_km',
  'limite_peso_supermercado_kg',
  'categorias_limite_peso',
  'valor_min_parcelamento_cartao',
  'chovendo_agora',
  'maintenance_mode',
  'termo_digital_cliente',
  'termo_escrito_loja',
  'termo_escrito_entregador',
]);

/**
 * Public read-only catalog for unauthenticated storefront browsing (iFood style).
 * Returns ONLY approved stores (with public storefront fields only), active public
 * coupons, and safe display configs. NEVER exposes PII, orders, clients, drivers, or secrets.
 */
export async function getPublicCatalogBootstrapData() {
  await ensurePricingConfigs();

  const [allLojasRaw, allConfigs, allCuponsRaw, allNotificacoesRaw] =
    await Promise.all([
      db.select().from(lojas).orderBy(lojas.id),
      db.select().from(configuracoes).orderBy(configuracoes.id),
      db.select().from(cupons).orderBy(desc(cupons.id)),
      db.select().from(notificacoes).orderBy(desc(notificacoes.id)).limit(40),
    ]);

  const aguaGasFeeMap = parseAguaGasDeliveryFeeMap(allConfigs);

  const publicLojas = allLojasRaw
    .filter((l) => l.aprovadoAdm !== false)
    .map((l) => {
      const isAguaGas = isAguaEGasCategory(l.categoria);
      const feeCfg = resolveAguaGasDeliveryFeeForLoja(l, aguaGasFeeMap);
      return {
        id: l.id,
        nome: l.nome,
        categoria: l.categoria,
        categoriaOutro: l.categoriaOutro,
        aprovadoAdm: l.aprovadoAdm,
        imagemUrl: l.imagemUrl,
        endereco: l.endereco,
        cidade: l.cidade,
        estado: l.estado,
        lat: l.lat,
        lng: l.lng,
        tempoEntrega: l.tempoEntrega,
        taxaEntrega: l.taxaEntrega,
        taxaEntregaModo: feeCfg.modo,
        taxaEntregaValor: feeCfg.valor,
        comissaoPct: isAguaGas
          ? AGUA_E_GAS_COMMISSION_PCT.toFixed(2)
          : l.comissaoPct,
        saldoReceber: '0.00',
        saldoDevedor: '0.00',
        totalPago: '0.00',
        ativa: l.ativa,
        climaDeclarado: l.climaDeclarado,
        climaDeclaradoEm: l.climaDeclaradoEm,
        usaEntregadorProprio: isAguaGas ? true : l.usaEntregadorProprio,
        limitePesoKg: l.limitePesoKg,
        planoMensalista: false,
        documento: '',
        email: '',
        emailVerificado: l.emailVerificado,
        chavePix: '',
        cardapio: l.cardapio,
        createdAt: l.createdAt,
      };
    });

  const publicCupons = allCuponsRaw
    .filter((c) => c.ativo && !c.clienteId)
    .map((c) => ({
      ...c,
      clienteId: null,
    }));

  const nowMs = Date.now();
  const publicNotificacoes = allNotificacoesRaw.filter((n) => {
    if (n.targetId !== null && n.targetId !== undefined) return false;
    if (n.portal !== 'CLIENTE' && n.portal !== 'ALL') return false;
    if (n.expiresAt && new Date(n.expiresAt).getTime() <= nowMs) return false;
    return true;
  });

  const publicConfigs = allConfigs.filter((c) =>
    PUBLIC_CATALOG_ALLOWED_CONFIG_KEYS.has(c.chave)
  );

  const maintenanceMode =
    String(
      allConfigs.find((c) => c.chave === MAINTENANCE_MODE_KEY)?.valor ?? ''
    )
      .trim()
      .toLowerCase() === 'true';

  return {
    ambiente: AMBIENTE,
    maintenanceMode,
    lojas: publicLojas,
    entregadores: [],
    entregadorLogins: [],
    clientes: [],
    colaboradores: [],
    pedidos: [],
    registros: [],
    configuracoes: publicConfigs,
    chamadosSuporte: [],
    pedidoMensagens: [],
    cupons: publicCupons,
    notificacoes: publicNotificacoes,
    feedbacks: [],
    socios: [],
  };
}

function sanitizeCardapioItems(rawItems: unknown): MenuItem[] {
  if (!Array.isArray(rawItems)) return [];
  const sanitized: MenuItem[] = [];
  for (let i = 0; i < rawItems.length; i += 1) {
    const raw = rawItems[i] as Record<string, unknown> | null;
    if (!raw || typeof raw !== 'object') continue;
    const nome = String(raw.nome ?? '').trim();
    if (!nome) continue;
    const preco = Math.max(0, Math.round((Number(raw.preco) || 0) * 100) / 100);
    const parsedPeso = Number(raw.pesoKg);
    const pesoKg =
      Number.isFinite(parsedPeso) && parsedPeso > 0
        ? Math.round(parsedPeso * 1000) / 1000
        : undefined;
    const id =
      typeof raw.id === 'string' && raw.id.trim()
        ? raw.id.trim()
        : `item-${Date.now()}-${i}`;
    const modoMontagem =
      raw.modoMontagem === 'CLIENTE_MONTA' ? 'CLIENTE_MONTA' : 'MONTADO';
    const opcoesMontagem: MenuCustomizationOption[] = Array.isArray(raw.opcoesMontagem)
      ? raw.opcoesMontagem
          .map((opt, idx) => {
            const o = opt as Record<string, unknown>;
            const oNome = String(o?.nome ?? '').trim();
            if (!oNome) return null;
            const addPrice = Math.max(
              0,
              Math.round((Number(o?.precoAdicional) || 0) * 100) / 100
            );
            const oPeso = Number(o?.pesoKg);
            return {
              id: typeof o?.id === 'string' && o.id.trim() ? o.id.trim() : `opt-${idx}`,
              nome: oNome,
              precoAdicional: addPrice,
              ...(Number.isFinite(oPeso) && oPeso > 0 ? { pesoKg: oPeso } : {}),
            };
          })
          .filter((v): v is MenuCustomizationOption => v !== null)
      : [];

    const categoriaCardapio =
      typeof raw.categoriaCardapio === 'string' && raw.categoriaCardapio.trim()
        ? raw.categoriaCardapio.trim().slice(0, 60)
        : undefined;

    sanitized.push({
      id,
      nome,
      descricao: String(raw.descricao ?? '').trim(),
      preco,
      ...(categoriaCardapio ? { categoriaCardapio } : {}),
      ...(pesoKg !== undefined ? { pesoKg } : {}),
      ...(typeof raw.imagemUrl === 'string' && raw.imagemUrl.trim()
        ? { imagemUrl: raw.imagemUrl.trim() }
        : {}),
      modoMontagem,
      ...(opcoesMontagem.length > 0 ? { opcoesMontagem } : {}),
      ...(raw.pausado === true ? { pausado: true } : {}),
    });
  }
  return sanitized;
}

export async function createLoja(input: {
  nome: string;
  categoria: string;
  categoriaOutro?: string;
  imagemUrl: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  lat?: number;
  lng?: number;
  tempoEntrega: string;
  taxaEntrega: number;
  comissaoPct: number;
  documento?: string;
  email: string;
  chavePix?: string;
  senha?: string;
  createdByAdm?: boolean;
  usaEntregadorProprio?: boolean;
  limitePesoKg?: number | null;
  planoMensalista?: boolean;
  cardapio?: MenuItem[];
  admNome?: string;
}) {
  try {
    const emailNorm = String(input.email ?? '').trim().toLowerCase();
    if (!isValidEmail(emailNorm)) {
      throw new ValidationError('E-mail obrigatório e válido para cadastrar a loja.');
    }

    const isAdmQuickCreate = Boolean(input.createdByAdm);
    const rawSenha = typeof input.senha === 'string' ? input.senha.trim() : '';
    if (isAdmQuickCreate && rawSenha.length < 6) {
      throw new ValidationError(
        'Cadastre uma senha de pelo menos 6 caracteres para a loja.'
      );
    }

    const existingLojas = await db
      .select({ documento: lojas.documento, email: lojas.email })
      .from(lojas);

    if (
      existingLojas.some(
        (l) => String(l.email ?? '').trim().toLowerCase() === emailNorm
      )
    ) {
      throw new ValidationError('Já existe uma loja cadastrada com este e-mail.');
    }

    const rawDoc = String(input.documento ?? '').trim();
    const docDigits = stripDocumentDigits(rawDoc);
    let formattedDoc = 'Não informado';
    if (docDigits.length > 0) {
      if (!isValidCpfOrCnpj(docDigits)) {
        throw new ValidationError(
          'Informe um CPF ou CNPJ válido para cadastrar a loja (ou deixe em branco).'
        );
      }
      if (
        existingLojas.some((l) => stripDocumentDigits(l.documento) === docDigits)
      ) {
        throw new ValidationError(
          docDigits.length === 11
            ? 'Este CPF já está cadastrado'
            : 'Este CNPJ já está cadastrado'
        );
      }
      formattedDoc = maskCpfOrCnpj(docDigits);
    } else if (!isAdmQuickCreate) {
      throw new ValidationError(
        'Informe um CPF ou CNPJ válido para cadastrar a loja.'
      );
    }

    const orNaoInformado = (val?: string | null) => {
      const trimmed = String(val ?? '').trim();
      return trimmed || 'Não informado';
    };

    const isOutro = input.categoria.trim().toLowerCase() === 'outro';
    const catOutro = isOutro ? String(input.categoriaOutro ?? '').trim() : '';
    const resolvedCategoria =
      isOutro && catOutro ? `Outro: ${catOutro}` : input.categoria.trim();
    const isAguaGas = isAguaEGasCategory(resolvedCategoria);
    const usaEntregadorProprio = isAguaGas
      ? true
      : Boolean(input.usaEntregadorProprio);
    const parsedCustomLimit =
      input.limitePesoKg !== undefined && input.limitePesoKg !== null
        ? Number(input.limitePesoKg)
        : null;
    const resolvedLimitePesoKg =
      usaEntregadorProprio &&
      parsedCustomLimit !== null &&
      Number.isFinite(parsedCustomLimit) &&
      parsedCustomLimit > 0
        ? Math.round(parsedCustomLimit * 100) / 100
        : null;

    const sanitizedCardapio = sanitizeCardapioItems(input.cardapio);
    const defaultMenu: MenuItem[] = sanitizedCardapio;

    const resolvedComissaoPct = isAguaGas
      ? AGUA_E_GAS_COMMISSION_PCT.toFixed(2)
      : toMoneyString(input.comissaoPct);

    const senhaHash = rawSenha.length >= 6 ? hashPasswordScrypt(rawSenha) : '';
    const now = new Date();

    const resolvedEndereco = isAdmQuickCreate
      ? orNaoInformado(input.endereco)
      : String(input.endereco ?? '').trim();
    const resolvedCidade = isAdmQuickCreate
      ? orNaoInformado(input.cidade)
      : String(input.cidade ?? '').trim();
    const resolvedEstado = (() => {
      const uf = String(input.estado ?? '').trim().toUpperCase();
      return uf || (isAdmQuickCreate ? 'Não informado' : '');
    })();

    let resolvedLat = isValidNonZeroCoords(input.lat, input.lng) ? (input.lat as number) : 0;
    let resolvedLng = isValidNonZeroCoords(input.lat, input.lng) ? (input.lng as number) : 0;
    if (!isValidNonZeroCoords(resolvedLat, resolvedLng)) {
      const geocoded = await geocodeBrazilianAddressServer({
        endereco: resolvedEndereco,
        cidade: resolvedCidade,
        estado: resolvedEstado,
      });
      if (geocoded) {
        resolvedLat = geocoded.lat;
        resolvedLng = geocoded.lng;
      }
    }

    const [created] = await db
      .insert(lojas)
      .values({
        nome: input.nome,
        categoria: resolvedCategoria,
        categoriaOutro: catOutro,
        aprovadoAdm: !isOutro,
        imagemUrl: input.imagemUrl,
        endereco: resolvedEndereco,
        cidade: resolvedCidade,
        estado: resolvedEstado,
        lat: resolvedLat,
        lng: resolvedLng,
        tempoEntrega: input.tempoEntrega,
        taxaEntrega: toMoneyString(input.taxaEntrega),
        comissaoPct: resolvedComissaoPct,
        documento: formattedDoc,
        email: emailNorm,
        emailVerificado: isAdmQuickCreate,
        senhaHash,
        termosAceitosEm: isAdmQuickCreate ? now : null,
        chavePix: isAdmQuickCreate
          ? orNaoInformado(input.chavePix)
          : String(input.chavePix ?? '').trim(),
        usaEntregadorProprio,
        limitePesoKg: resolvedLimitePesoKg,
        planoMensalista: Boolean(input.planoMensalista),
        cardapio: defaultMenu,
        ativa: isAdmQuickCreate && !isOutro,
      })
      .returning();

    if (isAguaGas && created) {
      await saveAguaGasDeliveryFeeConfig(created.id, {
        modo: 'FIXO',
        valor: Math.max(0, Number(input.taxaEntrega) || 5),
      });
    }

    await logRegistro(
      'CADASTRO',
      `Nova loja cadastrada: ${created.nome} (${formattedDoc} · ${emailNorm}).`,
      undefined,
      input.admNome || 'ADM'
    );
    return created;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to create loja:', error);
    throw new Error('Erro ao cadastrar loja.', { cause: error });
  }
}

export async function toggleLojaAtiva(id: number, ativa: boolean) {
  try {
    const [loja] = await db.select().from(lojas).where(eq(lojas.id, id));
    if (!loja) return null;

    if (ativa && !loja.emailVerificado) {
      throw new ValidationError(
        'Esta loja ainda não confirmou o e-mail. Confirme o e-mail antes de ativar.'
      );
    }
    if (ativa && loja.aprovadoAdm === false) {
      throw new ValidationError(
        'Esta loja está na categoria Outro e aguarda aprovação do ADM do BTMFood.'
      );
    }

    const [updated] = await db
      .update(lojas)
      .set({ ativa })
      .where(eq(lojas.id, id))
      .returning();
    if (updated) {
      await logRegistro(
        'CADASTRO',
        `Loja ${updated.nome} marcada como ${ativa ? 'ATIVA' : 'PAUSADA'}.`
      );
    }
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to toggle loja:', error);
    throw new Error('Erro ao atualizar status da loja.', { cause: error });
  }
}

export async function updateLojaConfig(
  id: number,
  input: {
    ativa?: boolean;
    climaDeclarado?: 'TEMPO_BOM' | 'MAU_TEMPO';
    requireClimaOnOpen?: boolean;
    nome?: string;
    endereco?: string;
    cidade?: string;
    estado?: string;
    lat?: number;
    lng?: number;
    comissaoPct?: number;
    imagemUrl?: string;
    chavePix?: string;
    categoria?: string;
    categoriaOutro?: string;
    usaEntregadorProprio?: boolean;
    limitePesoKg?: number | null;
    planoMensalista?: boolean;
    taxaEntregaModo?: LojaTaxaEntregaModo;
    taxaEntregaValor?: number;
    cardapio?: MenuItem[];
    admNome?: string;
  }
) {
  try {
    const [loja] = await db.select().from(lojas).where(eq(lojas.id, id));
    if (!loja) return null;
    await createAutomaticProductionBackup(`ANTES_ATUALIZAR_LOJA_${id}`);

    if (input.ativa === true && !loja.emailVerificado) {
      throw new ValidationError(
        'Esta loja ainda não confirmou o e-mail. Confirme o e-mail antes de ativar.'
      );
    }
    if (input.ativa === true && loja.aprovadoAdm === false) {
      throw new ValidationError(
        'Esta loja aguarda aprovação do ADM antes de abrir.'
      );
    }

    const validClima =
      input.climaDeclarado === 'TEMPO_BOM' || input.climaDeclarado === 'MAU_TEMPO'
        ? input.climaDeclarado
        : undefined;

    if (
      input.ativa === true &&
      !loja.ativa &&
      input.requireClimaOnOpen &&
      !validClima
    ) {
      throw new ValidationError(
        'Antes de abrir a loja, marque obrigatoriamente Tempo bom ou Mau tempo na sua região.'
      );
    }

    const nextCategoria =
      input.categoria !== undefined && input.categoria.trim()
        ? input.categoria.trim()
        : loja.categoria;

    const nextIsAguaGas = isAguaEGasCategory(nextCategoria);
    const nextIsDelivery = isDeliveryCategory(nextCategoria);

    const nextUsaProprio = nextIsAguaGas
      ? true
      : input.usaEntregadorProprio !== undefined
      ? Boolean(input.usaEntregadorProprio)
      : loja.usaEntregadorProprio;

    const isDeliveryModeSwitch =
      nextIsDelivery &&
      input.usaEntregadorProprio !== undefined &&
      Boolean(input.usaEntregadorProprio) !== Boolean(loja.usaEntregadorProprio);

    if (isDeliveryModeSwitch) {
      const allConfigsBefore = await db.select().from(configuracoes);
      const switchMapBefore = parseDeliveryModeSwitchMap(allConfigsBefore);
      const switchStatusBefore = resolveDeliveryModeSwitchStatus(
        loja.id,
        switchMapBefore
      );
      if (!switchStatusBefore.podeTrocarEntregaHoje) {
        throw new ValidationError(
          switchStatusBefore.proximaTrocaEntregaTexto
            ? `Troca bloqueada! Você só poderá solicitar nova troca após 36 horas (em ${switchStatusBefore.proximaTrocaEntregaTexto}). Caso precise trocar antes, peça liberação ao ADM.`
            : 'Para trocar o modo de entrega novamente, solicite a liberação manual ao ADM no painel administrativo.'
        );
      }
    }

    let nextLimitePesoKg = loja.limitePesoKg;
    if (!nextUsaProprio) {
      nextLimitePesoKg = null;
    } else if (input.limitePesoKg !== undefined) {
      if (input.limitePesoKg === null) {
        nextLimitePesoKg = null;
      } else {
        const parsed = Number(input.limitePesoKg);
        if (!Number.isFinite(parsed) || parsed < 0) {
          throw new ValidationError('Informe um limite de peso em KG válido.');
        }
        nextLimitePesoKg =
          parsed > 0 ? Math.round(parsed * 100) / 100 : null;
      }
    }

    const nextCardapio =
      input.cardapio !== undefined
        ? sanitizeCardapioItems(input.cardapio)
        : loja.cardapio;

    if (input.cardapio !== undefined && nextCardapio.length === 0) {
      throw new ValidationError('A loja precisa ter pelo menos 1 item no catálogo.');
    }

    const nextPlanoMensalista =
      input.planoMensalista !== undefined
        ? Boolean(input.planoMensalista)
        : Boolean(loja.planoMensalista);

    let nextTaxaEntregaCfg: LojaAguaGasEntregaConfig | null = null;
    if (
      input.taxaEntregaModo !== undefined ||
      input.taxaEntregaValor !== undefined
    ) {
      const modo: LojaTaxaEntregaModo =
        input.taxaEntregaModo === 'PERCENTUAL' ? 'PERCENTUAL' : 'FIXO';
      const rawVal =
        input.taxaEntregaValor !== undefined
          ? Number(input.taxaEntregaValor)
          : Number(loja.taxaEntrega) || 0;
      if (!Number.isFinite(rawVal) || rawVal < 0) {
        throw new ValidationError('Informe uma taxa de entrega válida.');
      }
      if (modo === 'PERCENTUAL' && rawVal > 100) {
        throw new ValidationError(
          'A porcentagem da taxa de entrega deve ser entre 0% e 100%.'
        );
      }
      if (modo === 'FIXO' && rawVal > 500) {
        throw new ValidationError(
          'O valor fixo da taxa de entrega deve ser até R$ 500,00.'
        );
      }
      nextTaxaEntregaCfg = {
        modo,
        valor: Math.round(rawVal * 100) / 100,
      };
    }

    const nextEndereco =
      input.endereco && input.endereco.trim() ? input.endereco.trim() : loja.endereco;
    const nextCidade =
      input.cidade !== undefined ? input.cidade.trim() : loja.cidade;
    const nextEstado =
      input.estado !== undefined ? input.estado.trim().toUpperCase() : loja.estado;

    const addressChanged =
      (input.endereco !== undefined && nextEndereco !== loja.endereco) ||
      (input.cidade !== undefined && nextCidade !== loja.cidade) ||
      (input.estado !== undefined && nextEstado !== loja.estado);

    let nextGeoPatch: { lat: number; lng: number } | null = null;
    if (isValidNonZeroCoords(input.lat, input.lng)) {
      nextGeoPatch = { lat: input.lat as number, lng: input.lng as number };
    } else if (
      addressChanged ||
      isLegacyStorePlaceholderCoords({
        lat: loja.lat,
        lng: loja.lng,
        cidade: nextCidade,
        endereco: nextEndereco,
      })
    ) {
      const geocoded = await geocodeBrazilianAddressServer({
        endereco: nextEndereco,
        cidade: nextCidade,
        estado: nextEstado,
      });
      if (geocoded) {
        nextGeoPatch = { lat: geocoded.lat, lng: geocoded.lng };
      }
    }

    const [updated] = await db
      .update(lojas)
      .set({
        ...(input.ativa !== undefined ? { ativa: Boolean(input.ativa) } : {}),
        ...(validClima
          ? { climaDeclarado: validClima, climaDeclaradoEm: new Date() }
          : {}),
        ...(input.nome && input.nome.trim() ? { nome: input.nome.trim() } : {}),
        ...(input.endereco && input.endereco.trim() ? { endereco: input.endereco.trim() } : {}),
        ...(input.cidade !== undefined ? { cidade: input.cidade.trim() } : {}),
        ...(input.estado !== undefined ? { estado: input.estado.trim().toUpperCase() } : {}),
        ...(nextGeoPatch ? { lat: nextGeoPatch.lat, lng: nextGeoPatch.lng } : {}),
        ...(nextIsAguaGas
          ? { comissaoPct: AGUA_E_GAS_COMMISSION_PCT.toFixed(2) }
          : nextIsDelivery && nextUsaProprio
          ? { comissaoPct: DELIVERY_OWN_DRIVER_COMMISSION_PCT.toFixed(2) }
          : input.comissaoPct !== undefined && Number.isFinite(Number(input.comissaoPct))
          ? { comissaoPct: Math.min(100, Math.max(0, Number(input.comissaoPct))).toFixed(2) }
          : {}),
        ...(nextTaxaEntregaCfg && nextTaxaEntregaCfg.modo === 'FIXO'
          ? { taxaEntrega: nextTaxaEntregaCfg.valor.toFixed(2) }
          : {}),
        ...(input.imagemUrl && input.imagemUrl.trim() ? { imagemUrl: input.imagemUrl.trim() } : {}),
        ...(input.chavePix !== undefined ? { chavePix: input.chavePix.trim() } : {}),
        categoria: nextCategoria,
        ...(input.categoriaOutro !== undefined ? { categoriaOutro: input.categoriaOutro.trim() } : {}),
        usaEntregadorProprio: nextUsaProprio,
        limitePesoKg: nextLimitePesoKg,
        planoMensalista: nextPlanoMensalista,
        cardapio: nextCardapio,
      })
      .where(eq(lojas.id, id))
      .returning();

    if (updated && nextTaxaEntregaCfg) {
      await saveAguaGasDeliveryFeeConfig(updated.id, nextTaxaEntregaCfg);
    }

    if (updated && isDeliveryModeSwitch) {
      const switchNow = new Date();
      await saveDeliveryModeSwitchRecord(updated.id, {
        ultimaTrocaEm: switchNow.toISOString(),
        dataDiaBrt: getBrazilDateKey(switchNow),
        modoAtual: nextUsaProprio ? 'PROPRIO' : 'APP',
      });
    }

    if (updated) {
      if (validClima) {
        await logRegistro(
          'CLIMA_LOJA',
          `Loja ${updated.nome} declarou "${
            validClima === 'TEMPO_BOM' ? 'Tempo bom na minha região' : 'Mau tempo na minha região'
          }"${input.ativa ? ' ao abrir a loja' : ''}.`,
          undefined,
          updated.nome
        );
      } else {
        await logRegistro(
          'LOJA_CONFIG',
          `Configuração da loja ${updated.nome} atualizada (Taxa: ${updated.comissaoPct}% · Entrega: ${
            updated.usaEntregadorProprio ? 'PRÓPRIA' : 'APP'
          } · Cidade: ${updated.cidade || '-'}).`,
          undefined,
          input.admNome || 'ADM'
        );
      }
    }
    const allConfigsAfter = await db.select().from(configuracoes);
    const feeCfg = resolveAguaGasDeliveryFeeForLoja(
      updated,
      parseAguaGasDeliveryFeeMap(allConfigsAfter)
    );
    const switchStatusAfter = resolveDeliveryModeSwitchStatus(
      updated.id,
      parseDeliveryModeSwitchMap(allConfigsAfter)
    );
    return {
      ...updated,
      taxaEntregaModo: feeCfg.modo,
      taxaEntregaValor: feeCfg.valor,
      ...switchStatusAfter,
    };
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to update loja config:', error);
    throw new Error('Erro ao atualizar configuração da loja.', { cause: error });
  }
}

export async function pagarLoja(id: number) {
  try {
    const [loja] = await db.select().from(lojas).where(eq(lojas.id, id));
    if (!loja) return null;

    const saldo = parseMoney(loja.saldoReceber);
    if (saldo <= 0) return loja;

    const novoTotalPago = parseMoney(loja.totalPago) + saldo;

    const [updated] = await db
      .update(lojas)
      .set({
        saldoReceber: '0.00',
        totalPago: toMoneyString(novoTotalPago),
      })
      .where(eq(lojas.id, id))
      .returning();

    await db
      .update(pedidos)
      .set({ pagoLoja: true, updatedAt: new Date() })
      .where(and(eq(pedidos.lojaId, id), eq(pedidos.pagoLoja, false)));

    await logRegistro(
      'PAGAMENTO_LOJA',
      `Repasse realizado para loja ${loja.nome} (Pix: ${loja.chavePix || 'não informado'}).`,
      saldo
    );

    return updated;
  } catch (error) {
    console.error('Failed to pay loja:', error);
    throw new Error('Erro ao realizar pagamento da loja.', { cause: error });
  }
}

export async function pagarTodasLojas() {
  try {
    const comSaldo = await db
      .select()
      .from(lojas)
      .where(gt(lojas.saldoReceber, '0.00'));

    let totalLiquidado = 0;
    for (const loja of comSaldo) {
      const valor = parseMoney(loja.saldoReceber);
      if (valor > 0) {
        totalLiquidado += valor;
        await db
          .update(lojas)
          .set({
            saldoReceber: '0.00',
            totalPago: toMoneyString(parseMoney(loja.totalPago) + valor),
          })
          .where(eq(lojas.id, loja.id));

        await db
          .update(pedidos)
          .set({ pagoLoja: true, updatedAt: new Date() })
          .where(and(eq(pedidos.lojaId, loja.id), eq(pedidos.pagoLoja, false)));
      }
    }

    if (totalLiquidado > 0) {
      await logRegistro(
        'PAGAMENTO_LOJA',
        `Pagamento em lote efetuado para ${comSaldo.length} loja(s).`,
        totalLiquidado
      );
    }

    return { pagas: comSaldo.length, totalLiquidado };
  } catch (error) {
    console.error('Failed to pay all lojas:', error);
    throw new Error('Erro ao pagar todas as lojas.', { cause: error });
  }
}

export async function createEntregador(input: {
  nome: string;
  telefone: string;
  email: string;
  cpf: string;
  senha?: string;
  cnh?: string;
  crlv?: string;
  pix?: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  veiculo?: string;
  tipoVeiculo?: string;
  fotoRosto?: string;
  deviceId?: string;
  selfRegister?: boolean;
  createdByAdm?: boolean;
  admNome?: string;
}) {
  try {
    const isAdmCreated = Boolean(input.createdByAdm) && !input.selfRegister;
    const cpfDigits = stripDocumentDigits(input.cpf);
    if (!isValidCpf(cpfDigits)) {
      throw new ValidationError('CPF obrigatório e válido para cadastrar entregador.');
    }

    const emailNorm = String(input.email ?? '').trim().toLowerCase() ||
      (input.selfRegister ? `entregador.${cpfDigits}@btmfood.app` : '');
    if (!isValidEmail(emailNorm)) {
      throw new ValidationError(
        'E-mail obrigatório e válido para cadastrar entregador.'
      );
    }

    let resolvedSenhaHash = '';
    if (isAdmCreated) {
      const rawSenha = String(input.senha ?? '');
      if (rawSenha.trim().length < 6) {
        throw new ValidationError(
          'Cadastre uma senha para o entregador com pelo menos 6 caracteres.'
        );
      }
      resolvedSenhaHash = hashPasswordScrypt(rawSenha);
    } else if (!input.selfRegister && !String(input.cnh ?? '').trim()) {
      throw new ValidationError('Informe o número da CNH ou RG.');
    }

    const cleanCidade = String(input.cidade ?? '').trim();
    if (!cleanCidade) {
      throw new ValidationError('Informe a cidade do entregador.');
    }

    if (input.selfRegister && (!input.fotoRosto || !input.fotoRosto.trim())) {
      throw new ValidationError(
        'Tire uma selfie pela câmera frontal para confirmar que é você mesmo.'
      );
    }

    let normalizedFotoRosto = '';
    if (!isAdmCreated && input.fotoRosto && input.fotoRosto.trim()) {
      try {
        const parsed = parseAndValidateFaceImage(input.fotoRosto);
        const faceCheck = await validateSingleFacePhoto(parsed.normalizedDataUrl);
        if (!faceCheck.faceDetected) {
          throw new ValidationError(
            'Não identificamos um rosto nítido na selfie. Tire uma foto frontal iluminada.'
          );
        }
        normalizedFotoRosto = parsed.normalizedDataUrl;
      } catch (err) {
        if (err instanceof ValidationError) throw err;
        throw new ValidationError(
          err instanceof Error
            ? err.message
            : 'Selfie inválida. Capture novamente pela câmera frontal.'
        );
      }
    }

    const existingEntregadores = await db
      .select({ cpf: entregadores.cpf, email: entregadores.email })
      .from(entregadores);
    if (
      existingEntregadores.some((e) => stripDocumentDigits(e.cpf) === cpfDigits)
    ) {
      throw new ValidationError('Este CPF já está cadastrado no app entregador.');
    }
    if (
      existingEntregadores.some(
        (e) => (e.email || '').trim().toLowerCase() === emailNorm
      )
    ) {
      throw new ValidationError('Este e-mail já está cadastrado no app entregador.');
    }

    const formattedCpf = maskCpf(cpfDigits);
    const trustedDevices =
      input.deviceId && input.deviceId.trim() ? [input.deviceId.trim()] : [];
    const now = new Date();
    const resolvedVehicleType = normalizeDriverVehicleType(input.tipoVeiculo || input.veiculo);
    const fallbackLabel = isAdmCreated ? 'Não informado' : 'A informar';

    const [created] = await db
      .insert(entregadores)
      .values({
        nome: input.nome,
        telefone: input.telefone,
        email: emailNorm,
        emailVerificado: Boolean(input.selfRegister || isAdmCreated),
        senhaHash: resolvedSenhaHash,
        termosAceitosEm: isAdmCreated ? now : null,
        cpf: formattedCpf,
        cnh: String(input.cnh ?? '').trim() || fallbackLabel,
        crlv: String(input.crlv ?? '').trim() || fallbackLabel,
        pix:
          String(input.pix ?? '').trim() ||
          (isAdmCreated ? 'Não informado' : formattedCpf),
        endereco:
          String(input.endereco ?? '').trim() ||
          (isAdmCreated ? 'Não informado' : ''),
        cidade: cleanCidade,
        estado:
          String(input.estado ?? '').trim().toUpperCase() ||
          (isAdmCreated ? 'Não informado' : ''),
        veiculo: getDriverVehicleDisplayLabel(resolvedVehicleType, input.veiculo),
        tipoVeiculo: resolvedVehicleType,
        fotoRosto: normalizedFotoRosto,
        dispositivosConfiaveis: trustedDevices,
        status: input.selfRegister ? 'OFFLINE' : 'RESERVA',
        gpsAtivo: false,
        lat: null,
        lng: null,
        ultimaAtividadeEm: now,
      })
      .returning();

    if (isAdmCreated && created) {
      await markDriverAdmFaceExempt(created.id);
    }

    await logRegistro(
      'CADASTRO',
      input.selfRegister
        ? `Entregador cadastrado com selfie (acesso liberado na hora): ${created.nome} (CPF ${created.cpf}).`
        : isAdmCreated
        ? `Entregador cadastrado pelo ADM sem exigência de reconhecimento facial: ${created.nome} (CPF ${created.cpf} · ${emailNorm}).`
        : `Novo entregador cadastrado na RESERVA: ${created.nome} (CPF ${created.cpf} · ${emailNorm}).`,
      undefined,
      input.admNome || 'ADM'
    );

    return created;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to create entregador:', error);
    throw new Error('Erro ao cadastrar entregador.', { cause: error });
  }
}

export async function updateEntregadorStatus(
  id: number,
  requestedStatus: 'RESERVA' | 'ONLINE' | 'OFFLINE',
  admNome?: string
) {
  try {
    const [current] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, id));
    if (!current) return null;

    if (requestedStatus !== 'RESERVA' && !current.emailVerificado && !admNome) {
      throw new ValidationError(
        'Este entregador ainda não confirmou o e-mail. Confirme o e-mail antes de ativar.'
      );
    }

    // Regra GPS obrigatório: só entra como ONLINE se tiver GPS ativo E batimento recente
    const hasFreshGps =
      current.gpsAtivo && isDriverHeartbeatFresh(current.gpsUpdatedAt);
    let finalStatus = requestedStatus;
    if (requestedStatus === 'ONLINE' && !hasFreshGps) {
      finalStatus = 'OFFLINE';
    }

    const [updated] = await db
      .update(entregadores)
      .set({
        status: finalStatus,
        ...(finalStatus === 'RESERVA' || finalStatus === 'OFFLINE'
          ? {
              gpsAtivo: false,
            }
          : {
              ultimaAtividadeEm: new Date(),
              avisoInatividadeEm: null,
              inativoAte: null,
              motivoSuspensao: '',
            }),
      })
      .where(eq(entregadores.id, id))
      .returning();

    if (updated) {
      await logRegistro(
        'ENTREGADOR_STATUS',
        `Entregador ${updated.nome} alterado para ${finalStatus}${
          requestedStatus === 'ONLINE' && !current.gpsAtivo
            ? ' (liberado da RESERVA; aguarda GPS ligado para ficar ONLINE)'
            : ''
        }.`,
        undefined,
        admNome || 'ADM'
      );
    }
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to update entregador status:', error);
    throw new Error('Erro ao atualizar status do entregador.', { cause: error });
  }
}

function formatSuspensionBlockMessage(ent: {
  inativoAte?: Date | null;
  motivoSuspensao?: string | null;
}): string {
  const now = Date.now();
  const remMs = ent.inativoAte ? Math.max(0, ent.inativoAte.getTime() - now) : 0;
  const remMin = Math.max(1, Math.ceil(remMs / 60000));
  const remFormatted =
    remMin >= 60
      ? `${Math.floor(remMin / 60)}h ${remMin % 60}min`
      : `${remMin} minuto(s)`;
  const motivo = (ent.motivoSuspensao ?? '').trim();
  if (motivo) {
    return `Conta suspensa (${motivo}). Aguarde ${remFormatted}.`;
  }
  return `Você ficou INATIVO por 30 minutos devido a recusas seguidas. Aguarde ${remFormatted}.`;
}

export async function updateEntregadorGps(input: {
  id: number;
  gpsAtivo: boolean;
  lat?: number | null;
  lng?: number | null;
  mocked?: boolean;
  accuracy?: number | null;
  isSimulated?: boolean;
  climaDeclarado?: 'TEMPO_BOM' | 'MAU_TEMPO';
}) {
  try {
    const [current] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, input.id));
    if (!current) return null;

    if (
      input.gpsAtivo &&
      current.inativoAte &&
      current.inativoAte.getTime() > Date.now()
    ) {
      throw new ValidationError(formatSuspensionBlockMessage(current));
    }

    const nextLatCandidate =
      typeof input.lat === 'number' && Number.isFinite(input.lat)
        ? input.lat
        : null;
    const nextLngCandidate =
      typeof input.lng === 'number' && Number.isFinite(input.lng)
        ? input.lng
        : null;

    const validClima =
      input.climaDeclarado === 'TEMPO_BOM' || input.climaDeclarado === 'MAU_TEMPO'
        ? input.climaDeclarado
        : undefined;

    if (validClima === 'TEMPO_BOM') {
      const allDrivers = await db.select().from(entregadores);
      const regional = summarizeRegionalWeather({
        entregadores: allDrivers,
        region: {
          cidade: current.cidade,
          endereco: current.endereco,
          lat: nextLatCandidate ?? current.lat,
          lng: nextLngCandidate ?? current.lng,
        },
        excludeEntregadorId: current.id,
      });
      if (regional.allOtherDriversMarkedBadWeather) {
        throw new ValidationError(
          `Todos os outros entregadores da sua região (${regional.peerMauTempoDrivers}) marcaram Mau tempo. Não é permitido marcar Tempo bom sozinho para pegar corrida.`
        );
      }
    }

    let fakeReason: string | null = null;
    if (input.gpsAtivo && !input.isSimulated) {
      if (input.mocked === true) {
        fakeReason = 'provedor de localização falsa (Mock Location) ativo';
      } else if (
        typeof input.accuracy === 'number' &&
        Number.isFinite(input.accuracy) &&
        input.accuracy <= 0
      ) {
        fakeReason = 'precisão sintética (0 m) compatível com GPS Fake';
      } else if (
        current.gpsAtivo &&
        current.gpsUpdatedAt &&
        nextLatCandidate !== null &&
        nextLngCandidate !== null &&
        typeof current.lat === 'number' &&
        typeof current.lng === 'number'
      ) {
        const dtSec = (Date.now() - current.gpsUpdatedAt.getTime()) / 1000;
        if (dtSec >= 0.5 && dtSec <= 30) {
          const distKm = haversineKmServer(
            current.lat,
            current.lng,
            nextLatCandidate,
            nextLngCandidate
          );
          const speedKmh = distKm / (dtSec / 3600);
          if (distKm > 0.8 && speedKmh > 220) {
            fakeReason = `salto de ${distKm.toFixed(2)} km em ${dtSec.toFixed(1)}s (${Math.round(speedKmh)} km/h)`;
          }
        }
      }
    }

    if (fakeReason) {
      await db
        .update(entregadores)
        .set({
          gpsAtivo: false,
          status: current.status !== 'RESERVA' ? 'OFFLINE' : current.status,
        })
        .where(eq(entregadores.id, input.id));

      await logRegistro(
        'SEGURANCA_GPS_FAKE',
        `GPS Fake bloqueado para ${current.nome} (#${current.id}): ${fakeReason}.`
      );
      throw new FakeGpsError();
    }

    let nextStatus = current.status;
    if (current.status !== 'RESERVA') {
      if (!input.gpsAtivo) {
        // Regra: Se desligar localização, fica OFFLINE sozinho
        nextStatus = 'OFFLINE';
      } else if (current.status === 'OFFLINE') {
        nextStatus = 'ONLINE';
      }
    }

    const nextLat = nextLatCandidate ?? current.lat ?? null;
    const nextLng = nextLngCandidate ?? current.lng ?? null;

    const [updated] = await db
      .update(entregadores)
      .set({
        gpsAtivo: input.gpsAtivo,
        lat: nextLat,
        lng: nextLng,
        gpsUpdatedAt: new Date(),
        ...(input.gpsAtivo
          ? { ultimaAtividadeEm: new Date(), avisoInatividadeEm: null }
          : {}),
        ...(validClima
          ? { climaDeclarado: validClima, climaDeclaradoEm: new Date() }
          : {}),
        status: nextStatus,
      })
      .where(eq(entregadores.id, input.id))
      .returning();

    if (current.gpsAtivo !== input.gpsAtivo || validClima) {
      const coordsText =
        typeof nextLat === 'number' && typeof nextLng === 'number'
          ? ` (${nextLat.toFixed(4)}, ${nextLng.toFixed(4)})`
          : '';
      await logRegistro(
        validClima ? 'CLIMA_ENTREGADOR' : 'ENTREGADOR_STATUS',
        input.gpsAtivo
          ? `Entregador ${current.nome} ficou ${nextStatus}${coordsText}${
              validClima
                ? ` · Clima declarado: ${
                    validClima === 'TEMPO_BOM'
                      ? 'Tempo bom'
                      : 'Mau tempo - chuva / barro / estrada ruim'
                  }`
                : ''
            }.`
          : `GPS desligado por ${current.nome} — ficou OFFLINE automaticamente.`,
        undefined,
        current.nome
      );
    }

    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to update entregador GPS:', error);
    throw new Error('Erro ao atualizar localização GPS do entregador.', {
      cause: error,
    });
  }
}

export async function pagarEntregador(id: number) {
  try {
    const [entregador] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, id));
    if (!entregador) return null;

    const saldo = parseMoney(entregador.saldoReceber);
    if (saldo <= 0) return entregador;

    const [updated] = await db
      .update(entregadores)
      .set({
        saldoReceber: '0.00',
        totalPago: toMoneyString(parseMoney(entregador.totalPago) + saldo),
      })
      .where(eq(entregadores.id, id))
      .returning();

    await db
      .update(pedidos)
      .set({ pagoEntregador: true, updatedAt: new Date() })
      .where(and(eq(pedidos.entregadorId, id), eq(pedidos.pagoEntregador, false)));

    await logRegistro(
      'PAGAMENTO_ENTREGADOR',
      `Repasse Pix (${entregador.pix}) efetuado para entregador ${entregador.nome}.`,
      saldo
    );

    return updated;
  } catch (error) {
    console.error('Failed to pay entregador:', error);
    throw new Error('Erro ao pagar entregador.', { cause: error });
  }
}

export async function pagarTodosEntregadores() {
  try {
    const comSaldo = await db
      .select()
      .from(entregadores)
      .where(gt(entregadores.saldoReceber, '0.00'));

    let totalLiquidado = 0;
    for (const ent of comSaldo) {
      const valor = parseMoney(ent.saldoReceber);
      if (valor > 0) {
        totalLiquidado += valor;
        await db
          .update(entregadores)
          .set({
            saldoReceber: '0.00',
            totalPago: toMoneyString(parseMoney(ent.totalPago) + valor),
          })
          .where(eq(entregadores.id, ent.id));

        await db
          .update(pedidos)
          .set({ pagoEntregador: true, updatedAt: new Date() })
          .where(
            and(eq(pedidos.entregadorId, ent.id), eq(pedidos.pagoEntregador, false))
          );
      }
    }

    if (totalLiquidado > 0) {
      await logRegistro(
        'PAGAMENTO_ENTREGADOR',
        `Pagamento em lote efetuado para ${comSaldo.length} entregador(es).`,
        totalLiquidado
      );
    }

    return { pagos: comSaldo.length, totalLiquidado };
  } catch (error) {
    console.error('Failed to pay all entregadores:', error);
    throw new Error('Erro ao pagar todos os entregadores.', { cause: error });
  }
}

export async function deleteEntregador(id: number) {
  try {
    const [existing] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, id))
      .limit(1);
    if (!existing) return null;

    await createAutomaticProductionBackup(`ANTES_EXCLUIR_ENTREGADOR_${id}`);

    const emailNorm = String(existing.email ?? '').trim().toLowerCase();
    if (emailNorm) {
      await db
        .delete(emailVerificacoes)
        .where(
          and(
            eq(emailVerificacoes.email, emailNorm),
            eq(emailVerificacoes.tipo, 'ENTREGADOR')
          )
        );
      await db
        .delete(entregadorLockouts)
        .where(eq(entregadorLockouts.email, emailNorm));
    }
    await db
      .delete(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.targetId, id),
          eq(emailVerificacoes.tipo, 'ENTREGADOR')
        )
      );
    await db
      .delete(notificacoes)
      .where(and(eq(notificacoes.portal, 'ENTREGADOR'), eq(notificacoes.targetId, id)));
    await db.delete(users).where(eq(users.uid, `portal:ENTREGADOR:${id}`));
    await db
      .delete(configuracoes)
      .where(eq(configuracoes.chave, `signature_review_v1_ENTREGADOR_${id}`));
    await removeDriverAdmFaceExempt(id);
    await deleteAccountBirthDate(`ENTREGADOR:${id}`);

    const [vrRow] = await db
      .select()
      .from(configuracoes)
      .where(eq(configuracoes.chave, 'entregador_troca_veiculo_pedidos'))
      .limit(1);
    if (vrRow?.valor) {
      try {
        const parsed = JSON.parse(vrRow.valor);
        if (Array.isArray(parsed)) {
          const filtered = parsed.filter(
            (item) => Number((item as { entregadorId?: unknown })?.entregadorId) !== id
          );
          await db
            .update(configuracoes)
            .set({ valor: JSON.stringify(filtered), updatedAt: new Date() })
            .where(eq(configuracoes.chave, 'entregador_troca_veiculo_pedidos'));
        }
      } catch {
        // ignore malformed config
      }
    }

    const [deleted] = await db
      .delete(entregadores)
      .where(eq(entregadores.id, id))
      .returning();
    if (deleted) {
      await logRegistro('CADASTRO', `Entregador removido pelo ADM: ${deleted.nome}.`);
      await createAutomaticProductionBackup(`APOS_EXCLUIR_ENTREGADOR_${id}`);
    }
    return deleted ?? null;
  } catch (error) {
    console.error('Failed to delete entregador:', error);
    throw new Error('Erro ao excluir entregador.', { cause: error });
  }
}

export async function createCliente(input: {
  nome: string;
  telefone: string;
  cpf: string;
  email: string;
  enderecoPadrao: string;
  lat?: number;
  lng?: number;
  saldoCreditos?: number;
  estradaDeChao?: boolean;
  cidadeCapital?: boolean;
}) {
  try {
    const emailNorm = String(input.email ?? '').trim().toLowerCase();
    if (!isValidEmail(emailNorm)) {
      throw new ValidationError('E-mail obrigatório e válido para cadastrar.');
    }

    const cpfDigits = stripDocumentDigits(input.cpf);
    if (!isValidCpf(cpfDigits)) {
      throw new ValidationError('CPF obrigatório para cadastrar.');
    }

    const existingClientes = await db
      .select({ cpf: clientes.cpf })
      .from(clientes);
    if (existingClientes.some((c) => stripDocumentDigits(c.cpf) === cpfDigits)) {
      throw new ValidationError('Este CPF já está cadastrado', 'CPF_ALREADY_EXISTS');
    }

    const formattedCpf = maskCpf(cpfDigits);

    const [created] = await db
      .insert(clientes)
      .values({
        nome: input.nome,
        telefone: input.telefone,
        cpf: formattedCpf,
        email: emailNorm,
        emailVerificado: false,
        enderecoPadrao: input.enderecoPadrao,
        lat: input.lat ?? -20.7652,
        lng: input.lng ?? -41.5355,
        saldoCreditos: toMoneyString(input.saldoCreditos ?? 0),
        estradaDeChao: Boolean(input.estradaDeChao),
        cidadeCapital: Boolean(input.cidadeCapital),
      })
      .returning();

    await logRegistro(
      'CADASTRO',
      `Novo cliente pré-cadastrado (aguardando confirmação de e-mail): ${created.nome} (CPF ${created.cpf} · ${emailNorm}).`
    );
    return created;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to create cliente:', error);
    throw new Error('Erro ao cadastrar cliente.', { cause: error });
  }
}

export async function updateCliente(
  id: number,
  input: {
    nome?: string;
    telefone?: string;
    cpf?: string;
    email?: string;
    enderecoPadrao?: string;
    lat?: number;
    lng?: number;
    estradaDeChao?: boolean;
    cidadeCapital?: boolean;
  }
) {
  try {
    const [existing] = await db.select().from(clientes).where(eq(clientes.id, id));
    if (!existing) return null;

    const nextNome =
      input.nome !== undefined && String(input.nome).trim()
        ? String(input.nome).trim()
        : existing.nome;
    const nextTelefone =
      input.telefone !== undefined && String(input.telefone).trim()
        ? String(input.telefone).trim()
        : existing.telefone;
    const nextEndereco =
      input.enderecoPadrao !== undefined && String(input.enderecoPadrao).trim()
        ? String(input.enderecoPadrao).trim()
        : existing.enderecoPadrao;

    const rawCpf = input.cpf !== undefined ? input.cpf : existing.cpf;
    const cpfDigits = stripDocumentDigits(rawCpf);
    if (!isValidCpf(cpfDigits)) {
      throw new ValidationError('CPF obrigatório e válido.');
    }

    const nextEmail =
      input.email !== undefined
        ? String(input.email).trim().toLowerCase()
        : (existing.email || '').trim().toLowerCase();
    if (!isValidEmail(nextEmail)) {
      throw new ValidationError('E-mail obrigatório e válido.');
    }

    const allClientes = await db
      .select({ id: clientes.id, cpf: clientes.cpf })
      .from(clientes);
    if (
      allClientes.some(
        (c) => c.id !== id && stripDocumentDigits(c.cpf) === cpfDigits
      )
    ) {
      throw new ValidationError('Este CPF já está cadastrado');
    }

    if (existing.estradaDeChaoTravada && input.estradaDeChao === false) {
      throw new ValidationError(
        'Seu endereço foi alterado automaticamente para Estrada de chão após ocorrência de barro e está travado. Peça para a loja corrigir com prova.'
      );
    }

    const formattedCpf = maskCpf(cpfDigits);
    const emailChanged =
      nextEmail !== (existing.email || '').trim().toLowerCase();

    const [updated] = await db
      .update(clientes)
      .set({
        nome: nextNome,
        telefone: nextTelefone,
        cpf: formattedCpf,
        email: nextEmail,
        emailVerificado: emailChanged ? false : existing.emailVerificado,
        enderecoPadrao: nextEndereco,
        ...(input.lat !== undefined ? { lat: input.lat } : {}),
        ...(input.lng !== undefined ? { lng: input.lng } : {}),
        ...(input.estradaDeChao !== undefined
          ? {
              estradaDeChao: existing.estradaDeChaoTravada
                ? true
                : Boolean(input.estradaDeChao),
            }
          : {}),
        ...(input.cidadeCapital !== undefined
          ? { cidadeCapital: Boolean(input.cidadeCapital) }
          : {}),
      })
      .where(eq(clientes.id, id))
      .returning();

    if (updated) {
      await logRegistro('CADASTRO', `Cadastro do cliente atualizado: ${updated.nome}.`);
    }
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to update cliente:', error);
    throw new Error('Erro ao atualizar cadastro do cliente.', { cause: error });
  }
}

export async function addClienteCreditos(id: number, valor: number) {
  try {
    const [cli] = await db.select().from(clientes).where(eq(clientes.id, id));
    if (!cli) return null;

    const novoSaldo = Math.max(0, parseMoney(cli.saldoCreditos) + valor);
    const [updated] = await db
      .update(clientes)
      .set({ saldoCreditos: toMoneyString(novoSaldo) })
      .where(eq(clientes.id, id))
      .returning();

    if (updated) {
      await logRegistro(
        'CREDITO_CLIENTE',
        `Créditos atualizados para ${updated.nome}: novo saldo R$ ${toMoneyString(novoSaldo)}.`,
        Math.abs(valor)
      );
    }
    return updated;
  } catch (error) {
    console.error('Failed to add cliente creditos:', error);
    throw new Error('Erro ao atualizar saldo de créditos do cliente.', { cause: error });
  }
}

export async function createColaborador(input: {
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  username?: string;
  cpf?: string;
  dataNascimento?: string;
  requireBirthDate?: boolean;
  endereco?: string;
  password?: string;
  isAdmin?: boolean;
  permissoes?: string[];
  admNome?: string;
}) {
  try {
    const emailNorm = String(input.email ?? '').trim().toLowerCase();
    if (!isValidEmail(emailNorm)) {
      throw new ValidationError('E-mail obrigatório e válido para cadastrar ADM/colaborador.');
    }

    let verifiedBirthIso: string | null = null;
    if (input.requireBirthDate || input.dataNascimento) {
      const birthCheck = validateAdultBirthDate(input.dataNascimento);
      if (!birthCheck.ok) {
        throw new ValidationError(birthCheck.error);
      }
      verifiedBirthIso = birthCheck.isoDate;
    }

    const usernameNorm =
      String(input.username ?? '').trim().toLowerCase() ||
      emailNorm.split('@')[0];
    const cpfFormatted = input.cpf ? maskCpf(stripDocumentDigits(input.cpf)) : '';
    let senhaHash = '';
    if (input.password && input.password.trim().length > 0) {
      const cleanPass = input.password.trim();
      const pwdErr = validateStrongPassword(cleanPass, {
        cpf: input.cpf,
        dataNascimento: verifiedBirthIso,
        telefone: input.telefone,
      });
      if (pwdErr) {
        throw new ValidationError(pwdErr);
      }
      senhaHash = hashPasswordScrypt(cleanPass);
    }
    const permissoesList = Array.isArray(input.permissoes)
      ? input.permissoes.map((p) => String(p).trim()).filter(Boolean)
      : [];

    const [created] = await db
      .insert(colaboradores)
      .values({
        nome: input.nome,
        cargo: input.cargo,
        username: usernameNorm,
        cpf: cpfFormatted,
        endereco: String(input.endereco ?? '').trim(),
        email: emailNorm,
        emailVerificado: Boolean(senhaHash),
        senhaHash,
        senhaNumeric6Changed: false,
        isAdmin: Boolean(input.isAdmin),
        permissoes: permissoesList,
        telefone: input.telefone || '',
        ativo: Boolean(senhaHash),
      })
      .returning();

    if (verifiedBirthIso) {
      await saveAccountBirthDate(`COLABORADOR:${created.id}`, verifiedBirthIso);
    }

    await logRegistro(
      'CADASTRO',
      `Colaborador BTMFood cadastrado: ${created.nome} (usuário: ${usernameNorm}).`,
      undefined,
      input.admNome || 'ADM'
    );
    return created;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to create colaborador:', error);
    throw new Error('Erro ao cadastrar colaborador.', { cause: error });
  }
}

export async function toggleColaborador(id: number, ativo: boolean) {
  try {
    const [colab] = await db
      .select()
      .from(colaboradores)
      .where(eq(colaboradores.id, id));
    if (!colab) return null;

    if (ativo && !colab.emailVerificado) {
      throw new ValidationError(
        'Este colaborador ainda não confirmou o e-mail. Confirme o e-mail antes de ativar.'
      );
    }

    const [updated] = await db
      .update(colaboradores)
      .set({ ativo })
      .where(eq(colaboradores.id, id))
      .returning();
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to toggle colaborador:', error);
    throw new Error('Erro ao atualizar colaborador.', { cause: error });
  }
}

export async function deleteColaborador(id: number) {
  try {
    const [deleted] = await db
      .delete(colaboradores)
      .where(eq(colaboradores.id, id))
      .returning();
    return deleted;
  } catch (error) {
    console.error('Failed to delete colaborador:', error);
    throw new Error('Erro ao remover colaborador.', { cause: error });
  }
}

async function resolveCouponDiscountCents(params: {
  cupomCodigo?: string;
  lojaId: number;
  lojaCidade?: string;
  clienteId?: number | null;
  subtotalCents: number;
  taxaEntregaCents: number;
  tipoEntrega: TipoEntrega;
}): Promise<{
  code: string;
  discountCents: number;
  valid: boolean;
  message: string;
  dbCupomId?: number;
}> {
  const code = String(params.cupomCodigo ?? '')
    .trim()
    .toUpperCase();
  if (!code) {
    return { code: '', discountCents: 0, valid: false, message: '' };
  }

  const grossCents = params.subtotalCents + params.taxaEntregaCents;

  // 1. Verifica primeiro cupons editados no painel ADM
  const [dbCupom] = await db
    .select()
    .from(cupons)
    .where(eq(cupons.codigo, code))
    .limit(1);

  if (dbCupom) {
    if (!dbCupom.ativo) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: 'Este cupom foi desativado pelo ADM.',
      };
    }
    if (dbCupom.clienteId != null && dbCupom.clienteId !== params.clienteId) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} é exclusivo para outro cliente.`,
      };
    }
    const multiIds = Array.isArray(dbCupom.lojasIds) ? dbCupom.lojasIds : [];
    if (multiIds.length > 0 && !multiIds.includes(params.lojaId)) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} não é válido para esta loja.`,
      };
    }
    if (
      multiIds.length === 0 &&
      dbCupom.lojaId != null &&
      dbCupom.lojaId !== params.lojaId
    ) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} não é válido para esta loja.`,
      };
    }
    if (dbCupom.cidade && dbCupom.cidade.trim()) {
      const targetCity = dbCupom.cidade.trim().toLowerCase();
      const storeCity = String(params.lojaCidade ?? '').trim().toLowerCase();
      if (!storeCity || !storeCity.includes(targetCity)) {
        return {
          code,
          discountCents: 0,
          valid: false,
          message: `Cupom ${code} válido apenas para a cidade ${dbCupom.cidade}.`,
        };
      }
    }
    if (dbCupom.maxUsos != null && dbCupom.usos >= dbCupom.maxUsos) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} atingiu o limite máximo de ${dbCupom.maxUsos} uso(s).`,
      };
    }
    if (dbCupom.validadeAte && new Date() > new Date(dbCupom.validadeAte)) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} expirou em ${new Date(dbCupom.validadeAte).toLocaleDateString('pt-BR')}.`,
      };
    }
    const minSubCents = toCents(dbCupom.minSubtotal);
    if (params.subtotalCents < minSubCents) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} válido para pedidos a partir de R$ ${fromCents(minSubCents).toFixed(2).replace('.', ',')}.`,
      };
    }
    if (dbCupom.tipo === 'FRETE_GRATIS') {
      const disc =
        params.tipoEntrega === 'RETIRADA'
          ? 0
          : Math.min(grossCents, params.taxaEntregaCents);
      return {
        code,
        discountCents: disc,
        valid: true,
        message:
          params.tipoEntrega === 'RETIRADA'
            ? 'Retirada no local já possui frete grátis.'
            : `Cupom ${code} aplicado (Frete grátis)!`,
        dbCupomId: dbCupom.id,
      };
    }
    if (dbCupom.tipo === 'PERCENTUAL') {
      const pct = Math.min(100, Math.max(0, Number(dbCupom.valor) || 0));
      const disc = Math.min(grossCents, Math.round((params.subtotalCents * pct) / 100));
      return {
        code,
        discountCents: disc,
        valid: true,
        message: `Cupom ${code} aplicado (${pct}% de desconto)!`,
        dbCupomId: dbCupom.id,
      };
    }
    const fixedCents = Math.min(grossCents, toCents(dbCupom.valor));
    return {
      code,
      discountCents: fixedCents,
      valid: true,
      message: `Cupom ${code} aplicado (-R$ ${fromCents(fixedCents).toFixed(2).replace('.', ',')})!`,
      dbCupomId: dbCupom.id,
    };
  }

  // 2. Fallbacks padrão do sistema
  if (code === 'FRETEGRATIS') {
    if (params.tipoEntrega === 'RETIRADA') {
      return {
        code,
        discountCents: 0,
        valid: true,
        message: 'Retirada no local já possui frete grátis.',
      };
    }
    return {
      code,
      discountCents: Math.min(grossCents, params.taxaEntregaCents),
      valid: true,
      message: 'Cupom FRETEGRATIS aplicado!',
    };
  }

  if (code === 'BTMFOOD5' || code === 'BTM5' || code === 'GFOOD5') {
    return {
      code,
      discountCents: Math.min(grossCents, 500),
      valid: true,
      message: `Cupom ${code} aplicado (-R$ 5,00)!`,
    };
  }

  if (code === 'BTMFOOD10' || code === 'BTM10' || code === 'GFOOD10') {
    if (params.subtotalCents < 2000) {
      return {
        code,
        discountCents: 0,
        valid: false,
        message: `Cupom ${code} válido para pedidos a partir de R$ 20,00.`,
      };
    }
    return {
      code,
      discountCents: Math.min(grossCents, 1000),
      valid: true,
      message: `Cupom ${code} aplicado (-R$ 10,00)!`,
    };
  }

  if (code === 'DESC10') {
    const pctDiscount = Math.round(params.subtotalCents * 0.1);
    return {
      code,
      discountCents: Math.min(grossCents, pctDiscount),
      valid: true,
      message: 'Cupom DESC10 aplicado (10% de desconto)!',
    };
  }

  return {
    code,
    discountCents: 0,
    valid: false,
    message: 'Cupom inválido ou expirado.',
  };
}

function resolveAuthoritativeMenuItems(
  cardapio: MenuItem[],
  requestedItems: Array<{
    id?: string;
    nome: string;
    qtd: number;
    preco?: number;
    montagemEscolha?: string;
    opcoesIds?: string[];
  }>
): { resolvedItems: OrderItem[]; subtotalCents: number } {
  const byId = new Map(cardapio.map((m) => [m.id, m]));
  const byName = new Map(
    cardapio.map((m) => [m.nome.trim().toLowerCase(), m])
  );

  let subtotalCents = 0;
  const resolvedItems: OrderItem[] = [];

  for (const reqItem of requestedItems) {
    const qtd = Math.max(1, Math.floor(Number(reqItem.qtd) || 1));
    const match =
      (reqItem.id ? byId.get(String(reqItem.id)) : undefined) ??
      byName.get(String(reqItem.nome ?? '').trim().toLowerCase());

    if (!match) {
      throw new ValidationError(
        `Item "${String(reqItem.nome ?? '').trim()}" não encontrado no cardápio da loja.`
      );
    }

    let unitCents = Math.max(0, toCents(match.preco));
    let itemPesoKg =
      match.pesoKg && Number.isFinite(Number(match.pesoKg)) && Number(match.pesoKg) > 0
        ? Math.round(Number(match.pesoKg) * 1000) / 1000
        : 0;

    const selectedOptionLabels: string[] = [];
    if (
      match.modoMontagem === 'CLIENTE_MONTA' &&
      Array.isArray(match.opcoesMontagem) &&
      Array.isArray(reqItem.opcoesIds)
    ) {
      const optMap = new Map(match.opcoesMontagem.map((o) => [o.id, o]));
      for (const optId of reqItem.opcoesIds) {
        const opt = optMap.get(String(optId));
        if (opt) {
          unitCents += Math.max(0, toCents(opt.precoAdicional));
          if (opt.pesoKg && Number.isFinite(Number(opt.pesoKg))) {
            itemPesoKg += Math.max(0, Number(opt.pesoKg));
          }
          selectedOptionLabels.push(opt.nome);
        }
      }
    }

    const finalLabel =
      reqItem.montagemEscolha?.trim() ||
      (selectedOptionLabels.length > 0 ? selectedOptionLabels.join(', ') : '');

    subtotalCents += unitCents * qtd;
    resolvedItems.push({
      nome: match.nome,
      qtd,
      preco: fromCents(unitCents),
      ...(itemPesoKg > 0 ? { pesoKg: Math.round(itemPesoKg * 1000) / 1000 } : {}),
      ...(finalLabel ? { montagemEscolha: finalLabel } : {}),
    });
  }

  if (subtotalCents <= 0 || resolvedItems.length === 0) {
    throw new ValidationError('Carrinho vazio ou com valores inválidos.');
  }

  return { resolvedItems, subtotalCents };
}

export async function countAvailableDriversNearStore(
  loja: { lat: number; lng: number; raioEntregadorKm?: number | null },
  platformRules?: GfoodPlatformRules,
  routeDistanceKm?: number | null
): Promise<number> {
  const onlineDrivers = await db
    .select()
    .from(entregadores)
    .where(and(eq(entregadores.status, 'ONLINE'), eq(entregadores.gpsAtivo, true)));

  const hasRouteKm =
    typeof routeDistanceKm === 'number' &&
    Number.isFinite(routeDistanceKm) &&
    routeDistanceKm > 0;
  const now = Date.now();
  return onlineDrivers.filter((e) => {
    if (e.inativoAte && e.inativoAte.getTime() > now) return false;
    if (!isDriverHeartbeatFresh(e.gpsUpdatedAt, now)) return false;
    if (e.lat === null || e.lng === null) return false;
    const reach = getEffectiveDriverMaxKm(
      { veiculo: e.veiculo },
      loja,
      platformRules,
      MAX_DISPATCH_RADIUS_KM
    );
    const driverToStoreKm = haversineKmServer(loja.lat, loja.lng, e.lat, e.lng);
    if (driverToStoreKm > reach.effectiveMaxKm) return false;
    if (hasRouteKm && (routeDistanceKm as number) > reach.effectiveMaxKm) {
      return false;
    }
    return true;
  }).length;
}

export async function calculatePedidoQuoteServer(input: {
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
  tipoEntrega?: TipoEntrega;
  cupomCodigo?: string;
  usarCreditos?: boolean;
  estradaDeChao?: boolean;
}): Promise<ClientPricingQuote> {
  await ensurePricingConfigs();

  const [loja] = await db
    .select()
    .from(lojas)
    .where(eq(lojas.id, input.lojaId));
  if (!loja) {
    throw new ValidationError('Loja não encontrada.');
  }

  const allConfigs = await db.select().from(configuracoes);
  const rules = parseDeliveryPricingRules(allConfigs);
  const platformRules = parseGfoodPlatformRules(allConfigs);

  const tipoEntrega: TipoEntrega =
    input.tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA';

  let destinoLat = input.destinoLat;
  let destinoLng = input.destinoLng;
  let clienteSaldoCents = 0;
  let cliEstradaDeChao = false;
  let cliCidadeCapital = false;

  if (input.clienteId) {
    const [cli] = await db
      .select()
      .from(clientes)
      .where(eq(clientes.id, input.clienteId));
    if (cli) {
      clienteSaldoCents = Math.max(0, toCents(cli.saldoCreditos));
      cliEstradaDeChao = Boolean(cli.estradaDeChao);
      cliCidadeCapital = Boolean(cli.cidadeCapital);
      if (destinoLat === undefined || destinoLng === undefined) {
        destinoLat = cli.lat;
        destinoLng = cli.lng;
      }
    }
  }

  const finalDestinoLat = destinoLat ?? -20.7655;
  const finalDestinoLng = destinoLng ?? -41.5358;

  const { resolvedItems, subtotalCents } =
    Array.isArray(input.itens) && input.itens.length > 0
      ? resolveAuthoritativeMenuItems(loja.cardapio ?? [], input.itens)
      : { resolvedItems: [] as OrderItem[], subtotalCents: 0 };

  const weightEval = evaluateOrderWeightRules({
    loja,
    itens: resolvedItems,
    tipoEntrega,
    maxAppSupermarketKg: platformRules.limitePesoSupermercadoKg,
    restrictedCategories: platformRules.categoriasLimitePeso,
  });

  const lojaIsAguaGas = isAguaEGasCategory(loja.categoria);
  const lojaIsDeliveryOwnDriver =
    !lojaIsAguaGas &&
    isDeliveryCategory(loja.categoria) &&
    Boolean(loja.usaEntregadorProprio);
  const usesCustomOwnDelivery = lojaIsAguaGas || lojaIsDeliveryOwnDriver;
  const aguaGasFeeCfg = usesCustomOwnDelivery
    ? resolveAguaGasDeliveryFeeForLoja(
        loja,
        parseAguaGasDeliveryFeeMap(allConfigs)
      )
    : undefined;

  const resolvedOrigem: EntregadorOrigem =
    tipoEntrega === 'ENTREGA' && (loja.usaEntregadorProprio || lojaIsAguaGas)
      ? 'PROPRIO'
      : 'APP';

  const routeRes =
    tipoEntrega === 'ENTREGA'
      ? await computeSingleRouteDistanceKmServer(
          { lat: finalDestinoLat, lng: finalDestinoLng },
          { lat: loja.lat, lng: loja.lng }
        )
      : null;
  if (tipoEntrega === 'ENTREGA' && !routeRes) {
    throw new ValidationError(
      'Não foi possível calcular a rota rodoviária até esta loja. Verifique o endereço cadastrado.'
    );
  }
  const rawDistanciaKm = routeRes ? routeRes.distanceKm : 0;
  const maxAllowedRadiusKm = Math.max(
    1,
    platformRules.coberturaEntregaKm ||
      (cliCidadeCapital
        ? platformRules.raioClienteCapitalKm
        : platformRules.raioClientePadraoKm)
  );
  const freteProprioLoja = getLojaFreteProprio(loja as unknown as Parameters<typeof getLojaFreteProprio>[0]);

  const pricing = calculateOrderPricing({
    subtotal: fromCents(subtotalCents),
    distanciaKm: rawDistanciaKm,
    rules,
    tipoEntrega,
    entregadorOrigem: resolvedOrigem,
    descontoCupom: 0,
    maxAllowedKm: maxAllowedRadiusKm,
    mensalista: Boolean(loja.planoMensalista),
    platformRules,
    isAguaEGas: lojaIsAguaGas,
    isDeliveryOwnDriver: lojaIsDeliveryOwnDriver,
    customDeliveryFeeMode: aguaGasFeeCfg?.modo,
    customDeliveryFeeValue: aguaGasFeeCfg?.valor,
    valorInicialFrete: freteProprioLoja.valor_inicial,
    valorPorKmFrete: freteProprioLoja.valor_por_km,
    freteGratisAcima: (loja as { freteGratisAcima?: number | null }).freteGratisAcima ?? null,
  });

  const taxaEntregaCents = toCents(pricing.taxaEntregaCliente);
  const coupon = await resolveCouponDiscountCents({
    cupomCodigo: input.cupomCodigo,
    lojaId: loja.id,
    lojaCidade: `${loja.cidade || ''} ${loja.endereco || ''}`,
    clienteId: input.clienteId ?? null,
    subtotalCents,
    taxaEntregaCents,
    tipoEntrega,
  });

  const totalCents =
    subtotalCents > 0
      ? Math.max(0, subtotalCents + taxaEntregaCents - coupon.discountCents)
      : 0;
  const creditoAplicadoCents =
    input.usarCreditos && totalCents > 0
      ? Math.min(clienteSaldoCents, totalCents)
      : 0;
  const valorPagarFinalCents = Math.max(0, totalCents - creditoAplicadoCents);
  const entregadoresDisponiveis =
    loja.usaEntregadorProprio || lojaIsAguaGas
      ? 1
      : await countAvailableDriversNearStore(
          loja as unknown as {
            lat: number;
            lng: number;
            raioEntregadorKm?: number | null;
          },
          platformRules,
          tipoEntrega === 'ENTREGA' ? rawDistanciaKm : undefined
        );

  const effectiveEstradaDeChao =
    input.estradaDeChao !== undefined
      ? Boolean(input.estradaDeChao)
      : cliEstradaDeChao;

  let bloqueadoClimaEstradaChao = false;
  let climaChuvaForte = false;
  let climaResumo: string | undefined;
  let climaFonte: 'open-meteo' | 'adm' | 'fallback' | undefined;

  if (tipoEntrega === 'ENTREGA' && effectiveEstradaDeChao) {
    const weather = await checkHeavyRainOpenMeteo(
      finalDestinoLat,
      finalDestinoLng
    );
    climaChuvaForte = weather.heavyRain || platformRules.chovendoAgora;
    bloqueadoClimaEstradaChao = climaChuvaForte;
    climaResumo = weather.summary;
    climaFonte = weather.heavyRain
      ? 'open-meteo'
      : platformRules.chovendoAgora
      ? 'adm'
      : weather.source;
  }

  return {
    subtotal: fromCents(subtotalCents),
    taxaEntrega: fromCents(taxaEntregaCents),
    descontoCupom: fromCents(coupon.discountCents),
    cupomCodigo: coupon.code,
    cupomValido: coupon.valid,
    cupomMensagem: coupon.message,
    valorTotal: fromCents(totalCents),
    creditoAplicado: fromCents(creditoAplicadoCents),
    valorPagarFinal: fromCents(valorPagarFinalCents),
    distanciaKm: pricing.distanciaKm,
    kmExtras: pricing.kmExtras,
    foraAreaEntrega: pricing.foraAreaEntrega,
    bloqueadoClimaEstradaChao,
    mensagemClima: bloqueadoClimaEstradaChao
      ? HEAVY_RAIN_DIRT_ROAD_MSG
      : undefined,
    climaChuvaForte,
    climaResumo,
    climaFonte,
    estradaDeChao: effectiveEstradaDeChao,
    entregadoresDisponiveis,
    tipoEntrega,
    pesoTotalKg: weightEval.pesoTotalKg,
    pesoLimiteKg: weightEval.limitePesoKg,
    pesoExcedido: weightEval.pesoExcedido,
    pesoModo: weightEval.modoPeso,
    pesoMensagem: weightEval.mensagem,
    usaEntregadorProprio: Boolean(loja.usaEntregadorProprio),
  };
}

export async function createPedido(input: {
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
    preco?: number;
    montagemEscolha?: string;
    opcoesIds?: string[];
  }>;
  formaPagamento: 'PIX' | 'DINHEIRO' | 'CARTAO';
  parcelasCartao?: number;
  tipoEntrega?: TipoEntrega;
  cupomCodigo?: string;
  status?: 'AGUARDANDO_CONFIRMACAO' | 'NOVO';
  usarCreditos?: boolean;
  pixChaveUsada?: string;
}) {
  try {
    await ensurePricingConfigs();

    const [loja] = await db.select().from(lojas).where(eq(lojas.id, input.lojaId));
    if (!loja) {
      throw new ValidationError('Loja não encontrada.');
    }
    if (loja.aprovadoAdm === false) {
      throw new ValidationError('Esta loja ainda aguarda aprovação do ADM do BTMFood.');
    }
    if (!loja.ativa) {
      throw new ValidationError('Esta loja está pausada no momento.');
    }

    const tipoEntrega: TipoEntrega =
      input.tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA';
    if (input.formaPagamento === 'DINHEIRO' && tipoEntrega !== 'RETIRADA') {
      throw new ValidationError(
        'Pagamento em dinheiro está disponível apenas na opção Retirar na loja. Para entrega, use PIX ou Cartão.'
      );
    }

    const allConfigs = await db.select().from(configuracoes);
    const rules = parseDeliveryPricingRules(allConfigs);
    const platformRules = parseGfoodPlatformRules(allConfigs);
    const pixConfig = getPlatformPixConfig(allConfigs);

    const lojaIsAguaGas = isAguaEGasCategory(loja.categoria);
    const lojaIsDeliveryOwnDriver =
      !lojaIsAguaGas &&
      isDeliveryCategory(loja.categoria) &&
      Boolean(loja.usaEntregadorProprio);
    const usesCustomOwnDelivery = lojaIsAguaGas || lojaIsDeliveryOwnDriver;
    const aguaGasFeeCfg = usesCustomOwnDelivery
      ? resolveAguaGasDeliveryFeeForLoja(
          loja,
          parseAguaGasDeliveryFeeMap(allConfigs)
        )
      : undefined;

    const resolvedEntregadorOrigem: EntregadorOrigem =
      tipoEntrega === 'ENTREGA' && (loja.usaEntregadorProprio || lojaIsAguaGas)
        ? 'PROPRIO'
        : 'APP';

    let destinoLat = input.destinoLat;
    let destinoLng = input.destinoLng;
    let clienteRecord: typeof clientes.$inferSelect | undefined;
    if (input.clienteId) {
      const [cli] = await db
        .select()
        .from(clientes)
        .where(eq(clientes.id, input.clienteId));
      clienteRecord = cli;
      if (cli && (destinoLat === undefined || destinoLng === undefined)) {
        destinoLat = cli.lat;
        destinoLng = cli.lng;
      }
    }

    if (!clienteRecord || !isValidCpf(clienteRecord.cpf)) {
      throw new ValidationError('CPF obrigatório para pedir');
    }
    if (clienteRecord.bloqueado) {
      throw new ValidationError(
        'Sua conta está bloqueada pelo Administrativo do BTMFood.'
      );
    }
    if (!clienteRecord.emailVerificado) {
      throw new ValidationError(
        'Confirme o e-mail do cliente antes de realizar o pedido.'
      );
    }

    const finalDestinoLat = destinoLat ?? -20.7655;
    const finalDestinoLng = destinoLng ?? -41.5358;

    // Consulta Open-Meteo para prova climática imutável + regra de bloqueio em Estrada de chão
    // Se for Estrada pavimentada (estradaDeChao === false), permite pedir normalmente mesmo com chuva.
    const weatherCheck =
      tipoEntrega === 'ENTREGA'
        ? await checkHeavyRainOpenMeteo(finalDestinoLat, finalDestinoLng)
        : null;

    if (tipoEntrega === 'ENTREGA' && clienteRecord.estradaDeChao) {
      if (weatherCheck?.heavyRain || platformRules.chovendoAgora) {
        throw new ValidationError(HEAVY_RAIN_DIRT_ROAD_MSG);
      }
    }

    const nowIso = new Date().toISOString();
    const lojaClimaSafe: ClimaDeclaracaoTipo =
      loja.climaDeclarado === 'TEMPO_BOM' || loja.climaDeclarado === 'MAU_TEMPO'
        ? loja.climaDeclarado
        : '';
    const initialClimaRegistro: PedidoClimaRegistro = {
      clienteTipoEndereco: clienteRecord.estradaDeChao
        ? 'ESTRADA_DE_CHAO'
        : 'ZONA_URBANA',
      clienteNome: clienteRecord.nome,
      clienteDeclaradoEm: nowIso,
      lojaClima: lojaClimaSafe,
      lojaNome: loja.nome,
      lojaDeclaradoEm: loja.climaDeclaradoEm
        ? loja.climaDeclaradoEm.toISOString()
        : null,
      entregadorClima: '',
      entregadorNome: null,
      entregadorDeclaradoEm: null,
      openMeteoChuvaForte: Boolean(weatherCheck?.heavyRain),
      openMeteoResumo:
        weatherCheck?.summary ||
        (tipoEntrega === 'RETIRADA'
          ? 'Retirada no local.'
          : 'Previsão não consultada.'),
      openMeteoConsultadoEm: weatherCheck?.checkedAt || nowIso,
      incidenteBarro: null,
      eventos: [
        {
          id: `cli-${Date.now()}`,
          papel: 'CLIENTE',
          autorNome: clienteRecord.nome,
          declaracao: clienteRecord.estradaDeChao
            ? 'ESTRADA_DE_CHAO'
            : 'ZONA_URBANA',
          descricao: `Cliente declarou endereço em ${
            clienteRecord.estradaDeChao ? 'Estrada de chão' : 'Estrada pavimentada'
          }${clienteRecord.estradaDeChaoTravada ? ' (travado pelo sistema)' : ''}.`,
          registradoEm: nowIso,
        },
        ...(lojaClimaSafe
          ? [
              {
                id: `loja-${Date.now()}`,
                papel: 'LOJA' as const,
                autorNome: loja.nome,
                declaracao: lojaClimaSafe,
                descricao: `Loja declarou ${
                  lojaClimaSafe === 'TEMPO_BOM'
                    ? 'Tempo bom na região'
                    : 'Mau tempo na região'
                }.`,
                registradoEm: loja.climaDeclaradoEm
                  ? loja.climaDeclaradoEm.toISOString()
                  : nowIso,
              },
            ]
          : []),
        ...(weatherCheck
          ? [
              {
                id: `meteo-${Date.now()}`,
                papel: 'SISTEMA' as const,
                autorNome: 'Open-Meteo',
                declaracao: weatherCheck.heavyRain
                  ? 'CHUVA_FORTE'
                  : 'SEM_CHUVA_FORTE',
                descricao: weatherCheck.summary,
                registradoEm: weatherCheck.checkedAt,
              },
            ]
          : []),
      ],
    };

    const { resolvedItems, subtotalCents } = resolveAuthoritativeMenuItems(
      loja.cardapio ?? [],
      input.itens
    );

    const weightEval = evaluateOrderWeightRules({
      loja,
      itens: resolvedItems,
      tipoEntrega,
      maxAppSupermarketKg: platformRules.limitePesoSupermercadoKg,
      restrictedCategories: platformRules.categoriasLimitePeso,
    });
    if (weightEval.pesoExcedido) {
      throw new ValidationError(weightEval.mensagem);
    }

    const routeResCreate =
      tipoEntrega === 'ENTREGA'
        ? await computeSingleRouteDistanceKmServer(
            { lat: finalDestinoLat, lng: finalDestinoLng },
            { lat: loja.lat, lng: loja.lng }
          )
        : null;
    if (tipoEntrega === 'ENTREGA' && !routeResCreate) {
      throw new ValidationError(
        'Não foi possível calcular a rota rodoviária até esta loja. Verifique o endereço cadastrado.'
      );
    }
    const rawDistanciaKm = routeResCreate ? routeResCreate.distanceKm : 0;

    const maxAllowedRadiusKm = Math.max(
      1,
      platformRules.coberturaEntregaKm ||
        (clienteRecord.cidadeCapital
          ? platformRules.raioClienteCapitalKm
          : platformRules.raioClientePadraoKm)
    );

    if (tipoEntrega === 'ENTREGA' && rawDistanciaKm > maxAllowedRadiusKm) {
      throw new ValidationError(
        `Fora da área de entrega (${rawDistanciaKm.toFixed(1)} km — limite ${maxAllowedRadiusKm} km).`
      );
    }

    if (tipoEntrega === 'ENTREGA' && !loja.usaEntregadorProprio && !lojaIsAguaGas) {
      const driversAvailable = await countAvailableDriversNearStore(
        loja as unknown as {
          lat: number;
          lng: number;
          raioEntregadorKm?: number | null;
        },
        platformRules,
        rawDistanciaKm
      );
      if (driversAvailable === 0) {
        throw new ValidationError(
          'Desculpe! Estamos tentando localizar um entregador para você. Você pode retirar seu pedido no local com FRETE GRÁTIS ou aguardar um pouco.'
        );
      }
    }

    const freteProprioCreate = getLojaFreteProprio(
      loja as unknown as Parameters<typeof getLojaFreteProprio>[0]
    );

    const basePricing = calculateOrderPricing({
      subtotal: fromCents(subtotalCents),
      distanciaKm: rawDistanciaKm,
      rules,
      tipoEntrega,
      entregadorOrigem: resolvedEntregadorOrigem,
      descontoCupom: 0,
      maxAllowedKm: maxAllowedRadiusKm,
      mensalista: Boolean(loja.planoMensalista),
      platformRules,
      isAguaEGas: lojaIsAguaGas,
      isDeliveryOwnDriver: lojaIsDeliveryOwnDriver,
      customDeliveryFeeMode: aguaGasFeeCfg?.modo,
      customDeliveryFeeValue: aguaGasFeeCfg?.valor,
      valorInicialFrete: freteProprioCreate.valor_inicial,
      valorPorKmFrete: freteProprioCreate.valor_por_km,
      freteGratisAcima: (loja as { freteGratisAcima?: number | null }).freteGratisAcima ?? null,
    });

    const taxaEntregaCents = toCents(basePricing.taxaEntregaCliente);
    const coupon = await resolveCouponDiscountCents({
      cupomCodigo: input.cupomCodigo,
      lojaId: loja.id,
      lojaCidade: `${loja.cidade || ''} ${loja.endereco || ''}`,
      clienteId: clienteRecord.id,
      subtotalCents,
      taxaEntregaCents,
      tipoEntrega,
    });

    if (input.cupomCodigo && input.cupomCodigo.trim() && !coupon.valid) {
      throw new ValidationError(coupon.message || 'Cupom inválido.');
    }

    const finalPricing = calculateOrderPricing({
      subtotal: fromCents(subtotalCents),
      distanciaKm: rawDistanciaKm,
      rules,
      tipoEntrega,
      entregadorOrigem: resolvedEntregadorOrigem,
      descontoCupom: fromCents(coupon.discountCents),
      maxAllowedKm: maxAllowedRadiusKm,
      mensalista: Boolean(loja.planoMensalista),
      platformRules,
      isAguaEGas: lojaIsAguaGas,
      isDeliveryOwnDriver: lojaIsDeliveryOwnDriver,
      customDeliveryFeeMode: aguaGasFeeCfg?.modo,
      customDeliveryFeeValue: aguaGasFeeCfg?.valor,
      valorInicialFrete: freteProprioCreate.valor_inicial,
      valorPorKmFrete: freteProprioCreate.valor_por_km,
      freteGratisAcima: (loja as { freteGratisAcima?: number | null }).freteGratisAcima ?? null,
    });

    const totalCents = toCents(finalPricing.valorTotalCliente);
    const parcelasCartao =
      input.formaPagamento === 'CARTAO' && input.parcelasCartao
        ? Math.max(1, Math.min(12, Math.floor(Number(input.parcelasCartao) || 1)))
        : 1;

    const created = await db.transaction(async (tx) => {
      let saldoAntesCents = 0;
      let saldoDepoisCents = 0;
      let creditoUsadoCents = 0;
      if (input.usarCreditos && clienteRecord) {
        const [freshCli] = await tx
          .select()
          .from(clientes)
          .where(eq(clientes.id, clienteRecord.id));
        saldoAntesCents = Math.max(0, toCents(freshCli?.saldoCreditos));
        saldoDepoisCents = saldoAntesCents;
        if (saldoAntesCents > 0) {
          creditoUsadoCents = Math.min(saldoAntesCents, totalCents);
          saldoDepoisCents = Math.max(0, saldoAntesCents - creditoUsadoCents);
          await tx
            .update(clientes)
            .set({ saldoCreditos: toMoneyString(fromCents(saldoDepoisCents)) })
            .where(eq(clientes.id, clienteRecord.id));
        }
      }

      if (coupon.dbCupomId) {
        await tx
          .update(cupons)
          .set({ usos: sql`${cupons.usos} + 1` })
          .where(eq(cupons.id, coupon.dbCupomId));
      }

      const valorRestanteCents = Math.max(0, totalCents - creditoUsadoCents);
      const isOnlinePayment =
        input.formaPagamento === 'PIX' || input.formaPagamento === 'CARTAO';
      // Pedidos PIX ou Cartão com saldo restante sempre começam em AGUARDANDO_CONFIRMACAO até o Mercado Pago aprovar
      const initialStatus: PedidoStatus =
        isOnlinePayment && valorRestanteCents > 0
          ? 'AGUARDANDO_CONFIRMACAO'
          : 'NOVO';

      const [inserted] = await tx
        .insert(pedidos)
        .values({
          lojaId: loja.id,
          clienteId: input.clienteId ?? null,
          entregadorId: null,
          clienteNome: input.clienteNome,
          enderecoEntrega:
            tipoEntrega === 'RETIRADA'
              ? `Retirada no local (${loja.endereco})`
              : input.enderecoEntrega,
          destinoLat: finalDestinoLat,
          destinoLng: finalDestinoLng,
          distanciaKm: finalPricing.distanciaKm,
          recusadoPorIds: [],
          itens: resolvedItems,
          subtotal: toMoneyString(finalPricing.subtotal),
          taxaEntrega: toMoneyString(finalPricing.taxaEntregaCliente),
          valorTotal: toMoneyString(finalPricing.valorTotalCliente),
          valorLoja: toMoneyString(finalPricing.valorLoja),
          valorEntregador: toMoneyString(finalPricing.valorEntregador),
          taxaLoja: toMoneyString(finalPricing.taxaPedidoLoja),
          valorApp: toMoneyString(finalPricing.ganhoAppTotal),
          formaPagamento: input.formaPagamento,
          parcelasCartao,
          tipoEntrega,
          cupomCodigo: coupon.valid ? coupon.code : '',
          descontoCupom: toMoneyString(finalPricing.descontoCupom),
          entregadorOrigem: resolvedEntregadorOrigem,
          status: initialStatus,
          pixConfirmado: isOnlinePayment && valorRestanteCents === 0,
          pixChaveUsada: input.formaPagamento === 'PIX' ? 'MERCADO_PAGO_PIX' : '',
          creditoUsado: toMoneyString(fromCents(creditoUsadoCents)),
          taxaServicoLojaProprio: fromCents(
            platformRules.taxaServicoEntregadorProprioCents
          ).toFixed(2),
          taxaDevolucaoKm: fromCents(
            platformRules.taxaDevolucaoPorKmCents
          ).toFixed(2),
          pagoLoja: false,
          pagoEntregador: false,
          climaRegistro: initialClimaRegistro,
        })
        .returning();

      return {
        ...inserted,
        valorPagoComSaldo: fromCents(creditoUsadoCents),
        statusPagamentoSaldo:
          creditoUsadoCents > 0 && valorRestanteCents === 0
            ? 'Pago com Saldo'
            : creditoUsadoCents > 0
            ? 'Saldo Parcial'
            : '',
        ...(input.usarCreditos && clienteRecord
          ? {
              saldoAntesPedido: toMoneyString(fromCents(saldoAntesCents)),
              saldoDepoisPedido: toMoneyString(fromCents(saldoDepoisCents)),
            }
          : {}),
      };
    });

    await logRegistro(
      'PEDIDO',
      `Pedido #${created.id} (${
        tipoEntrega === 'RETIRADA'
          ? 'RETIRADA NO LOCAL · FRETE GRÁTIS · TAXA LOJA R$ 0,00'
          : `${finalPricing.distanciaKm.toFixed(2)} km`
      } · ${input.formaPagamento}${
        parcelasCartao > 1 ? ` ${parcelasCartao}x` : ''
      }) — Total: R$ ${finalPricing.valorTotalCliente.toFixed(2)}.`,
      finalPricing.valorTotalCliente
    );

    return created;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to create pedido:', error);
    if (error instanceof Error && error.message.includes('Loja')) {
      throw error;
    }
    throw new Error('Erro ao registrar pedido.', { cause: error });
  }
}

export async function confirmarPixPedido(id: number) {
  try {
    const [pedido] = await db.select().from(pedidos).where(eq(pedidos.id, id));
    if (!pedido) return null;

    const nextStatus =
      pedido.status === 'AGUARDANDO_CONFIRMACAO' ? 'NOVO' : pedido.status;

    const [updated] = await db
      .update(pedidos)
      .set({
        pixConfirmado: true,
        status: nextStatus,
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, id))
      .returning();

    await logRegistro(
      'PIX_CONFIRMADO',
      `PIX recebido confirmado para o Pedido #${updated.id} (${updated.clienteNome}) — pedido liberado (${nextStatus}).`,
      Math.max(0, parseMoney(updated.valorTotal) - parseMoney(updated.creditoUsado))
    );

    return updated;
  } catch (error) {
    console.error('Failed to confirm PIX pedido:', error);
    throw new Error('Erro ao confirmar recebimento do PIX.', { cause: error });
  }
}

function generateDeliveryCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export async function updatePedidoStatus(input: {
  id: number;
  status: PedidoStatus;
  entregadorId?: number | null;
  entregadorOrigem?: EntregadorOrigem;
  codigoConfirmacao?: string;
  validarCodigo?: boolean;
  origem?: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
}) {
  try {
    const [pedido] = await db.select().from(pedidos).where(eq(pedidos.id, input.id));
    if (!pedido) return null;

    const prevStatus = pedido.status;
    const nextStatus = input.status;
    if (
      (prevStatus === 'ENTREGUE' ||
        prevStatus === 'DEVOLVIDO' ||
        prevStatus === 'NAO_DEVOLVIDO') &&
      nextStatus !== prevStatus
    ) {
      if (nextStatus === 'CANCELADO' && prevStatus === 'ENTREGUE') {
        await logRegistro(
          'CANCELAMENTO_BLOQUEADO',
          `${BLOCKED_DELIVERED_CANCEL_LOG} (Pedido #${pedido.id}, origem: ${input.origem ?? 'DESCONHECIDA'}).`
        );
        throw new ValidationError(
          `${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`
        );
      }
      throw new ValidationError(
        `Este pedido já foi finalizado (${prevStatus}) e não pode ter o status alterado.`
      );
    }
    if (prevStatus === 'CANCELADO' && nextStatus !== 'CANCELADO') {
      throw new ValidationError(
        'Este pedido já foi cancelado e não pode ser reaberto.'
      );
    }
    if (
      input.origem === 'LOJA' &&
      isPedidoLockedByAppDriver({
        status: pedido.status as PedidoStatus,
        tipoEntrega: (pedido.tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA') as TipoEntrega,
        entregadorOrigem: (pedido.entregadorOrigem === 'PROPRIO' ? 'PROPRIO' : 'APP') as EntregadorOrigem,
        entregadorId: pedido.entregadorId ?? null,
        coletadoLojaEm: pedido.coletadoLojaEm
          ? pedido.coletadoLojaEm instanceof Date
            ? pedido.coletadoLojaEm.toISOString()
            : String(pedido.coletadoLojaEm)
          : null,
        chegouLojaEm:
          'chegouLojaEm' in pedido && pedido.chegouLojaEm
            ? pedido.chegouLojaEm instanceof Date
              ? pedido.chegouLojaEm.toISOString()
              : String(pedido.chegouLojaEm)
            : null,
      })
    ) {
      throw new ValidationError(LOJA_LOCKED_BY_DRIVER_ERROR);
    }
    if (nextStatus === 'CANCELADO' && input.origem === 'CLIENTE') {
      const canCancel = canClienteCancelPedido({
        status: pedido.status as PedidoStatus,
        coletadoLojaEm: pedido.coletadoLojaEm
          ? pedido.coletadoLojaEm instanceof Date
            ? pedido.coletadoLojaEm.toISOString()
            : String(pedido.coletadoLojaEm)
          : null,
        entregueEm: pedido.status === 'ENTREGUE' ? 'ENTREGUE' : null,
        aceitoEntregadorEm: pedido.aceitoEntregadorEm
          ? pedido.aceitoEntregadorEm instanceof Date
            ? pedido.aceitoEntregadorEm.toISOString()
            : String(pedido.aceitoEntregadorEm)
          : null,
      });
      if (!canCancel) {
        throw new ValidationError(
          pedido.coletadoLojaEm || pedido.entregadorOrigem === 'PROPRIO'
            ? 'Não é possível cancelar: o entregador já saiu para entrega.'
            : pedido.status === 'EM_ENTREGA'
            ? 'Não é possível cancelar: o entregador já está indo buscar seu pedido na loja.'
            : 'Não é possível cancelar: a loja já aceitou este pedido.'
        );
      }
    }
    const [pedidoLoja] = await db
      .select()
      .from(lojas)
      .where(eq(lojas.id, pedido.lojaId));
    const lojaIsAguaGas = isAguaEGasCategory(pedidoLoja?.categoria);
    const lojaIsDeliveryOwnDriver =
      !lojaIsAguaGas &&
      isDeliveryCategory(pedidoLoja?.categoria) &&
      Boolean(pedidoLoja?.usaEntregadorProprio);
    const lojaForcesOwnDriver = lojaIsAguaGas || lojaIsDeliveryOwnDriver;

    const tipoEntrega: TipoEntrega =
      pedido.tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA';

    if (
      lojaForcesOwnDriver &&
      tipoEntrega === 'ENTREGA' &&
      (input.entregadorOrigem === 'APP' ||
        (input.entregadorId !== undefined && input.entregadorId !== null))
    ) {
      throw new ValidationError(
        lojaIsAguaGas
          ? 'Lojas da categoria Água e Gás utilizam apenas entrega própria. O entregador do app não é utilizado nesta categoria.'
          : 'Esta loja está no modo Entrega PRÓPRIA. O entregador do app não é utilizado enquanto esse modo estiver ativo.'
      );
    }

    if (
      prevStatus === 'AGUARDANDO_CONFIRMACAO' &&
      !pedido.pixConfirmado &&
      nextStatus !== 'CANCELADO' &&
      nextStatus !== 'AGUARDANDO_CONFIRMACAO'
    ) {
      throw new ValidationError(
        'Este pedido ainda está aguardando a aprovação real do pagamento no Mercado Pago.'
      );
    }

    const nextEntregadorOrigem: EntregadorOrigem =
      tipoEntrega === 'RETIRADA'
        ? 'APP'
        : lojaForcesOwnDriver
        ? 'PROPRIO'
        : input.entregadorOrigem === 'PROPRIO' ||
          input.entregadorOrigem === 'APP'
        ? input.entregadorOrigem
        : pedido.entregadorOrigem === 'PROPRIO'
        ? 'PROPRIO'
        : 'APP';

    let nextEntregadorId =
      nextEntregadorOrigem === 'PROPRIO' || tipoEntrega === 'RETIRADA'
        ? null
        : pedido.entregadorId;

    if (
      input.entregadorId !== undefined &&
      tipoEntrega === 'ENTREGA' &&
      nextEntregadorOrigem === 'APP'
    ) {
      nextEntregadorId = input.entregadorId;
    }

    // Validação do raio + GPS ligado + cooldown ao aceitar corrida (apenas entregador do app)
    const prevWasAwaitingDriver =
      prevStatus === 'PRONTO' || prevStatus === 'AGUARDANDO_ENTREGADOR';
    if (
      nextStatus === 'EM_ENTREGA' &&
      tipoEntrega === 'ENTREGA' &&
      nextEntregadorOrigem === 'APP' &&
      nextEntregadorId
    ) {
      if (
        prevWasAwaitingDriver &&
        pedido.entregadorId !== null &&
        pedido.entregadorId !== nextEntregadorId
      ) {
        throw new ValidationError(
          'Este pedido já foi aceito por outro entregador.'
        );
      }
      if (
        !prevWasAwaitingDriver &&
        prevStatus !== 'ACEITO' &&
        prevStatus !== 'EM_ENTREGA' &&
        pedido.entregadorId !== nextEntregadorId
      ) {
        throw new ValidationError(
          'Este pedido não está mais disponível para aceite.'
        );
      }
      if (
        prevWasAwaitingDriver &&
        pedido.chamadaEntregadorId !== null &&
        pedido.chamadaEntregadorId !== nextEntregadorId
      ) {
        throw new ValidationError(
          'Tempo esgotado! Este pedido já foi repassado para o próximo entregador.'
        );
      }

      const [ent] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, nextEntregadorId));
      const [loja] = await db
        .select()
        .from(lojas)
        .where(eq(lojas.id, pedido.lojaId));

      if (!ent) {
        throw new Error('Entregador não encontrado.');
      }
      if (ent.inativoAte && ent.inativoAte.getTime() > Date.now()) {
        throw new ValidationError(formatSuspensionBlockMessage(ent));
      }
      if (!ent.gpsAtivo || ent.lat === null || ent.lng === null) {
        throw new Error('Ative o GPS para aceitar esta corrida.');
      }
      if (ent.status === 'RESERVA') {
        throw new Error('Entregador na RESERVA não pode aceitar corridas.');
      }
      if (ent.status === 'OFFLINE') {
        throw new Error('Entregador OFFLINE. Ligue o GPS para ficar ONLINE.');
      }
      if (loja) {
        const cfgRows = await db.select().from(configuracoes);
        const dispatchRadiusKm = parseGfoodPlatformRules(cfgRows).raioEntregadorKm;
        const distKm = haversineKmServer(loja.lat, loja.lng, ent.lat, ent.lng);
        if (distKm > dispatchRadiusKm) {
          throw new Error(
            `Você está a ${distKm.toFixed(1)} km da loja (fora do raio máximo de ${dispatchRadiusKm} km).`
          );
        }
        const hasValidDestino =
          typeof pedido.destinoLat === 'number' &&
          Number.isFinite(pedido.destinoLat) &&
          typeof pedido.destinoLng === 'number' &&
          Number.isFinite(pedido.destinoLng) &&
          (pedido.destinoLat !== 0 || pedido.destinoLng !== 0);
        if (hasValidDestino) {
          const distClienteKm = haversineKmServer(
            pedido.destinoLat as number,
            pedido.destinoLng as number,
            ent.lat,
            ent.lng
          );
          if (distClienteKm > dispatchRadiusKm) {
            throw new Error(
              `Você está a ${distClienteKm.toFixed(1)} km do cliente (fora do raio máximo de ${dispatchRadiusKm} km).`
            );
          }
        }
      }

      // Validação de rota múltipla (até 3 pedidos da mesma loja a até 3 km entre si, antes de sair da loja)
      const activeBatchRows = await db
        .select({
          id: pedidos.id,
          lojaId: pedidos.lojaId,
          destinoLat: pedidos.destinoLat,
          destinoLng: pedidos.destinoLng,
          coletadoLojaEm: pedidos.coletadoLojaEm,
          chegouClienteEm: pedidos.chegouClienteEm,
          tipoEntrega: pedidos.tipoEntrega,
          entregadorOrigem: pedidos.entregadorOrigem,
        })
        .from(pedidos)
        .where(
          and(
            eq(pedidos.entregadorId, nextEntregadorId),
            eq(pedidos.status, 'EM_ENTREGA')
          )
        );
      const otherActiveBatch = activeBatchRows
        .filter(
          (r) =>
            r.id !== pedido.id &&
            r.tipoEntrega !== 'RETIRADA' &&
            r.entregadorOrigem !== 'PROPRIO'
        )
        .map((r) => ({
          id: r.id,
          lojaId: r.lojaId,
          destinoLat: Number(r.destinoLat ?? 0),
          destinoLng: Number(r.destinoLng ?? 0),
          coletadoLojaEm: r.coletadoLojaEm ? r.coletadoLojaEm.toISOString() : null,
          chegouClienteEm: r.chegouClienteEm ? r.chegouClienteEm.toISOString() : null,
        }));
      const batchCheck = canDriverAcceptBatchOrder(
        {
          lojaId: pedido.lojaId,
          destinoLat: Number(pedido.destinoLat ?? 0),
          destinoLng: Number(pedido.destinoLng ?? 0),
          tipoEntrega: 'ENTREGA',
          entregadorOrigem: nextEntregadorOrigem,
        },
        otherActiveBatch
      );
      if (!batchCheck.allowed) {
        throw new ValidationError(
          batchCheck.reason ||
            'Não é possível acumular este pedido na rota atual.'
        );
      }
    }

    // Validação do código de 4 dígitos ao finalizar entrega pelo entregador (entregador próprio e retirada na loja não exigem código)
    if (
      nextStatus === 'ENTREGUE' &&
      tipoEntrega !== 'RETIRADA' &&
      nextEntregadorOrigem !== 'PROPRIO' &&
      (input.validarCodigo || input.codigoConfirmacao !== undefined)
    ) {
      const expectedCode = (pedido.codigoEntrega || '').trim();
      const providedCode = String(input.codigoConfirmacao ?? '').trim();
      if (!expectedCode || providedCode !== expectedCode) {
        throw new Error('Código incorreto, tente novamente');
      }
    }

    // Gera código de confirmação de 4 dígitos apenas quando usa entregador do app (retirada na loja não usa código)
    let nextCodigoEntrega = tipoEntrega === 'RETIRADA' ? '' : pedido.codigoEntrega || '';
    if (
      tipoEntrega !== 'RETIRADA' &&
      nextEntregadorOrigem !== 'PROPRIO' &&
      nextStatus === 'EM_ENTREGA' &&
      !nextCodigoEntrega
    ) {
      nextCodigoEntrega = generateDeliveryCode();
    }

    // Recalcula taxas em centavos se entregadorOrigem mudou (ex: Loja escolheu "Já tenho o meu")
    let nextValorLojaStr = pedido.valorLoja;
    let nextValorEntregadorStr = pedido.valorEntregador;
    let nextTaxaLojaStr = pedido.taxaLoja;
    let nextValorAppStr = pedido.valorApp;

    if (
      tipoEntrega === 'ENTREGA' &&
      nextEntregadorOrigem !== pedido.entregadorOrigem
    ) {
      const [lojaForFee] = await db
        .select()
        .from(lojas)
        .where(eq(lojas.id, pedido.lojaId));
      const allConfigs = await db.select().from(configuracoes);
      const rules = parseDeliveryPricingRules(allConfigs);
      const pRules = parseGfoodPlatformRules(allConfigs);
      const usesCustomOwnDeliveryForFee =
        lojaIsAguaGas ||
        (isDeliveryCategory(lojaForFee?.categoria) &&
          nextEntregadorOrigem === 'PROPRIO');
      const aguaGasFeeCfg =
        usesCustomOwnDeliveryForFee && lojaForFee
          ? resolveAguaGasDeliveryFeeForLoja(
              lojaForFee,
              parseAguaGasDeliveryFeeMap(allConfigs)
            )
          : undefined;
      const recalculated = calculateOrderPricing({
        subtotal: parseMoney(pedido.subtotal),
        distanciaKm: pedido.distanciaKm,
        rules,
        tipoEntrega,
        entregadorOrigem: nextEntregadorOrigem,
        descontoCupom: parseMoney(pedido.descontoCupom),
        mensalista: Boolean(lojaForFee?.planoMensalista),
        platformRules: pRules,
        isAguaEGas: lojaIsAguaGas,
        isDeliveryOwnDriver:
          !lojaIsAguaGas &&
          isDeliveryCategory(lojaForFee?.categoria) &&
          nextEntregadorOrigem === 'PROPRIO',
        customDeliveryFeeMode: aguaGasFeeCfg?.modo,
        customDeliveryFeeValue: aguaGasFeeCfg?.valor,
      });
      nextValorLojaStr = toMoneyString(recalculated.valorLoja);
      nextValorEntregadorStr = toMoneyString(recalculated.valorEntregador);
      nextTaxaLojaStr = toMoneyString(recalculated.taxaPedidoLoja);
      nextValorAppStr = toMoneyString(recalculated.ganhoAppTotal);
    }

    // Regra de rota múltipla (2º e 3º pedidos da mesma loja <= 3 km):
    // Entregador recebe kms do trecho + R$ 2,00 de bônus na rota (no 2º pedido), e o restante da taxa inicial fica para o App.
    if (
      nextStatus === 'EM_ENTREGA' &&
      prevStatus !== 'EM_ENTREGA' &&
      tipoEntrega === 'ENTREGA' &&
      nextEntregadorOrigem === 'APP' &&
      nextEntregadorId
    ) {
      const siblingActive = await db
        .select({
          id: pedidos.id,
          lojaId: pedidos.lojaId,
          destinoLat: pedidos.destinoLat,
          destinoLng: pedidos.destinoLng,
          coletadoLojaEm: pedidos.coletadoLojaEm,
          chegouClienteEm: pedidos.chegouClienteEm,
          tipoEntrega: pedidos.tipoEntrega,
          entregadorOrigem: pedidos.entregadorOrigem,
        })
        .from(pedidos)
        .where(
          and(
            eq(pedidos.entregadorId, nextEntregadorId),
            eq(pedidos.status, 'EM_ENTREGA')
          )
        );
      const otherBatch = siblingActive
        .filter(
          (r) =>
            r.id !== pedido.id &&
            r.tipoEntrega !== 'RETIRADA' &&
            r.entregadorOrigem !== 'PROPRIO'
        )
        .map((r) => ({
          id: r.id,
          lojaId: r.lojaId,
          destinoLat: Number(r.destinoLat ?? 0),
          destinoLng: Number(r.destinoLng ?? 0),
          coletadoLojaEm: r.coletadoLojaEm ? r.coletadoLojaEm.toISOString() : null,
          chegouClienteEm: r.chegouClienteEm ? r.chegouClienteEm.toISOString() : null,
        }));
      if (otherBatch.length > 0) {
        const batchCheckPayout = canDriverAcceptBatchOrder(
          {
            lojaId: pedido.lojaId,
            destinoLat: Number(pedido.destinoLat ?? 0),
            destinoLng: Number(pedido.destinoLng ?? 0),
            tipoEntrega: 'ENTREGA',
            entregadorOrigem: 'APP',
          },
          otherBatch
        );
        if (batchCheckPayout.allowed) {
          const cfgsBatch = await db.select().from(configuracoes);
          const batchPayout = calculateBatchAdditionalOrderPayout({
            originalValorEntregadorCents: toCents(nextValorEntregadorStr),
            originalValorAppCents: toCents(nextValorAppStr),
            legKm: batchCheckPayout.legKm,
            includeRouteBonus: true,
            platformRules: parseGfoodPlatformRules(cfgsBatch),
          });
          nextValorEntregadorStr = toMoneyString(
            fromCents(batchPayout.valorEntregadorCents)
          );
          nextValorAppStr = toMoneyString(fromCents(batchPayout.valorAppCents));
        }
      }
    }

    // Credita loja quando o pedido passa de AGUARDANDO_CONFIRMACAO/NOVO para ACEITO / PRONTO / EM_ENTREGA / ENTREGUE pela primeira vez
    const preAccepted =
      prevStatus === 'AGUARDANDO_CONFIRMACAO' || prevStatus === 'NOVO';
    const wasAcceptedBefore =
      prevStatus === 'ACEITO' ||
      prevStatus === 'PRONTO' ||
      prevStatus === 'AGUARDANDO_ENTREGADOR' ||
      prevStatus === 'EM_ENTREGA';
    const isNowAcceptedOrBeyond =
      nextStatus === 'ACEITO' ||
      nextStatus === 'PRONTO' ||
      nextStatus === 'AGUARDANDO_ENTREGADOR' ||
      nextStatus === 'EM_ENTREGA' ||
      nextStatus === 'ENTREGUE';

    if (preAccepted && isNowAcceptedOrBeyond) {
      const valorLojaCents = toCents(nextValorLojaStr);
      await db
        .update(lojas)
        .set({
          saldoReceber: sql`${lojas.saldoReceber} + ${toMoneyString(fromCents(valorLojaCents))}::numeric`,
        })
        .where(eq(lojas.id, pedido.lojaId));
    } else if (
      wasAcceptedBefore &&
      isNowAcceptedOrBeyond &&
      !pedido.pagoLoja &&
      nextValorLojaStr !== pedido.valorLoja
    ) {
      const deltaCents = toCents(nextValorLojaStr) - toCents(pedido.valorLoja);
      if (deltaCents !== 0) {
        const deltaStr = (deltaCents / 100).toFixed(2);
        await db
          .update(lojas)
          .set({
            saldoReceber: sql`GREATEST(0, ${lojas.saldoReceber} + ${deltaStr}::numeric)`,
          })
          .where(eq(lojas.id, pedido.lojaId));
      }
    }

    // Ao cancelar um pedido antes da coleta: estorna Saldo BTM do cliente e reverte crédito antecipado da loja
    if (nextStatus === 'CANCELADO' && prevStatus !== 'CANCELADO') {
      const credUsadoCents = Math.max(0, toCents(pedido.creditoUsado));
      if (credUsadoCents > 0 && pedido.clienteId) {
        await db
          .update(clientes)
          .set({
            saldoCreditos: sql`${clientes.saldoCreditos} + ${toMoneyString(fromCents(credUsadoCents))}::numeric`,
          })
          .where(eq(clientes.id, pedido.clienteId));
      }
      if (wasAcceptedBefore && !pedido.pagoLoja) {
        const prevLojaCents = Math.max(0, toCents(pedido.valorLoja));
        if (prevLojaCents > 0) {
          await db
            .update(lojas)
            .set({
              saldoReceber: sql`GREATEST(0, ${lojas.saldoReceber} - ${toMoneyString(fromCents(prevLojaCents))}::numeric)`,
            })
            .where(eq(lojas.id, pedido.lojaId));
        }
      }
      if (pedido.entregadorId) {
        const stillHasActive = await hasOtherActiveDriverOrdersDb(
          pedido.entregadorId,
          pedido.id
        );
        if (!stillHasActive) {
          await db
            .update(entregadores)
            .set({ status: 'ONLINE' })
            .where(eq(entregadores.id, pedido.entregadorId));
        }
      }
    }

    // Se saiu para entrega com entregador do app, coloca entregador EM_ROTA e contabiliza aceite seguido (7 seguidos = recupera 1 nível)
    if (
      nextStatus === 'EM_ENTREGA' &&
      nextEntregadorOrigem === 'APP' &&
      nextEntregadorId
    ) {
      const [entAccept] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, nextEntregadorId));

      if (entAccept) {
        let nextNivel = entAccept.nivel || 1;
        let nextAceites =
          prevWasAwaitingDriver
            ? (entAccept.aceitesSeguidos || 0) + 1
            : entAccept.aceitesSeguidos || 0;

        let recoveredMsg: string | null = null;
        if (prevWasAwaitingDriver && nextAceites >= 7) {
          if (nextNivel > 1) {
            nextNivel -= 1;
            nextAceites = 0;
            recoveredMsg = `Entregador ${entAccept.nome} completou 7 pedidos aceitos seguidos e recuperou para o NÍVEL ${nextNivel}!`;
          } else {
            nextAceites = 7;
          }
        }

        await db
          .update(entregadores)
          .set({
            status: 'EM_ROTA',
            nivel: nextNivel,
            aceitesSeguidos: nextAceites,
            recusasSeguidas: 0,
            ultimaAtividadeEm: new Date(),
            avisoInatividadeEm: null,
          })
          .where(eq(entregadores.id, nextEntregadorId));

        if (prevStatus !== 'EM_ENTREGA') {
          const driverFirstName = entAccept.nome.trim().split(/\s+/)[0] || entAccept.nome;
          await db.insert(notificacoes).values({
            portal: 'LOJA',
            targetId: pedido.lojaId,
            cidade: '',
            titulo: 'Entregador aceitou a corrida!',
            mensagem: `${driverFirstName} aceitou sua entrega e está a caminho da loja! (Pedido #${pedido.id})`,
            lida: false,
          });
        }

        if (recoveredMsg) {
          await logRegistro('ENTREGADOR_NIVEL', recoveredMsg);
        }
      }
    }

    // Se foi entregue, credita entregador do app e retorna para ONLINE (se GPS ligado) ou OFFLINE (se GPS desligado)
    if (
      nextStatus === 'ENTREGUE' &&
      prevStatus !== 'ENTREGUE' &&
      nextEntregadorOrigem === 'APP' &&
      nextEntregadorId
    ) {
      const [ent] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, nextEntregadorId));
      const stillHasOtherActive = await hasOtherActiveDriverOrdersDb(
        nextEntregadorId,
        pedido.id
      );
      const valorEntregador = parseMoney(nextValorEntregadorStr);
      await db
        .update(entregadores)
        .set({
          status: stillHasOtherActive
            ? 'EM_ROTA'
            : ent?.gpsAtivo
            ? 'ONLINE'
            : 'OFFLINE',
          ultimaAtividadeEm: new Date(),
          avisoInatividadeEm: null,
          saldoReceber: sql`${entregadores.saldoReceber} + ${toMoneyString(valorEntregador)}::numeric`,
        })
        .where(eq(entregadores.id, nextEntregadorId));
    }

    let nextChamadaEntregadorId = pedido.chamadaEntregadorId ?? null;
    let nextChamadaIniciadaEm = pedido.chamadaIniciadaEm ?? null;
    let nextAceitoEntregadorEm = pedido.aceitoEntregadorEm ?? null;
    let nextColetadoLojaEm = pedido.coletadoLojaEm ?? null;

    if (nextStatus === 'PRONTO' || nextStatus === 'AGUARDANDO_ENTREGADOR') {
      nextEntregadorId = null;
      nextAceitoEntregadorEm = null;
      nextColetadoLojaEm = null;
      if (tipoEntrega === 'ENTREGA' && nextEntregadorOrigem === 'APP') {
        const [lojaRow] = await db
          .select()
          .from(lojas)
          .where(eq(lojas.id, pedido.lojaId));
        const allEnts = await db.select().from(entregadores);
        const queue = await findEligibleProximityDriversForPedido({
          loja: lojaRow,
          entregadoresList: allEnts,
          recusadoPorIds:
            nextStatus === 'AGUARDANDO_ENTREGADOR'
              ? []
              : Array.isArray(pedido.recusadoPorIds)
              ? pedido.recusadoPorIds
              : [],
          tipoEntrega,
          entregadorOrigem: nextEntregadorOrigem,
          destinoLat: pedido.destinoLat,
          destinoLng: pedido.destinoLng,
        });
        const firstDriver = queue[0]?.entregador ?? null;
        nextChamadaEntregadorId = firstDriver?.id ?? null;
        nextChamadaIniciadaEm =
          nextStatus === 'AGUARDANDO_ENTREGADOR'
            ? new Date()
            : firstDriver
            ? new Date()
            : null;
      } else {
        nextChamadaEntregadorId = null;
        nextChamadaIniciadaEm = null;
      }
    } else if (nextStatus === 'EM_ENTREGA') {
      nextChamadaEntregadorId = null;
      nextChamadaIniciadaEm = null;
      if (prevStatus !== 'EM_ENTREGA' || !nextAceitoEntregadorEm) {
        nextAceitoEntregadorEm = new Date();
      }
      if (nextEntregadorOrigem === 'PROPRIO') {
        nextColetadoLojaEm = nextColetadoLojaEm ?? new Date();
      } else if (prevStatus !== 'EM_ENTREGA') {
        nextColetadoLojaEm = null;
      }
    } else {
      nextChamadaEntregadorId = null;
      nextChamadaIniciadaEm = null;
      if (nextStatus === 'CANCELADO' || nextStatus === 'NOVO' || nextStatus === 'ACEITO') {
        nextAceitoEntregadorEm = null;
        nextColetadoLojaEm = null;
      }
    }

    const nextDevolucaoStatus =
      nextStatus === 'ENTREGUE' &&
      (pedido.chegouClienteEm || pedido.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO')
        ? 'LOCALIZADO_ENTREGUE'
        : pedido.devolucaoStatus || '';

    // Anexa de forma imutável a declaração de clima do entregador ao registro do pedido (sem apagar histórico)
    let nextClimaRegistro: PedidoClimaRegistro | null | undefined = undefined;
    if (nextStatus === 'EM_ENTREGA' && nextEntregadorId) {
      const [driverRec] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, nextEntregadorId))
        .limit(1);
      if (driverRec) {
        const nowIso = new Date().toISOString();
        const driverClimaSafe: ClimaDeclaracaoTipo =
          driverRec.climaDeclarado === 'TEMPO_BOM' ||
          driverRec.climaDeclarado === 'MAU_TEMPO'
            ? driverRec.climaDeclarado
            : '';
        let fallbackLojaRec: typeof lojas.$inferSelect | undefined;
        if (!pedido.climaRegistro) {
          const [foundLoja] = await db
            .select()
            .from(lojas)
            .where(eq(lojas.id, pedido.lojaId))
            .limit(1);
          fallbackLojaRec = foundLoja;
        }
        const baseRegistro: PedidoClimaRegistro = pedido.climaRegistro ?? {
          clienteTipoEndereco: 'ZONA_URBANA',
          clienteNome: pedido.clienteNome,
          clienteDeclaradoEm: pedido.createdAt.toISOString(),
          lojaClima:
            fallbackLojaRec?.climaDeclarado === 'TEMPO_BOM' ||
            fallbackLojaRec?.climaDeclarado === 'MAU_TEMPO'
              ? fallbackLojaRec.climaDeclarado
              : '',
          lojaNome: fallbackLojaRec?.nome || 'Loja',
          lojaDeclaradoEm: fallbackLojaRec?.climaDeclaradoEm
            ? fallbackLojaRec.climaDeclaradoEm.toISOString()
            : null,
          entregadorClima: '',
          entregadorNome: null,
          entregadorDeclaradoEm: null,
          openMeteoChuvaForte: false,
          openMeteoResumo: 'Registro criado no aceite do entregador.',
          openMeteoConsultadoEm: nowIso,
          incidenteBarro: null,
          eventos: [],
        };
        const alreadyLoggedDriver = baseRegistro.eventos.some(
          (ev) =>
            ev.papel === 'ENTREGADOR' &&
            ev.autorNome === driverRec.nome &&
            ev.declaracao === (driverClimaSafe || 'NAO_DECLARADO')
        );
        nextClimaRegistro = {
          ...baseRegistro,
          entregadorClima: driverClimaSafe,
          entregadorNome: driverRec.nome,
          entregadorDeclaradoEm: driverRec.climaDeclaradoEm
            ? driverRec.climaDeclaradoEm.toISOString()
            : nowIso,
          eventos: alreadyLoggedDriver
            ? baseRegistro.eventos
            : [
                ...baseRegistro.eventos,
                {
                  id: `ent-${Date.now()}`,
                  papel: 'ENTREGADOR',
                  autorNome: driverRec.nome,
                  declaracao: driverClimaSafe || 'NAO_DECLARADO',
                  descricao: `Entregador aceitou a corrida tendo declarado: ${
                    driverClimaSafe === 'TEMPO_BOM'
                      ? 'Tempo bom'
                      : driverClimaSafe === 'MAU_TEMPO'
                      ? 'Mau tempo - chuva / barro / estrada ruim'
                      : 'Não declarado'
                  }.`,
                  registradoEm: driverRec.climaDeclaradoEm
                    ? driverRec.climaDeclaradoEm.toISOString()
                    : nowIso,
                },
              ],
        };
      }
    }

    const [updated] = await db
      .update(pedidos)
      .set({
        status: nextStatus,
        entregadorId: nextEntregadorId,
        entregadorOrigem: nextEntregadorOrigem,
        valorLoja: nextValorLojaStr,
        valorEntregador: nextValorEntregadorStr,
        taxaLoja: nextTaxaLojaStr,
        valorApp: nextValorAppStr,
        codigoEntrega: nextCodigoEntrega,
        chamadaEntregadorId: nextChamadaEntregadorId,
        chamadaIniciadaEm: nextChamadaIniciadaEm,
        aceitoEntregadorEm: nextAceitoEntregadorEm,
        coletadoLojaEm: nextColetadoLojaEm,
        ...(nextClimaRegistro ? { climaRegistro: nextClimaRegistro } : {}),
        ...(nextStatus === 'ENTREGUE'
          ? {
              devolucaoStatus: nextDevolucaoStatus,
              ...(nextDevolucaoStatus === 'LOCALIZADO_ENTREGUE'
                ? { devolucaoResolvidaEm: new Date() }
                : {}),
            }
          : {}),
        updatedAt: new Date(),
      })
      .where(eq(pedidos.id, input.id))
      .returning();

    if (nextStatus === 'ENTREGUE' && prevStatus !== 'ENTREGUE') {
      await upsertPedidoDeliveryMetaRepo(updated.id, {
        entregueEm: new Date().toISOString(),
      });
    }

    const proprioFeeFormatted = fromCents(toCents(nextTaxaLojaStr))
      .toFixed(2)
      .replace('.', ',');

    await logRegistro(
      'PEDIDO',
      `Pedido #${updated.id} atualizado de ${prevStatus} para ${nextStatus}${
        nextStatus === 'ACEITO' && tipoEntrega === 'ENTREGA'
          ? ` (${
              nextEntregadorOrigem === 'PROPRIO'
                ? `Entregador próprio da loja · taxa R$ ${proprioFeeFormatted}`
                : 'Entregador do app BTMFood'
            })`
          : ''
      }${
        nextStatus === 'EM_ENTREGA' &&
        nextEntregadorOrigem !== 'PROPRIO' &&
        nextCodigoEntrega
          ? ` (Código entrega: ${nextCodigoEntrega})`
          : ''
      }.`
    );

    return updated;
  } catch (error) {
    console.error('Failed to update pedido status:', error);
    if (error instanceof ValidationError) throw error;
    if (
      error instanceof Error &&
      (error.message.includes('GPS') ||
        error.message.includes('8 km') ||
        error.message.includes('RESERVA') ||
        error.message.includes('INATIVO') ||
        error.message.includes('Tempo esgotado') ||
        error.message.includes('Código errado'))
    ) {
      throw error;
    }
    throw new Error('Erro ao atualizar status do pedido.', { cause: error });
  }
}

export async function chamarEntregadorPedido(id: number) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, id));
    if (!pedido) return null;

    if (
      pedido.status === 'ENTREGUE' ||
      pedido.status === 'DEVOLVIDO' ||
      pedido.status === 'NAO_DEVOLVIDO' ||
      pedido.status === 'CANCELADO'
    ) {
      throw new ValidationError(
        'Este pedido já foi finalizado e não pode chamar entregador.'
      );
    }
    if (pedido.tipoEntrega === 'RETIRADA') {
      throw new ValidationError(
        'Este pedido é para retirada na loja e não utiliza entregador.'
      );
    }
    if (pedido.entregadorOrigem === 'PROPRIO') {
      throw new ValidationError(
        'Este pedido está configurado para entregador próprio da loja.'
      );
    }
    if (pedido.status === 'EM_ENTREGA' && pedido.entregadorId) {
      return pedido;
    }

    const now = new Date();
    const nowMs = now.getTime();

    // Evita chamada duplicada se já estiver aguardando entregador dentro da janela de 2 minutos
    if (
      pedido.status === 'AGUARDANDO_ENTREGADOR' &&
      pedido.entregadorId === null &&
      pedido.chamadaIniciadaEm &&
      nowMs - pedido.chamadaIniciadaEm.getTime() < DRIVER_CALL_TIMEOUT_MS
    ) {
      return pedido;
    }

    const [[lojaRow], allEnts] = await Promise.all([
      db.select().from(lojas).where(eq(lojas.id, pedido.lojaId)),
      db.select().from(entregadores),
    ]);

    if (isAguaEGasCategory(lojaRow?.categoria)) {
      throw new ValidationError(
        'Lojas da categoria Água e Gás utilizam apenas entrega própria. O entregador do app não pode ser chamado nesta categoria.'
      );
    }
    if (
      isDeliveryCategory(lojaRow?.categoria) &&
      Boolean(lojaRow?.usaEntregadorProprio)
    ) {
      throw new ValidationError(
        'Esta loja está no modo Entrega PRÓPRIA. O entregador do app não pode ser chamado enquanto esse modo estiver ativo.'
      );
    }

    const queue = await findEligibleProximityDriversForPedido({
      loja: lojaRow,
      entregadoresList: allEnts,
      recusadoPorIds: [],
      tipoEntrega: pedido.tipoEntrega,
      entregadorOrigem: 'APP',
      destinoLat: pedido.destinoLat,
      destinoLng: pedido.destinoLng,
      nowMs,
    });
    const firstDriver = queue[0]?.entregador ?? null;

    const preAccepted =
      pedido.status === 'AGUARDANDO_CONFIRMACAO' ||
      pedido.status === 'NOVO';
    if (preAccepted) {
      const valorLojaCents = toCents(pedido.valorLoja);
      await db
        .update(lojas)
        .set({
          saldoReceber: sql`${lojas.saldoReceber} + ${toMoneyString(fromCents(valorLojaCents))}::numeric`,
        })
        .where(eq(lojas.id, pedido.lojaId));
    }

    const [updated] = await db
      .update(pedidos)
      .set({
        status: 'AGUARDANDO_ENTREGADOR',
        entregadorId: null,
        entregadorOrigem: 'APP',
        recusadoPorIds: [],
        chamadaEntregadorId: firstDriver?.id ?? null,
        chamadaIniciadaEm: now,
        aceitoEntregadorEm: null,
        coletadoLojaEm: null,
        updatedAt: now,
      })
      .where(eq(pedidos.id, id))
      .returning();

    const entregaValorFormatado = fromCents(toCents(pedido.valorEntregador))
      .toFixed(2)
      .replace('.', ',');

    await db.insert(notificacoes).values({
      portal: 'ENTREGADOR',
      targetId: firstDriver?.id ?? null,
      cidade: lojaRow?.cidade ?? '',
      titulo: 'Novo pedido para coleta',
      mensagem: `${lojaRow?.nome || 'Loja'} chamou entregador para o Pedido #${pedido.id} · Você recebe: R$ ${entregaValorFormatado}.`,
      lida: false,
    });

    await logRegistro(
      'CHAMAR_ENTREGADOR',
      `Loja ${lojaRow?.nome || `#${pedido.lojaId}`} chamou entregador para o Pedido #${pedido.id}${
        firstDriver ? ` (tocando para ${firstDriver.nome})` : ' (aguardando entregador online)'
      }.`
    );

    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to call driver for pedido:', error);
    throw new Error('Erro ao chamar entregador para o pedido.', { cause: error });
  }
}

export async function reverterChamadaEntregadorSeExpirada(
  id: number,
  force = false
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, id));
    if (!pedido) return null;

    if (
      pedido.status !== 'AGUARDANDO_ENTREGADOR' ||
      pedido.entregadorId !== null
    ) {
      return pedido;
    }

    const now = new Date();
    const startedMs = pedido.chamadaIniciadaEm?.getTime() ?? 0;
    // Tolerância de 2s para diferença de relógio do cliente (ignora espera se force=true)
    if (
      !force &&
      startedMs > 0 &&
      now.getTime() - startedMs < DRIVER_CALL_TIMEOUT_MS - 2000
    ) {
      return pedido;
    }

    const [updated] = await db
      .update(pedidos)
      .set({
        status: 'PRONTO',
        recusadoPorIds: [],
        chamadaEntregadorId: null,
        chamadaIniciadaEm: null,
        updatedAt: now,
      })
      .where(eq(pedidos.id, id))
      .returning();

    await logRegistro(
      'CHAMADA_EXPIRADA',
      `Pedido #${pedido.id}: 2 minutos sem aceite — botão "Chamar Entregador" liberado novamente.`
    );

    return updated;
  } catch (error) {
    console.error('Failed to expire driver call:', error);
    throw new Error('Erro ao atualizar tempo de chamada do entregador.', {
      cause: error,
    });
  }
}

export async function recusarPedidoEntregador(
  pedidoId: number,
  entregadorId: number
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, pedidoId));
    if (!pedido) return null;

    const currentList = Array.isArray(pedido.recusadoPorIds)
      ? pedido.recusadoPorIds
      : [];
    if (currentList.includes(entregadorId)) return pedido;

    const nextList = [...currentList, entregadorId];
    const [[lojaRow], allEnts] = await Promise.all([
      db.select().from(lojas).where(eq(lojas.id, pedido.lojaId)),
      db.select().from(entregadores),
    ]);
    const queue = await findEligibleProximityDriversForPedido({
      loja: lojaRow,
      entregadoresList: allEnts,
      recusadoPorIds: nextList,
      tipoEntrega: pedido.tipoEntrega,
      entregadorOrigem: pedido.entregadorOrigem,
      destinoLat: pedido.destinoLat,
      destinoLng: pedido.destinoLng,
    });
    const nextDriver = queue[0]?.entregador ?? null;
    const now = new Date();

    const [updated] = await db
      .update(pedidos)
      .set({
        recusadoPorIds: nextList,
        chamadaEntregadorId: nextDriver?.id ?? null,
        chamadaIniciadaEm:
          pedido.status === 'AGUARDANDO_ENTREGADOR'
            ? pedido.chamadaIniciadaEm ?? now
            : nextDriver
            ? now
            : null,
        updatedAt: now,
      })
      .where(eq(pedidos.id, pedidoId))
      .returning();

    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, entregadorId));

    if (ent) {
      let nextNivel = ent.nivel || 1;
      let nextRecusas = (ent.recusasSeguidas || 0) + 1;
      let nextInativoAte = ent.inativoAte;
      let nextMotivoSuspensao = ent.motivoSuspensao ?? '';
      let nextStatus = ent.status;
      let nextGpsAtivo = ent.gpsAtivo;
      let nextEscalatedCount = ent.escalatedCooldownCount || 0;
      let penaltyLog = '';

      if (nextRecusas >= 3) {
        nextRecusas = 0;
        if (nextNivel === 1) {
          nextNivel = 2;
          penaltyLog = `${ent.nome} recusou 3 pedidos e caiu para o NÍVEL 2.`;
        } else if (nextNivel === 2) {
          nextNivel = 3;
          penaltyLog = `${ent.nome} continuou recusando e caiu para o NÍVEL 3.`;
        } else {
          const blockMinutes = Math.min(24 * 60, 30 * Math.pow(2, nextEscalatedCount));
          nextEscalatedCount += 1;
          nextInativoAte = new Date(Date.now() + blockMinutes * 60 * 1000);
          nextMotivoSuspensao = `${blockMinutes} minutos devido a recusas seguidas`;
          nextStatus = 'OFFLINE';
          nextGpsAtivo = false;
          penaltyLog = `${ent.nome} continuou recusando no Nível 3 e ficou bloqueado por ${blockMinutes} minutos.`;
        }
      }

      await db
        .update(entregadores)
        .set({
          nivel: nextNivel,
          recusasSeguidas: nextRecusas,
          aceitesSeguidos: 0,
          escalatedCooldownCount: nextEscalatedCount,
          inativoAte: nextInativoAte,
          motivoSuspensao: nextMotivoSuspensao,
          status: nextStatus,
          gpsAtivo: nextGpsAtivo,
        })
        .where(eq(entregadores.id, entregadorId));

      if (penaltyLog) {
        await logRegistro('ENTREGADOR_NIVEL', penaltyLog);
      }
    }

    await logRegistro(
      'PEDIDO',
      `Pedido #${pedidoId} recusado pelo entregador #${entregadorId} e repassado para ${
        nextDriver ? nextDriver.nome : 'o próximo da fila'
      }.`
    );
    return updated;
  } catch (error) {
    console.error('Failed to decline pedido:', error);
    throw new Error('Erro ao recusar corrida.', { cause: error });
  }
}

export async function timeoutAceitePedido(
  pedidoId: number,
  entregadorId: number
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, pedidoId));
    if (!pedido) return null;

    if (
      (pedido.status !== 'PRONTO' &&
        pedido.status !== 'AGUARDANDO_ENTREGADOR') ||
      pedido.entregadorId !== null ||
      pedido.chamadaEntregadorId !== entregadorId
    ) {
      return pedido;
    }

    const allConfigs = await db.select().from(configuracoes);
    const { acceptSeconds } = parseDispatchTimeoutRules(allConfigs);
    const now = new Date();
    const startedMs = pedido.chamadaIniciadaEm?.getTime() ?? now.getTime();
    const minWaitMs =
      pedido.status === 'AGUARDANDO_ENTREGADOR'
        ? Math.max(0, DRIVER_CALL_TIMEOUT_MS - 1000)
        : Math.max(0, (acceptSeconds - 1) * 1000);
    if (now.getTime() - startedMs < minWaitMs) {
      return pedido;
    }

    const currentList = Array.isArray(pedido.recusadoPorIds)
      ? pedido.recusadoPorIds
      : [];
    const nextList = currentList.includes(entregadorId)
      ? currentList
      : [...currentList, entregadorId];

    const [[lojaRow], allEnts] = await Promise.all([
      db.select().from(lojas).where(eq(lojas.id, pedido.lojaId)),
      db.select().from(entregadores),
    ]);
    const queue = await findEligibleProximityDriversForPedido({
      loja: lojaRow,
      entregadoresList: allEnts,
      recusadoPorIds: nextList,
      tipoEntrega: pedido.tipoEntrega,
      entregadorOrigem: pedido.entregadorOrigem,
      destinoLat: pedido.destinoLat,
      destinoLng: pedido.destinoLng,
      nowMs: now.getTime(),
    });
    const nextDriver = queue[0]?.entregador ?? null;

    const shouldRevertToPronto =
      pedido.status === 'AGUARDANDO_ENTREGADOR' &&
      !nextDriver &&
      now.getTime() - startedMs >= DRIVER_CALL_TIMEOUT_MS - 1000;

    const [updated] = await db
      .update(pedidos)
      .set({
        ...(shouldRevertToPronto ? { status: 'PRONTO' as const } : {}),
        recusadoPorIds: nextList,
        chamadaEntregadorId: nextDriver?.id ?? null,
        chamadaIniciadaEm: nextDriver ? now : null,
        updatedAt: now,
      })
      .where(eq(pedidos.id, pedidoId))
      .returning();

    const expiredDriverName =
      allEnts.find((e) => e.id === entregadorId)?.nome ??
      `Entregador #${entregadorId}`;
    const proximaTentativaEm = !nextDriver
      ? new Date(now.getTime() + DRIVER_RETRY_ALONE_MS).toISOString()
      : null;
    await logRegistro(
      'DESPACHO_TIMEOUT',
      `Pedido #${pedidoId}: tempo de ${acceptSeconds}s expirou para ${expiredDriverName}; ${
        nextDriver
          ? `tocando imediatamente para ${nextDriver.nome}`
          : 'sem outro entregador disponível — volta automaticamente em 1 minuto'
      }.`
    );
    return { ...updated, proximaTentativaEm };
  } catch (error) {
    console.error('Failed to process timeout aceite:', error);
    throw new Error('Erro ao repassar corrida por tempo esgotado.', {
      cause: error,
    });
  }
}

export async function reconvocarEntregadorPedido(
  pedidoId: number,
  entregadorId: number
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, pedidoId));
    if (!pedido) return null;

    if (
      pedido.entregadorId !== null ||
      (pedido.status !== 'PRONTO' && pedido.status !== 'AGUARDANDO_ENTREGADOR')
    ) {
      return pedido;
    }

    const now = new Date();
    const lastUpdateMs = pedido.updatedAt?.getTime() ?? 0;
    if (lastUpdateMs > 0 && now.getTime() + 1500 < lastUpdateMs + DRIVER_RETRY_ALONE_MS) {
      return pedido;
    }

    const [[lojaRow], allEnts] = await Promise.all([
      db.select().from(lojas).where(eq(lojas.id, pedido.lojaId)),
      db.select().from(entregadores),
    ]);
    const currentRecusados = Array.isArray(pedido.recusadoPorIds)
      ? pedido.recusadoPorIds
      : [];
    const otherQueue = await findEligibleProximityDriversForPedido({
      loja: lojaRow,
      entregadoresList: allEnts,
      recusadoPorIds: currentRecusados,
      tipoEntrega: pedido.tipoEntrega,
      entregadorOrigem: pedido.entregadorOrigem,
      destinoLat: pedido.destinoLat,
      destinoLng: pedido.destinoLng,
      nowMs: now.getTime(),
    });
    if (otherQueue.length > 0) {
      const [updated] = await db
        .update(pedidos)
        .set({
          chamadaEntregadorId: otherQueue[0].entregador.id,
          chamadaIniciadaEm: now,
          updatedAt: now,
        })
        .where(eq(pedidos.id, pedidoId))
        .returning();
      return { ...updated, proximaTentativaEm: null };
    }

    const freshQueue = await findEligibleProximityDriversForPedido({
      loja: lojaRow,
      entregadoresList: allEnts,
      recusadoPorIds: [],
      tipoEntrega: pedido.tipoEntrega,
      entregadorOrigem: pedido.entregadorOrigem,
      destinoLat: pedido.destinoLat,
      destinoLng: pedido.destinoLng,
      nowMs: now.getTime(),
    });
    const targetDriverId =
      freshQueue[0]?.entregador.id ?? (entregadorId > 0 ? entregadorId : null);
    const [updated] = await db
      .update(pedidos)
      .set({
        recusadoPorIds: [],
        chamadaEntregadorId: targetDriverId,
        chamadaIniciadaEm: targetDriverId ? now : null,
        updatedAt: now,
      })
      .where(eq(pedidos.id, pedidoId))
      .returning();

    await logRegistro(
      'DESPACHO_RECONVOCACAO',
      `Pedido #${pedidoId}: sem outro entregador após 1 minuto — reenviado automaticamente para entregador #${targetDriverId ?? entregadorId}.`
    );
    return { ...updated, proximaTentativaEm: null };
  } catch (error) {
    console.error('Failed to reconvocar entregador:', error);
    throw new Error('Erro ao reconvocar entregador.', { cause: error });
  }
}

export async function confirmarColetaPedidoLoja(
  pedidoId: number,
  callerEntregadorId?: number | null
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, pedidoId));
    if (!pedido) return null;

    if (pedido.status !== 'EM_ENTREGA') {
      throw new ValidationError(
        'O pedido precisa estar EM_ENTREGA para confirmar a retirada na loja.'
      );
    }
    if (
      callerEntregadorId &&
      pedido.entregadorId !== callerEntregadorId
    ) {
      throw new ValidationError(
        'Este pedido não está mais com você (passou para outro entregador).'
      );
    }
    if (pedido.coletadoLojaEm) {
      return pedido;
    }

    const now = new Date();
    const [updated] = await db
      .update(pedidos)
      .set({
        coletadoLojaEm: now,
        updatedAt: now,
      })
      .where(eq(pedidos.id, pedidoId))
      .returning();

    await logRegistro(
      'PEDIDO_COLETA',
      `Pedido #${pedido.id} retirado na loja — entregador a caminho do cliente.`
    );
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to confirm pickup:', error);
    throw new Error('Erro ao confirmar retirada na loja.', { cause: error });
  }
}

export async function solicitarTrocaVeiculoPedido(input: {
  pedidoId: number;
  entregadorId: number;
  motivo: string;
}) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, input.pedidoId));
    if (!pedido) return null;

    if (pedido.status !== 'EM_ENTREGA' || pedido.entregadorOrigem !== 'APP') {
      throw new ValidationError(
        'Só é possível pedir repasse ao Suporte para pedidos em entrega pelo app.'
      );
    }
    if (pedido.entregadorId !== input.entregadorId) {
      throw new ValidationError(
        'Este pedido não está atribuído a você no momento.'
      );
    }
    if (pedido.trocaVeiculoStatus === 'PENDENTE') {
      return pedido;
    }

    const motivoLimpo = String(input.motivo ?? '').trim();
    if (motivoLimpo.length < 4) {
      throw new ValidationError(
        'Descreva brevemente o problema no veículo para o Suporte avaliar.'
      );
    }

    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, input.entregadorId));

    const now = new Date();
    const [updated] = await db
      .update(pedidos)
      .set({
        trocaVeiculoStatus: 'PENDENTE',
        trocaVeiculoMotivo: motivoLimpo.slice(0, 300),
        trocaVeiculoSolicitadaEm: now,
        trocaVeiculoEntregadorId: input.entregadorId,
        updatedAt: now,
      })
      .where(eq(pedidos.id, input.pedidoId))
      .returning();

    await db.insert(chamadosSuporte).values({
      origem: 'ENTREGADOR',
      remetenteNome: ent?.nome ?? `Entregador #${input.entregadorId}`,
      assunto: `Pedido #${pedido.id} — Quebra de veículo (Solicita repasse)`,
      mensagem: `O entregador ${
        ent?.nome ?? `#${input.entregadorId}`
      } informou problema no veículo: "${motivoLimpo.slice(
        0,
        300
      )}". Somente o Suporte decide se passa a encomenda e escolhe outro entregador próximo.`,
      status: 'ABERTO',
      respostaAdm: '',
    });

    await logRegistro(
      'TROCA_VEICULO',
      `Pedido #${pedido.id}: ${
        ent?.nome ?? `Entregador #${input.entregadorId}`
      } pediu repasse por quebra de veículo ("${motivoLimpo.slice(
        0,
        120
      )}"). Aguardando decisão do Suporte.`
    );

    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to request vehicle breakdown transfer:', error);
    throw new Error('Erro ao solicitar repasse ao Suporte.', { cause: error });
  }
}

export async function resolverTrocaVeiculoSuporte(input: {
  pedidoId: number;
  acao: 'APROVAR' | 'RECUSAR';
  novoEntregadorId?: number | null;
  observacao?: string;
}) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, input.pedidoId));
    if (!pedido) return null;

    if (pedido.status !== 'EM_ENTREGA' || pedido.entregadorOrigem !== 'APP') {
      throw new ValidationError(
        'O pedido precisa estar EM_ENTREGA com entregador do app para decisão de repasse.'
      );
    }

    const oldDriverId = pedido.entregadorId;
    const now = new Date();
    const obs = String(input.observacao ?? '').trim().slice(0, 240);

    if (input.acao === 'RECUSAR') {
      const [updated] = await db
        .update(pedidos)
        .set({
          trocaVeiculoStatus: 'RECUSADA',
          updatedAt: now,
        })
        .where(eq(pedidos.id, input.pedidoId))
        .returning();

      await logRegistro(
        'TROCA_VEICULO_RECUSADA',
        `Suporte recusou o repasse do Pedido #${pedido.id}${
          obs ? ` (${obs})` : ''
        }. Entregador atual segue com a entrega.`
      );
      return updated;
    }

    const novoId = Number(input.novoEntregadorId);
    if (!Number.isInteger(novoId) || novoId <= 0) {
      throw new ValidationError(
        'Escolha um entregador próximo ONLINE para assumir a encomenda.'
      );
    }
    if (oldDriverId && novoId === oldDriverId) {
      throw new ValidationError(
        'Escolha um entregador diferente do atual para assumir a encomenda.'
      );
    }

    const [newDriver] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, novoId));

    if (!newDriver) {
      throw new ValidationError('Novo entregador escolhido não encontrado.');
    }
    if (newDriver.inativoAte && newDriver.inativoAte.getTime() > Date.now()) {
      throw new ValidationError(
        `${newDriver.nome} está suspenso/inativo no momento e não pode assumir.`
      );
    }
    if (newDriver.status !== 'ONLINE' || !newDriver.gpsAtivo) {
      throw new ValidationError(
        `${newDriver.nome} precisa estar ONLINE com GPS ligado para assumir a corrida.`
      );
    }

    if (oldDriverId) {
      await db
        .update(entregadores)
        .set({
          status: 'OFFLINE',
          gpsAtivo: false,
        })
        .where(eq(entregadores.id, oldDriverId));
    }

    await db
      .update(entregadores)
      .set({
        status: 'EM_ROTA',
        ultimaAtividadeEm: now,
        avisoInatividadeEm: null,
      })
      .where(eq(entregadores.id, novoId));

    const [updated] = await db
      .update(pedidos)
      .set({
        entregadorId: novoId,
        trocaVeiculoStatus: 'APROVADA',
        aceitoEntregadorEm: pedido.coletadoLojaEm ? pedido.aceitoEntregadorEm : now,
        chegouClienteEm: null,
        devolucaoStatus: '',
        devolucaoIniciadaEm: null,
        updatedAt: now,
      })
      .where(eq(pedidos.id, input.pedidoId))
      .returning();

    const [oldDriver] = oldDriverId
      ? await db
          .select()
          .from(entregadores)
          .where(eq(entregadores.id, oldDriverId))
      : [undefined];

    await logRegistro(
      'TROCA_VEICULO_APROVADA',
      `Suporte autorizou repasse do Pedido #${pedido.id} de ${
        oldDriver?.nome ?? `#${oldDriverId}`
      } para ${newDriver.nome}${obs ? ` (${obs})` : ''}.`
    );

    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to resolve vehicle breakdown handoff:', error);
    throw new Error('Erro ao decidir repasse de veículo.', { cause: error });
  }
}

export async function marcarChegadaClientePedido(
  pedidoId: number,
  callerEntregadorId?: number | null,
  driverCoords?: { lat?: number | null; lng?: number | null }
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, pedidoId));
    if (!pedido) return null;

    if (pedido.status !== 'EM_ENTREGA') {
      throw new ValidationError(
        'O pedido precisa estar EM_ENTREGA para iniciar a espera no endereço do cliente.'
      );
    }
    if (callerEntregadorId && pedido.entregadorId !== callerEntregadorId) {
      throw new ValidationError(
        'Este pedido não está mais atribuído a você.'
      );
    }
    if (!pedido.coletadoLojaEm && pedido.entregadorOrigem !== 'PROPRIO') {
      throw new ValidationError(
        'Confirme primeiro a retirada do pedido na loja antes de informar chegada no cliente.'
      );
    }
    if (pedido.chegouClienteEm) {
      return pedido;
    }

    if (isValidNonZeroCoords(pedido.destinoLat, pedido.destinoLng)) {
      if (
        !driverCoords ||
        typeof driverCoords.lat !== 'number' ||
        typeof driverCoords.lng !== 'number' ||
        !Number.isFinite(driverCoords.lat) ||
        !Number.isFinite(driverCoords.lng)
      ) {
        throw new ValidationError(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
      }
      const distMeters = Math.round(
        haversineKm(pedido.destinoLat, pedido.destinoLng, driverCoords.lat, driverCoords.lng) *
          1000
      );
      if (distMeters > DRIVER_GPS_ACTION_RADIUS_METERS) {
        throw new ValidationError(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
      }
    }

    const now = new Date();
    const [updated] = await db
      .update(pedidos)
      .set({
        coletadoLojaEm: pedido.coletadoLojaEm ?? now,
        chegouClienteEm: now,
        updatedAt: now,
      })
      .where(eq(pedidos.id, pedidoId))
      .returning();

    await logRegistro(
      'CHEGADA_CLIENTE',
      `Pedido #${pedido.id}: entregador chegou no endereço do cliente. Espera de 15 min iniciada.`
    );
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to mark customer arrival:', error);
    throw new Error('Erro ao registrar chegada no cliente.', { cause: error });
  }
}

export async function iniciarDevolucaoPedido(
  pedidoId: number,
  callerEntregadorId?: number | null
) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, pedidoId));
    if (!pedido) return null;

    if (pedido.status !== 'EM_ENTREGA') {
      throw new ValidationError(
        'O pedido precisa estar EM_ENTREGA para iniciar a devolução.'
      );
    }
    if (callerEntregadorId && pedido.entregadorId !== callerEntregadorId) {
      throw new ValidationError(
        'Este pedido não está atribuído a você.'
      );
    }
    if (!pedido.coletadoLojaEm && pedido.entregadorOrigem !== 'PROPRIO') {
      throw new ValidationError(
        'O pedido precisa ter sido retirado na loja antes de iniciar uma devolução.'
      );
    }
    if (!pedido.chegouClienteEm) {
      throw new ValidationError(
        'Clique primeiro em "Cheguei no Endereço" para contar os 15 minutos de espera pelo cliente.'
      );
    }

    const allConfigs = await db.select().from(configuracoes);
    const { customerWaitMinutes } = parseDispatchTimeoutRules(allConfigs);
    const waitMs = customerWaitMinutes * 60 * 1000;
    const elapsedMs = Date.now() - pedido.chegouClienteEm.getTime();
    if (elapsedMs < waitMs) {
      const remainingMin = Math.max(1, Math.ceil((waitMs - elapsedMs) / 60000));
      throw new ValidationError(
        `Aguarde os ${customerWaitMinutes} minutos completos no endereço do cliente antes de devolver (faltam cerca de ${remainingMin} min).`
      );
    }

    if (pedido.devolucaoStatus === 'AGUARDANDO_DEVOLUCAO') {
      return pedido;
    }

    const now = new Date();
    const [updated] = await db
      .update(pedidos)
      .set({
        devolucaoStatus: 'AGUARDANDO_DEVOLUCAO',
        devolucaoIniciadaEm: now,
        updatedAt: now,
      })
      .where(eq(pedidos.id, pedidoId))
      .returning();

    await logRegistro(
      'DEVOLUCAO_INICIADA',
      `Pedido #${pedido.id}: cliente não localizado após ${customerWaitMinutes} min. Entregador iniciou devolução à loja/app (75% da taxa ao confirmar).`
    );
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to initiate order return:', error);
    throw new Error('Erro ao iniciar devolução do pedido.', { cause: error });
  }
}

export async function confirmarDevolucaoPedido(input: {
  pedidoId: number;
  resultado: 'DEVOLVIDO' | 'NAO_DEVOLVIDO';
  observacao?: string;
}) {
  try {
    const [pedido] = await db
      .select()
      .from(pedidos)
      .where(eq(pedidos.id, input.pedidoId));
    if (!pedido) return null;

    if (
      pedido.status === 'ENTREGUE' ||
      pedido.status === 'DEVOLVIDO' ||
      pedido.status === 'NAO_DEVOLVIDO' ||
      pedido.status === 'CANCELADO'
    ) {
      throw new ValidationError(
        `Este pedido já foi encerrado com status ${pedido.status}.`
      );
    }
    if (pedido.status !== 'EM_ENTREGA') {
      throw new ValidationError(
        'O pedido precisa estar EM_ENTREGA para registrar devolução ou não devolução.'
      );
    }
    if (!pedido.coletadoLojaEm && pedido.entregadorOrigem !== 'PROPRIO') {
      throw new ValidationError(
        'O pedido ainda não foi retirado na loja — devolução indisponível.'
      );
    }

    const now = new Date();
    const driverId = pedido.entregadorId;
    const origFeeCents = Math.max(0, toCents(pedido.valorEntregador));
    const obs = String(input.observacao ?? '').trim().slice(0, 240);

    if (input.resultado === 'DEVOLVIDO') {
      const payout75Cents = Math.round((origFeeCents * 75) / 100);
      const payout75Str = (payout75Cents / 100).toFixed(2);

      if (driverId && pedido.entregadorOrigem === 'APP') {
        const [ent] = await db
          .select()
          .from(entregadores)
          .where(eq(entregadores.id, driverId));
        const stillHasOtherActiveDev = await hasOtherActiveDriverOrdersDb(
          driverId,
          pedido.id
        );
        await db
          .update(entregadores)
          .set({
            status: stillHasOtherActiveDev
              ? 'EM_ROTA'
              : ent?.gpsAtivo
              ? 'ONLINE'
              : 'OFFLINE',
            ultimaAtividadeEm: now,
            avisoInatividadeEm: null,
            saldoReceber: sql`${entregadores.saldoReceber} + ${payout75Str}::numeric`,
          })
          .where(eq(entregadores.id, driverId));
      }

      const [updated] = await db
        .update(pedidos)
        .set({
          status: 'DEVOLVIDO',
          devolucaoStatus: 'DEVOLVIDO',
          devolucaoIniciadaEm: pedido.devolucaoIniciadaEm ?? now,
          devolucaoResolvidaEm: now,
          devolucaoValorAjuste: payout75Str,
          valorEntregador: payout75Str,
          updatedAt: now,
        })
        .where(eq(pedidos.id, input.pedidoId))
        .returning();

      await logRegistro(
        'DEVOLUCAO_CONFIRMADA',
        `Pedido #${pedido.id} devolvido à loja/app${
          obs ? ` (${obs})` : ''
        }. App pagou 75% da taxa ao entregador: R$ ${(payout75Cents / 100).toFixed(2).replace('.', ',')}.`,
        payout75Cents / 100
      );
      return updated;
    }

    // NAO_DEVOLVIDO: desconta o valor da entrega dele e aplica suspensão progressiva (3h -> 6h -> 24h)
    const deductStr = (origFeeCents / 100).toFixed(2);
    let suspensionMsg = '';

    if (driverId && pedido.entregadorOrigem === 'APP') {
      const [ent] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, driverId));

      if (ent) {
        const nextCount = (ent.naoDevolucoesCount ?? 0) + 1;
        const hours = nextCount === 1 ? 3 : nextCount === 2 ? 6 : 24;
        const suspensoAte = new Date(now.getTime() + hours * 60 * 60 * 1000);
        const motivo = `${hours} horas por não devolver pedido #${pedido.id} (${nextCount}ª ocorrência)`;

        await db
          .update(entregadores)
          .set({
            status: 'OFFLINE',
            gpsAtivo: false,
            naoDevolucoesCount: nextCount,
            inativoAte: suspensoAte,
            motivoSuspensao: motivo,
            saldoReceber: sql`${entregadores.saldoReceber} - ${deductStr}::numeric`,
          })
          .where(eq(entregadores.id, driverId));

        suspensionMsg = `${ent.nome} descontado em R$ ${(origFeeCents / 100)
          .toFixed(2)
          .replace('.', ',')} e suspenso por ${hours} horas (${nextCount}ª vez).`;
      }
    }

    const [updated] = await db
      .update(pedidos)
      .set({
        status: 'NAO_DEVOLVIDO',
        devolucaoStatus: 'NAO_DEVOLVIDO',
        devolucaoIniciadaEm: pedido.devolucaoIniciadaEm ?? now,
        devolucaoResolvidaEm: now,
        devolucaoValorAjuste: deductStr,
        valorEntregador: '0.00',
        updatedAt: now,
      })
      .where(eq(pedidos.id, input.pedidoId))
      .returning();

    await logRegistro(
      'NAO_DEVOLUCAO_SUSPENSAO',
      `Pedido #${pedido.id} marcado como NÃO DEVOLVIDO${
        obs ? ` (${obs})` : ''
      }. ${suspensionMsg}`
    );
    return updated;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    console.error('Failed to resolve order return:', error);
    throw new Error('Erro ao processar devolução do pedido.', { cause: error });
  }
}

export async function deletePedido(id: number) {
  try {
    const [pedido] = await db.select().from(pedidos).where(eq(pedidos.id, id));
    if (!pedido) return null;

    const wasAccepted =
      pedido.status === 'ACEITO' ||
      pedido.status === 'PRONTO' ||
      pedido.status === 'AGUARDANDO_ENTREGADOR' ||
      pedido.status === 'EM_ENTREGA' ||
      pedido.status === 'ENTREGUE';

    if (wasAccepted && !pedido.pagoLoja) {
      const valorLoja = parseMoney(pedido.valorLoja);
      await db
        .update(lojas)
        .set({
          saldoReceber: sql`GREATEST(0, ${lojas.saldoReceber} - ${toMoneyString(valorLoja)}::numeric)`,
        })
        .where(eq(lojas.id, pedido.lojaId));
    }

    if (pedido.status === 'ENTREGUE' && pedido.entregadorId && !pedido.pagoEntregador) {
      const valorEnt = parseMoney(pedido.valorEntregador);
      await db
        .update(entregadores)
        .set({
          saldoReceber: sql`GREATEST(0, ${entregadores.saldoReceber} - ${toMoneyString(valorEnt)}::numeric)`,
        })
        .where(eq(entregadores.id, pedido.entregadorId));
    } else if (pedido.status === 'EM_ENTREGA' && pedido.entregadorId) {
      const [ent] = await db
        .select()
        .from(entregadores)
        .where(eq(entregadores.id, pedido.entregadorId));
      const stillHasOtherActiveDel = await hasOtherActiveDriverOrdersDb(
        pedido.entregadorId,
        pedido.id
      );
      await db
        .update(entregadores)
        .set({
          status: stillHasOtherActiveDel
            ? 'EM_ROTA'
            : ent?.gpsAtivo
            ? 'ONLINE'
            : 'OFFLINE',
        })
        .where(eq(entregadores.id, pedido.entregadorId));
    }

    const [deleted] = await db
      .delete(pedidos)
      .where(eq(pedidos.id, id))
      .returning();

    await logRegistro('PEDIDO', `Pedido #${id} excluído do sistema.`);
    return deleted;
  } catch (error) {
    console.error('Failed to delete pedido:', error);
    throw new Error('Erro ao excluir pedido.', { cause: error });
  }
}

export async function saveConfiguracoes(items: Array<{ chave: string; valor: string }>) {
  try {
    const safeItems = items.filter((item) => item.chave !== CAIXA_PIN_CONFIG_KEY);
    for (const item of safeItems) {
      await db
        .insert(configuracoes)
        .values({
          chave: item.chave,
          valor: item.valor,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: configuracoes.chave,
          set: {
            valor: item.valor,
            updatedAt: new Date(),
          },
        });
    }
    await logRegistro('CONFIG', 'Configurações da plataforma atualizadas.');
    const rows = await db.select().from(configuracoes).orderBy(configuracoes.id);
    return rows.filter((r) => r.chave !== CAIXA_PIN_CONFIG_KEY);
  } catch (error) {
    console.error('Failed to save configuracoes:', error);
    throw new Error('Erro ao salvar configurações.', { cause: error });
  }
}

export async function createChamadoSuporte(input: {
  origem: 'ENTREGADOR' | 'LOJA' | 'CLIENTE';
  remetenteNome: string;
  assunto: string;
  mensagem: string;
}) {
  try {
    const [created] = await db
      .insert(chamadosSuporte)
      .values({
        origem: input.origem,
        remetenteNome: input.remetenteNome,
        assunto: input.assunto,
        mensagem: input.mensagem,
        status: 'ABERTO',
        respostaAdm: '',
      })
      .returning();

    await db
      .insert(notificacoes)
      .values({
        portal: 'ADM',
        targetId: null,
        titulo: `Nova mensagem de ajuda (${input.origem})`,
        mensagem: `${input.remetenteNome}: ${input.assunto}`.slice(0, 400),
        lida: false,
      })
      .catch(() => {});

    await logRegistro(
      'SUPORTE',
      `Novo chamado de ${input.origem} (${input.remetenteNome}): ${input.assunto}`
    );
    return created;
  } catch (error) {
    console.error('Failed to create support ticket:', error);
    throw new Error('Erro ao enviar chamado de suporte.', { cause: error });
  }
}

export async function updateChamadoSuporte(input: {
  id: number;
  status: 'ABERTO' | 'EM_ATENDIMENTO' | 'RESOLVIDO';
  respostaAdm: string;
}) {
  try {
    const [updated] = await db
      .update(chamadosSuporte)
      .set({
        status: input.status,
        respostaAdm: input.respostaAdm,
      })
      .where(eq(chamadosSuporte.id, input.id))
      .returning();

    if (updated) {
      const targetPortal =
        updated.origem === 'CLIENTE' ||
        updated.origem === 'LOJA' ||
        updated.origem === 'ENTREGADOR'
          ? updated.origem
          : 'ALL';
      const replyPreview = input.respostaAdm.trim()
        ? input.respostaAdm.trim()
        : `Status atualizado para ${input.status}.`;
      await db
        .insert(notificacoes)
        .values({
          portal: targetPortal,
          targetId: null,
          titulo: `Resposta do Suporte BTMFood · ${updated.assunto}`.slice(
            0,
            140
          ),
          mensagem: `${updated.remetenteNome}: ${replyPreview}`.slice(0, 400),
          lida: false,
        })
        .catch(() => {});

      await logRegistro(
        'SUPORTE',
        `Chamado #${updated.id} atualizado para ${input.status}.`
      );
    }
    return updated;
  } catch (error) {
    console.error('Failed to update support ticket:', error);
    throw new Error('Erro ao atualizar chamado.', { cause: error });
  }
}

export type VerificationTipo =
  | 'USER'
  | 'CLIENTE'
  | 'ENTREGADOR'
  | 'LOJA'
  | 'ADM'
  | 'ENTREGADOR_DEVICE';

export async function issueEmailVerification(params: {
  email: string;
  tipo: VerificationTipo;
  targetId?: number | null;
  nome?: string;
  verificationLink?: string;
  baseUrl?: string;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError('Informe um e-mail válido para enviar a confirmação.');
  }

  // Invalidar códigos pendentes anteriores para o mesmo alvo
  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(
      and(
        eq(emailVerificacoes.email, emailNorm),
        eq(emailVerificacoes.tipo, params.tipo),
        eq(emailVerificacoes.consumed, false)
      )
    );

  const code = generateSixDigitCode();
  const codeHash = hashOtpCode(code);
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const [inserted] = await db
    .insert(emailVerificacoes)
    .values({
      email: emailNorm,
      tipo: params.tipo,
      targetId: params.targetId ?? null,
      codeHash,
      expiresAt,
      consumed: false,
    })
    .returning();

  let verificationLink = params.verificationLink;
  if (!verificationLink && params.tipo !== 'ENTREGADOR_DEVICE') {
    const rawBase = (
      params.baseUrl ||
      process.env.APP_URL ||
      'http://localhost:3000'
    )
      .trim()
      .replace(/\/+$/, '');
    const token = createEmailVerificationToken({
      vid: inserted.id,
      email: emailNorm,
      tipo: params.tipo,
    });
    verificationLink = `${rawBase}/api/auth/confirm-email?token=${encodeURIComponent(
      token
    )}`;
  }

  const dispatch = await sendVerificationCodeEmail({
    to: emailNorm,
    nome: params.nome,
    code,
    tipo: params.tipo,
    verificationLink,
  });

  await logRegistro(
    'EMAIL_CONFIRMACAO',
    `E-mail de confirmação emitido para ${emailNorm} (${params.tipo}${
      dispatch.sent ? ' · enviado por SMTP' : ' · link gerado'
    }).`
  );

  return {
    sent: dispatch.sent,
    smtpConfigured: dispatch.smtpConfigured,
    expiresAt: expiresAt.toISOString(),
  };
}

async function activateRecordsByEmailOrId(params: {
  email: string;
  tipo: VerificationTipo;
  targetId?: number | null;
  uid?: string | null;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();

  if (params.uid) {
    await db
      .update(users)
      .set({ emailVerificado: true })
      .where(eq(users.uid, params.uid));
    try {
      await adminAuth.updateUser(params.uid, { emailVerified: true });
    } catch (err) {
      console.error('Failed to sync emailVerified on Firebase Auth:', err);
    }
  }

  if (params.targetId && params.tipo === 'LOJA') {
    await db
      .update(lojas)
      .set({ emailVerificado: true })
      .where(eq(lojas.id, params.targetId));
    await db
      .update(lojas)
      .set({ ativa: true })
      .where(and(eq(lojas.id, params.targetId), eq(lojas.aprovadoAdm, true)));
  } else if (params.targetId && params.tipo === 'ENTREGADOR') {
    await db
      .update(entregadores)
      .set({ emailVerificado: true })
      .where(eq(entregadores.id, params.targetId));
  } else if (params.targetId && params.tipo === 'CLIENTE') {
    await db
      .update(clientes)
      .set({ emailVerificado: true })
      .where(eq(clientes.id, params.targetId));
  } else if (params.targetId && params.tipo === 'ADM') {
    await db
      .update(colaboradores)
      .set({ emailVerificado: true, ativo: true })
      .where(eq(colaboradores.id, params.targetId));
  }

  if (emailNorm && !params.targetId) {
    if (params.tipo === 'CLIENTE') {
      await db
        .update(clientes)
        .set({ emailVerificado: true })
        .where(eq(clientes.email, emailNorm));
    } else if (params.tipo === 'ENTREGADOR') {
      await db
        .update(entregadores)
        .set({ emailVerificado: true })
        .where(eq(entregadores.email, emailNorm));
    } else if (params.tipo === 'LOJA') {
      await db
        .update(lojas)
        .set({ emailVerificado: true })
        .where(eq(lojas.email, emailNorm));
      await db
        .update(lojas)
        .set({ ativa: true })
        .where(and(eq(lojas.email, emailNorm), eq(lojas.aprovadoAdm, true)));
    } else if (params.tipo === 'ADM') {
      await db
        .update(colaboradores)
        .set({ emailVerificado: true, ativo: true })
        .where(eq(colaboradores.email, emailNorm));
    }
  }
}

export async function verifyEmailCode(params: {
  email: string;
  tipo: VerificationTipo;
  targetId?: number | null;
  code: string;
  uid?: string | null;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  const cleanCode = String(params.code ?? '').trim();
  if (!isValidEmail(emailNorm) || !/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Informe um código válido de 6 dígitos.');
  }

  const now = new Date();
  const conditions = [
    eq(emailVerificacoes.email, emailNorm),
    eq(emailVerificacoes.tipo, params.tipo),
    eq(emailVerificacoes.consumed, false),
    gt(emailVerificacoes.expiresAt, now),
  ];
  if (params.targetId) {
    conditions.push(eq(emailVerificacoes.targetId, params.targetId));
  }

  const candidates = await db
    .select()
    .from(emailVerificacoes)
    .where(and(...conditions))
    .orderBy(desc(emailVerificacoes.id))
    .limit(5);

  const matched = candidates.find((row) => verifyOtpCode(cleanCode, row.codeHash));
  if (!matched) {
    throw new ValidationError('Código de confirmação inválido ou expirado.');
  }

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(eq(emailVerificacoes.id, matched.id));

  await activateRecordsByEmailOrId({
    email: emailNorm,
    tipo: params.tipo,
    targetId: matched.targetId ?? params.targetId ?? null,
    uid: params.uid,
  });

  await logRegistro(
    'EMAIL_CONFIRMADO',
    `E-mail confirmado com código de 6 dígitos: ${emailNorm} (${params.tipo}).`
  );

  return { verified: true };
}

export async function syncVerifiedEmailFromFirebase(params: {
  uid: string;
  email: string;
}) {
  await activateRecordsByEmailOrId({
    email: params.email,
    tipo: 'USER',
    uid: params.uid,
  });

  await logRegistro(
    'EMAIL_CONFIRMADO',
    `E-mail confirmado via link para ${params.email.trim().toLowerCase()}.`
  );
  return { verified: true };
}

export async function registerPortalAccount(params: {
  uid: string;
  email: string;
  portal: AppMode;
  data: {
    nome: string;
    telefone?: string;
    cpf?: string;
    cnh?: string;
    crlv?: string;
    pix?: string;
    veiculo?: string;
    fotoRosto?: string;
    deviceId?: string;
    documento?: string;
    categoria?: string;
    endereco?: string;
    cargo?: string;
    chavePix?: string;
  };
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError('E-mail obrigatório e válido.');
  }

  const nome = String(params.data.nome ?? '').trim();
  if (!nome) {
    throw new ValidationError('Informe seu nome completo.');
  }

  let targetId: number | null = null;

  if (params.portal === 'CLIENTE') {
    const [existingCli] = await db
      .select()
      .from(clientes)
      .where(eq(clientes.email, emailNorm))
      .limit(1);

    if (existingCli) {
      targetId = existingCli.id;
    } else {
      const created = await createCliente({
        nome,
        telefone: String(params.data.telefone ?? '').trim() || '(28) 99999-9999',
        cpf: String(params.data.cpf ?? '').trim(),
        email: emailNorm,
        enderecoPadrao:
          String(params.data.endereco ?? '').trim() || 'Na sua região',
      });
      targetId = created.id;
    }
  } else if (params.portal === 'ENTREGADOR') {
    if (!params.data.fotoRosto || !String(params.data.fotoRosto).trim()) {
      throw new ValidationError(
        'Tire uma selfie pela câmera frontal para confirmar que é você mesmo.'
      );
    }

    const [existingEnt] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.email, emailNorm))
      .limit(1);

    if (existingEnt) {
      targetId = existingEnt.id;
    } else {
      const created = await createEntregador({
        nome,
        telefone: String(params.data.telefone ?? '').trim(),
        email: emailNorm,
        cpf: String(params.data.cpf ?? '').trim(),
        cnh: String(params.data.cnh ?? '').trim() || 'A informar',
        crlv: String(params.data.crlv ?? '').trim() || 'A informar',
        pix:
          String(params.data.pix ?? '').trim() ||
          String(params.data.cpf ?? '').trim(),
        veiculo: String(params.data.veiculo ?? '').trim() || 'Moto',
        fotoRosto: String(params.data.fotoRosto ?? ''),
        deviceId: String(params.data.deviceId ?? '').trim(),
        selfRegister: true,
      });
      targetId = created.id;
    }
  } else if (params.portal === 'LOJA') {
    throw new ValidationError(
      'Lojas só podem ser cadastradas pelo Administrador no Painel ADM do BTMFood.'
    );
  } else if (params.portal === 'ADM') {
    const [existingColab] = await db
      .select()
      .from(colaboradores)
      .where(eq(colaboradores.email, emailNorm))
      .limit(1);

    if (existingColab) {
      targetId = existingColab.id;
    } else {
      const created = await createColaborador({
        nome,
        cargo: String(params.data.cargo ?? '').trim() || 'Administrador',
        email: emailNorm,
        telefone: String(params.data.telefone ?? '').trim(),
      });
      targetId = created.id;
    }
  }

  await db
    .update(users)
    .set({
      portal: params.portal,
      nome,
      emailVerificado: false,
    })
    .where(eq(users.uid, params.uid));

  const verification = await issueEmailVerification({
    email: emailNorm,
    tipo: 'USER',
    targetId,
    nome,
  });

  return {
    portal: params.portal,
    targetId,
    smtpConfigured: verification.smtpConfigured,
    sent: verification.sent,
    hasSmtp: isSmtpConfigured(),
  };
}

function formatLocationText(lat?: number | null, lng?: number | null): string {
  if (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng)
  ) {
    return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  }
  return 'GPS não permitido / Indisponível';
}

export async function checkEntregadorLockout(email: string) {
  const emailNorm = String(email ?? '').trim().toLowerCase();
  if (!emailNorm) {
    return {
      locked: false,
      lockedUntil: null as string | null,
      remainingMinutes: 0,
      tentativasFalhas: 0,
    };
  }

  const now = new Date();
  const [lockRow] = await db
    .select()
    .from(entregadorLockouts)
    .where(eq(entregadorLockouts.email, emailNorm))
    .limit(1);

  const [entRow] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.email, emailNorm))
    .limit(1);

  const lockCandidates = [lockRow?.bloqueadoAte, entRow?.bloqueadoAte].filter(
    (d): d is Date => Boolean(d)
  );
  const latestBlock = lockCandidates.sort((a, b) => b.getTime() - a.getTime())[0];

  if (latestBlock && latestBlock.getTime() > now.getTime()) {
    const remainingMs = latestBlock.getTime() - now.getTime();
    const remainingMinutes = Math.max(1, Math.ceil(remainingMs / 60000));
    return {
      locked: true,
      lockedUntil: latestBlock.toISOString(),
      remainingMinutes,
      tentativasFalhas: Math.max(
        lockRow?.tentativasFalhas ?? 0,
        entRow?.tentativasFalhasSenha ?? 0
      ),
    };
  }

  return {
    locked: false,
    lockedUntil: null as string | null,
    remainingMinutes: 0,
    tentativasFalhas: Math.max(
      lockRow?.tentativasFalhas ?? 0,
      entRow?.tentativasFalhasSenha ?? 0
    ),
  };
}

export async function recordEntregadorFailedPassword(params: {
  email: string;
  deviceId?: string;
  deviceInfo?: string;
  ipAddress?: string;
  lat?: number | null;
  lng?: number | null;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  if (!isValidEmail(emailNorm)) {
    return { locked: false, lockedUntil: null, remainingMinutes: 0, tentativasFalhas: 0 };
  }

  const now = new Date();
  const currentStatus = await checkEntregadorLockout(emailNorm);
  if (currentStatus.locked) {
    return currentStatus;
  }

  const [lockRow] = await db
    .select()
    .from(entregadorLockouts)
    .where(eq(entregadorLockouts.email, emailNorm))
    .limit(1);

  const [entRow] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.email, emailNorm))
    .limit(1);

  // Se o último bloqueio já expirou, reinicia contagem a partir de 0
  const expiredEarlier =
    lockRow?.bloqueadoAte && lockRow.bloqueadoAte.getTime() <= now.getTime();
  const prevAttempts = expiredEarlier ? 0 : lockRow?.tentativasFalhas ?? 0;
  const nextAttempts = prevAttempts + 1;
  const shouldLock = nextAttempts >= 3;
  const lockedUntilDate = shouldLock
    ? new Date(now.getTime() + 30 * 60 * 1000)
    : null;

  await db
    .insert(entregadorLockouts)
    .values({
      email: emailNorm,
      tentativasFalhas: nextAttempts,
      bloqueadoAte: lockedUntilDate,
      ultimoErroEm: now,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: entregadorLockouts.email,
      set: {
        tentativasFalhas: nextAttempts,
        bloqueadoAte: lockedUntilDate,
        ultimoErroEm: now,
        updatedAt: now,
      },
    });

  if (entRow) {
    await db
      .update(entregadores)
      .set({
        tentativasFalhasSenha: nextAttempts,
        bloqueadoAte: lockedUntilDate,
      })
      .where(eq(entregadores.id, entRow.id));
  }

  const locText = formatLocationText(params.lat, params.lng);
  const devInfo = String(params.deviceInfo || 'Dispositivo não identificado').slice(
    0,
    180
  );

  await db.insert(entregadorLogins).values({
    entregadorId: entRow?.id ?? null,
    email: emailNorm,
    nome: entRow?.nome ?? '',
    deviceId: String(params.deviceId || ''),
    deviceInfo: devInfo,
    ipAddress: String(params.ipAddress || ''),
    lat: params.lat ?? null,
    lng: params.lng ?? null,
    localizacaoTexto: locText,
    novoDispositivo: entRow
      ? entRow.dispositivosConfiaveis.length > 0 &&
        !entRow.dispositivosConfiaveis.includes(String(params.deviceId || ''))
      : false,
    rostoReconhecido: false,
    sucesso: false,
    motivo: shouldLock
      ? 'BLOQUEIO 30 MIN: 3 tentativas de senha incorretas'
      : `Senha incorreta (tentativa ${nextAttempts}/3)`,
  });

  if (shouldLock && lockedUntilDate) {
    await logRegistro(
      'SEGURANCA_ANTIHACK',
      `Conta de entregador (${emailNorm}) bloqueada por 30 minutos após 3 erros de senha. Dispositivo: ${devInfo}.`
    );

    await sendSecurityAlertEmail({
      to: emailNorm,
      nome: entRow?.nome,
      subject: 'BTMFood — Alerta de Segurança: Conta bloqueada por 30 minutos',
      headline: 'Sua conta de entregador foi bloqueada temporariamente por 30 minutos.',
      details:
        'Detectamos 3 tentativas seguidas de senha incorreta. Por proteção anti-hack, o acesso ficará bloqueado pelos próximos 30 minutos.',
      deviceInfo: devInfo,
      locationText: locText,
    });

    return {
      locked: true,
      lockedUntil: lockedUntilDate.toISOString(),
      remainingMinutes: 30,
      tentativasFalhas: nextAttempts,
    };
  }

  return {
    locked: false,
    lockedUntil: null,
    remainingMinutes: 0,
    tentativasFalhas: nextAttempts,
  };
}

export async function getEntregadorSecurityStatus(params: {
  email: string;
  deviceId: string;
  entregadorId?: number | null;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  const lockStatus = await checkEntregadorLockout(emailNorm);

  let entRow: typeof entregadores.$inferSelect | undefined;
  if (params.entregadorId) {
    const [foundById] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, params.entregadorId))
      .limit(1);
    entRow = foundById;
  } else if (emailNorm) {
    const [foundByEmail] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.email, emailNorm))
      .limit(1);
    entRow = foundByEmail;
  }

  if (!entRow) {
    return {
      ...lockStatus,
      hasEntregador: false,
      entregadorId: null,
      entregadorNome: null,
      entregadorEmail: emailNorm,
      hasOfficialFace: false,
      isNewDevice: false,
      deviceAlreadyConfirmed: false,
    };
  }

  // Também verifica bloqueio no próprio registro do entregador caso email difira
  let locked = lockStatus.locked;
  let lockedUntil = lockStatus.lockedUntil;
  let remainingMinutes = lockStatus.remainingMinutes;
  const now = Date.now();
  if (!locked && entRow.bloqueadoAte && entRow.bloqueadoAte.getTime() > now) {
    locked = true;
    lockedUntil = entRow.bloqueadoAte.toISOString();
    remainingMinutes = Math.max(
      1,
      Math.ceil((entRow.bloqueadoAte.getTime() - now) / 60000)
    );
  }

  const trusted = Array.isArray(entRow.dispositivosConfiaveis)
    ? entRow.dispositivosConfiaveis
    : [];
  const devId = String(params.deviceId ?? '').trim();
  const isNewDevice = trusted.length > 0 && (!devId || !trusted.includes(devId));

  // Verifica se o código do novo celular já foi validado nos últimos 20 minutos
  let deviceAlreadyConfirmed = false;
  if (isNewDevice && devId) {
    const markerTipo = `DEVICE_OK:${devId}`;
    const [okRow] = await db
      .select()
      .from(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, (entRow.email || emailNorm).toLowerCase()),
          eq(emailVerificacoes.tipo, markerTipo),
          gt(emailVerificacoes.expiresAt, new Date())
        )
      )
      .limit(1);
    deviceAlreadyConfirmed = Boolean(okRow);
  }

  return {
    locked,
    lockedUntil,
    remainingMinutes,
    tentativasFalhas: lockStatus.tentativasFalhas,
    hasEntregador: true,
    entregadorId: entRow.id,
    entregadorNome: entRow.nome,
    entregadorEmail: entRow.email || emailNorm,
    entregadorTelefone: entRow.telefone || '',
    hasOfficialFace: Boolean(entRow.fotoRosto && entRow.fotoRosto.trim()),
    isNewDevice,
    deviceAlreadyConfirmed,
  };
}

export async function issueNewDeviceVerificationCode(params: {
  email: string;
  entregadorId?: number | null;
}) {
  let targetEmail = String(params.email ?? '').trim().toLowerCase();
  let targetNome = '';
  if (params.entregadorId) {
    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, params.entregadorId))
      .limit(1);
    if (ent) {
      targetEmail = (ent.email || targetEmail).toLowerCase();
      targetNome = ent.nome;
    }
  }

  return await issueEmailVerification({
    email: targetEmail,
    tipo: 'ENTREGADOR_DEVICE',
    targetId: params.entregadorId ?? null,
    nome: targetNome || 'Entregador BTMFood',
  });
}

export async function verifyNewDeviceEmailCode(params: {
  email: string;
  entregadorId?: number | null;
  deviceId: string;
  code: string;
}) {
  let targetEmail = String(params.email ?? '').trim().toLowerCase();
  if (params.entregadorId) {
    const [ent] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, params.entregadorId))
      .limit(1);
    if (ent && ent.email) {
      targetEmail = ent.email.toLowerCase();
    }
  }

  const devId = String(params.deviceId ?? '').trim();
  if (!devId) {
    throw new ValidationError('Identificação do dispositivo ausente.');
  }

  const cleanCode = String(params.code ?? '').trim();
  if (!isValidEmail(targetEmail) || !/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Informe um código válido de 6 dígitos.');
  }

  const now = new Date();
  const candidates = await db
    .select()
    .from(emailVerificacoes)
    .where(
      and(
        eq(emailVerificacoes.email, targetEmail),
        eq(emailVerificacoes.tipo, 'ENTREGADOR_DEVICE'),
        eq(emailVerificacoes.consumed, false),
        gt(emailVerificacoes.expiresAt, now)
      )
    )
    .orderBy(desc(emailVerificacoes.id))
    .limit(5);

  const matched = candidates.find((row) => verifyOtpCode(cleanCode, row.codeHash));
  if (!matched) {
    throw new ValidationError('Código de confirmação inválido ou expirado.');
  }

  await db
    .update(emailVerificacoes)
    .set({ consumed: true })
    .where(eq(emailVerificacoes.id, matched.id));

  // Grava autorização temporária (20 minutos) vinculada ao deviceId
  await db.insert(emailVerificacoes).values({
    email: targetEmail,
    tipo: `DEVICE_OK:${devId}`,
    targetId: params.entregadorId ?? null,
    codeHash: 'verified-device',
    expiresAt: new Date(Date.now() + 20 * 60 * 1000),
    consumed: false,
  });

  await logRegistro(
    'SEGURANCA_ANTIHACK',
    `Novo celular confirmado por e-mail para ${targetEmail} — aguardando reconhecimento facial.`
  );

  return { deviceVerified: true };
}

export async function verifyEntregadorFaceAndLogin(params: {
  email: string;
  entregadorId?: number | null;
  deviceId: string;
  deviceInfo: string;
  ipAddress: string;
  lat?: number | null;
  lng?: number | null;
  liveFotoBase64: string;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  const devId = String(params.deviceId ?? '').trim() || 'unknown-device';
  const devInfo =
    String(params.deviceInfo || 'Celular / Navegador').trim().slice(0, 180);
  const locText = formatLocationText(params.lat, params.lng);

  let entRow: typeof entregadores.$inferSelect | undefined;
  if (params.entregadorId) {
    const [found] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, params.entregadorId))
      .limit(1);
    entRow = found;
  } else if (emailNorm) {
    const [found] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.email, emailNorm))
      .limit(1);
    entRow = found;
  }

  if (!entRow) {
    throw new ValidationError(
      'Nenhum cadastro de entregador vinculado. Conclua seu cadastro com foto do rosto primeiro.'
    );
  }

  const targetEmail = (entRow.email || emailNorm).toLowerCase();
  const lockState = await checkEntregadorLockout(targetEmail);
  if (lockState.locked) {
    throw new ValidationError(
      `Conta bloqueada por segurança. Tente novamente em ${lockState.remainingMinutes} minuto(s).`
    );
  }

  const trusted = Array.isArray(entRow.dispositivosConfiaveis)
    ? entRow.dispositivosConfiaveis
    : [];
  const isNewDevice = trusted.length > 0 && !trusted.includes(devId);

  if (isNewDevice) {
    const markerTipo = `DEVICE_OK:${devId}`;
    const [okRow] = await db
      .select()
      .from(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, targetEmail),
          eq(emailVerificacoes.tipo, markerTipo),
          gt(emailVerificacoes.expiresAt, new Date())
        )
      )
      .orderBy(desc(emailVerificacoes.id))
      .limit(1);

    if (!okRow) {
      throw new ValidationError(
        'Celular diferente detectado! Confirme primeiro o código de 6 dígitos enviado para o seu e-mail.'
      );
    }
  }

  const parsedLive = parseAndValidateFaceImage(params.liveFotoBase64);

  let faceMatched = false;
  let enrolledFirstFace = false;

  if (!entRow.fotoRosto || !entRow.fotoRosto.trim()) {
    // Entregador sem foto oficial ainda: exige rosto nítido real e grava como rosto oficial
    const singleCheck = await validateSingleFacePhoto(parsedLive.normalizedDataUrl);
    if (!singleCheck.faceDetected) {
      await db.insert(entregadorLogins).values({
        entregadorId: entRow.id,
        email: targetEmail,
        nome: entRow.nome,
        deviceId: devId,
        deviceInfo: devInfo,
        ipAddress: params.ipAddress,
        lat: params.lat ?? null,
        lng: params.lng ?? null,
        localizacaoTexto: locText,
        novoDispositivo: isNewDevice,
        rostoReconhecido: false,
        sucesso: false,
        motivo: 'Rosto não reconhecido (sem rosto nítido no cadastro inicial)',
      });
      throw new ValidationError('Rosto não reconhecido');
    }
    faceMatched = true;
    enrolledFirstFace = true;
  } else {
    const comparison = await compareFacePhotos(
      entRow.fotoRosto,
      parsedLive.normalizedDataUrl
    );
    if (!comparison.faceDetected || !comparison.samePerson || comparison.confidence < 0.7) {
      await db.insert(entregadorLogins).values({
        entregadorId: entRow.id,
        email: targetEmail,
        nome: entRow.nome,
        deviceId: devId,
        deviceInfo: devInfo,
        ipAddress: params.ipAddress,
        lat: params.lat ?? null,
        lng: params.lng ?? null,
        localizacaoTexto: locText,
        novoDispositivo: isNewDevice,
        rostoReconhecido: false,
        sucesso: false,
        motivo: `Rosto não reconhecido (${comparison.reason || 'divergência facial'})`,
      });
      await logRegistro(
        'SEGURANCA_ANTIHACK',
        `Tentativa bloqueada: Rosto não reconhecido para ${entRow.nome} (${devInfo} · ${locText}).`
      );
      throw new ValidationError('Rosto não reconhecido');
    }
    faceMatched = true;
  }

  if (!faceMatched) {
    throw new ValidationError('Rosto não reconhecido');
  }

  const nextTrusted = Array.from(new Set([...trusted, devId])).slice(-10);
  const now = new Date();

  const [updatedEntregador] = await db
    .update(entregadores)
    .set({
      ...(enrolledFirstFace ? { fotoRosto: parsedLive.normalizedDataUrl } : {}),
      dispositivosConfiaveis: nextTrusted,
      tentativasFalhasSenha: 0,
      bloqueadoAte: null,
      ultimoLoginEm: now,
      ultimaAtividadeEm: now,
      avisoInatividadeEm: null,
      ultimoDispositivo: devInfo,
      ultimoLoginLat: params.lat ?? null,
      ultimoLoginLng: params.lng ?? null,
    })
    .where(eq(entregadores.id, entRow.id))
    .returning();

  if (targetEmail) {
    await db
      .update(entregadorLockouts)
      .set({ tentativasFalhas: 0, bloqueadoAte: null, updatedAt: now })
      .where(eq(entregadorLockouts.email, targetEmail));
  }

  if (isNewDevice) {
    await db
      .delete(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, targetEmail),
          eq(emailVerificacoes.tipo, `DEVICE_OK:${devId}`)
        )
      );
    if (isValidEmail(targetEmail)) {
      await sendSecurityAlertEmail({
        to: targetEmail,
        nome: entRow.nome,
        subject: 'BTMFood — Novo celular conectado à sua conta',
        headline: 'Acesso confirmado em um novo celular com reconhecimento facial.',
        details:
          'Detectamos login em um aparelho diferente e liberamos após validação do código de e-mail e reconhecimento facial.',
        deviceInfo: devInfo,
        locationText: locText,
      });
    }
  }

  await db.insert(entregadorLogins).values({
    entregadorId: entRow.id,
    email: targetEmail,
    nome: entRow.nome,
    deviceId: devId,
    deviceInfo: devInfo,
    ipAddress: params.ipAddress,
    lat: params.lat ?? null,
    lng: params.lng ?? null,
    localizacaoTexto: locText,
    novoDispositivo: isNewDevice,
    rostoReconhecido: true,
    sucesso: true,
    motivo: enrolledFirstFace
      ? 'Rosto oficial salvo e login facial liberado'
      : isNewDevice
      ? 'Novo celular aprovado (código de e-mail + reconhecimento facial)'
      : 'Reconhecimento facial aprovado',
  });

  await logRegistro(
    'LOGIN_ENTREGADOR',
    `Login facial aprovado: ${entRow.nome} · ${devInfo} · Local: ${locText}.`
  );

  const { codigoSemCameraHash: _omit, ...safeEntregador } = updatedEntregador;

  return {
    verified: true,
    entregador: safeEntregador,
  };
}

export async function generateEntregadorCameraBypassCode(entregadorId: number) {
  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, entregadorId))
    .limit(1);
  if (!ent) return null;

  const code = generateSixDigitCode();
  const codeHash = hashOtpCode(code);
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await db
    .update(entregadores)
    .set({
      codigoSemCameraHash: codeHash,
      codigoSemCameraExpiraEm: expiresAt,
    })
    .where(eq(entregadores.id, entregadorId));

  await logRegistro(
    'SEGURANCA_ANTIHACK',
    `Código de acesso sem câmera gerado pelo ADM para ${ent.nome} (válido por 24h).`
  );

  return {
    entregadorId: ent.id,
    entregadorNome: ent.nome,
    code,
    expiresAt: expiresAt.toISOString(),
  };
}

export async function verifyEntregadorCameraCodeAndLogin(params: {
  email: string;
  entregadorId?: number | null;
  deviceId: string;
  deviceInfo: string;
  ipAddress: string;
  lat?: number | null;
  lng?: number | null;
  code: string;
}) {
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  const devId = String(params.deviceId ?? '').trim() || 'unknown-device';
  const devInfo =
    String(params.deviceInfo || 'Celular / Navegador').trim().slice(0, 180);
  const locText = formatLocationText(params.lat, params.lng);
  const cleanCode = String(params.code ?? '').trim();

  if (!/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Informe o código de 6 dígitos fornecido pelo ADM.');
  }

  let entRow: typeof entregadores.$inferSelect | undefined;
  if (params.entregadorId) {
    const [found] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.id, params.entregadorId))
      .limit(1);
    entRow = found;
  } else if (emailNorm) {
    const [found] = await db
      .select()
      .from(entregadores)
      .where(eq(entregadores.email, emailNorm))
      .limit(1);
    entRow = found;
  }

  if (!entRow) {
    throw new ValidationError('Cadastro de entregador não encontrado.');
  }

  const targetEmail = (entRow.email || emailNorm).toLowerCase();
  const lockState = await checkEntregadorLockout(targetEmail);
  if (lockState.locked) {
    throw new ValidationError(
      `Conta bloqueada por segurança. Tente novamente em ${lockState.remainingMinutes} minuto(s).`
    );
  }

  const trusted = Array.isArray(entRow.dispositivosConfiaveis)
    ? entRow.dispositivosConfiaveis
    : [];
  const isNewDevice = trusted.length > 0 && !trusted.includes(devId);

  if (isNewDevice) {
    const markerTipo = `DEVICE_OK:${devId}`;
    const [okRow] = await db
      .select()
      .from(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, targetEmail),
          eq(emailVerificacoes.tipo, markerTipo),
          gt(emailVerificacoes.expiresAt, new Date())
        )
      )
      .orderBy(desc(emailVerificacoes.id))
      .limit(1);

    if (!okRow) {
      throw new ValidationError(
        'Celular diferente detectado! Confirme primeiro o código de 6 dígitos enviado para o seu e-mail.'
      );
    }
  }

  const now = new Date();
  const hasValidHash =
    Boolean(entRow.codigoSemCameraHash) &&
    Boolean(entRow.codigoSemCameraExpiraEm) &&
    entRow.codigoSemCameraExpiraEm!.getTime() > now.getTime();

  if (!hasValidHash || !verifyOtpCode(cleanCode, entRow.codigoSemCameraHash)) {
    await db.insert(entregadorLogins).values({
      entregadorId: entRow.id,
      email: targetEmail,
      nome: entRow.nome,
      deviceId: devId,
      deviceInfo: devInfo,
      ipAddress: params.ipAddress,
      lat: params.lat ?? null,
      lng: params.lng ?? null,
      localizacaoTexto: locText,
      novoDispositivo: isNewDevice,
      rostoReconhecido: false,
      sucesso: false,
      motivo: 'Código sem câmera inválido ou expirado',
    });
    throw new ValidationError(
      'Código inválido ou expirado. Solicite um novo código ao ADM.'
    );
  }

  const nextTrusted = Array.from(new Set([...trusted, devId])).slice(-10);

  const [updatedEntregador] = await db
    .update(entregadores)
    .set({
      codigoSemCameraHash: '',
      codigoSemCameraExpiraEm: null,
      dispositivosConfiaveis: nextTrusted,
      tentativasFalhasSenha: 0,
      bloqueadoAte: null,
      ultimoLoginEm: now,
      ultimaAtividadeEm: now,
      avisoInatividadeEm: null,
      ultimoDispositivo: devInfo,
      ultimoLoginLat: params.lat ?? null,
      ultimoLoginLng: params.lng ?? null,
    })
    .where(eq(entregadores.id, entRow.id))
    .returning();

  if (targetEmail) {
    await db
      .update(entregadorLockouts)
      .set({ tentativasFalhas: 0, bloqueadoAte: null, updatedAt: now })
      .where(eq(entregadorLockouts.email, targetEmail));
  }

  if (isNewDevice) {
    await db
      .delete(emailVerificacoes)
      .where(
        and(
          eq(emailVerificacoes.email, targetEmail),
          eq(emailVerificacoes.tipo, `DEVICE_OK:${devId}`)
        )
      );
  }

  await db.insert(entregadorLogins).values({
    entregadorId: entRow.id,
    email: targetEmail,
    nome: entRow.nome,
    deviceId: devId,
    deviceInfo: devInfo,
    ipAddress: params.ipAddress,
    lat: params.lat ?? null,
    lng: params.lng ?? null,
    localizacaoTexto: locText,
    novoDispositivo: isNewDevice,
    rostoReconhecido: false,
    sucesso: true,
    motivo: 'Acesso sem câmera liberado com código fornecido pelo ADM',
  });

  await logRegistro(
    'LOGIN_ENTREGADOR',
    `Acesso sem câmera liberado (código ADM): ${entRow.nome} · ${devInfo} · Local: ${locText}.`
  );

  const { codigoSemCameraHash: _omit, ...safeEntregador } = updatedEntregador;

  return {
    verified: true,
    entregador: safeEntregador,
  };
}

export async function unlockEntregadorSecurity(id: number) {
  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, id))
    .limit(1);
  if (!ent) return null;

  const [updated] = await db
    .update(entregadores)
    .set({
      tentativasFalhasSenha: 0,
      bloqueadoAte: null,
      inativoAte: null,
      motivoSuspensao: '',
      recusasSeguidas: 0,
    })
    .where(eq(entregadores.id, id))
    .returning();

  if (ent.email) {
    await db
      .update(entregadorLockouts)
      .set({ tentativasFalhas: 0, bloqueadoAte: null, updatedAt: new Date() })
      .where(eq(entregadorLockouts.email, ent.email.toLowerCase()));
  }

  await logRegistro(
    'SEGURANCA_ANTIHACK',
    `Conta de ${ent.nome} desbloqueada manualmente pelo ADM.`
  );
  return updated;
}

export async function requestEntregadorSensitiveChange(params: {
  entregadorId: number;
  campo: 'CPF' | 'FOTO_ROSTO';
  novoValor: string;
}) {
  const [ent] = await db
    .select()
    .from(entregadores)
    .where(eq(entregadores.id, params.entregadorId))
    .limit(1);
  if (!ent) {
    throw new ValidationError('Entregador não encontrado.');
  }
  const emailNorm = String(ent.email ?? '').trim().toLowerCase();
  if (!isValidEmail(emailNorm)) {
    throw new ValidationError(
      'Este entregador precisa ter um e-mail válido cadastrado para confirmar alterações de segurança.'
    );
  }

  let valorFinal = '';
  if (params.campo === 'CPF') {
    const cpfDigits = stripDocumentDigits(params.novoValor);
    if (!isValidCpf(cpfDigits)) {
      throw new ValidationError('Informe um CPF válido no formato 000.000.000-00.');
    }
    const allEnt = await db
      .select({ id: entregadores.id, cpf: entregadores.cpf })
      .from(entregadores);
    if (
      allEnt.some(
        (other) =>
          other.id !== ent.id && stripDocumentDigits(other.cpf) === cpfDigits
      )
    ) {
      throw new ValidationError('Este CPF já está cadastrado');
    }
    valorFinal = maskCpf(cpfDigits);
  } else if (params.campo === 'FOTO_ROSTO') {
    const parsed = parseAndValidateFaceImage(params.novoValor);
    const faceCheck = await validateSingleFacePhoto(parsed.normalizedDataUrl);
    if (!faceCheck.faceDetected) {
      throw new ValidationError(
        'Não identificamos um rosto nítido na nova foto. Capture novamente pela câmera frontal.'
      );
    }
    valorFinal = parsed.normalizedDataUrl;
  } else {
    throw new ValidationError('Campo de alteração inválido.');
  }

  await db
    .update(entregadorAlteracoesPendentes)
    .set({ consumed: true })
    .where(
      and(
        eq(entregadorAlteracoesPendentes.entregadorId, ent.id),
        eq(entregadorAlteracoesPendentes.campo, params.campo),
        eq(entregadorAlteracoesPendentes.consumed, false)
      )
    );

  const code = generateSixDigitCode();
  const codeHash = hashOtpCode(code);
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  await db.insert(entregadorAlteracoesPendentes).values({
    entregadorId: ent.id,
    email: emailNorm,
    campo: params.campo,
    novoValor: valorFinal,
    codeHash,
    expiresAt,
    consumed: false,
  });

  const dispatch = await sendVerificationCodeEmail({
    to: emailNorm,
    nome: ent.nome,
    code,
    tipo: 'ENTREGADOR',
  });

  await logRegistro(
    'SEGURANCA_ANTIHACK',
    `Solicitação de alteração de ${
      params.campo === 'CPF' ? 'CPF' : 'foto do rosto'
    } para ${ent.nome} — aguardando código de confirmação enviado para ${emailNorm}.`
  );

  return {
    pending: true,
    email: emailNorm,
    campo: params.campo,
    sent: dispatch.sent,
    smtpConfigured: dispatch.smtpConfigured,
  };
}

export async function confirmEntregadorSensitiveChange(params: {
  entregadorId: number;
  campo: 'CPF' | 'FOTO_ROSTO';
  code: string;
}) {
  const cleanCode = String(params.code ?? '').trim();
  if (!/^\d{6}$/.test(cleanCode)) {
    throw new ValidationError('Informe o código de 6 dígitos enviado para o seu e-mail.');
  }

  const candidates = await db
    .select()
    .from(entregadorAlteracoesPendentes)
    .where(
      and(
        eq(entregadorAlteracoesPendentes.entregadorId, params.entregadorId),
        eq(entregadorAlteracoesPendentes.campo, params.campo),
        eq(entregadorAlteracoesPendentes.consumed, false),
        gt(entregadorAlteracoesPendentes.expiresAt, new Date())
      )
    )
    .orderBy(desc(entregadorAlteracoesPendentes.id))
    .limit(5);

  const matched = candidates.find((row) => verifyOtpCode(cleanCode, row.codeHash));
  if (!matched) {
    throw new ValidationError('Código de confirmação inválido ou expirado.');
  }

  await db
    .update(entregadorAlteracoesPendentes)
    .set({ consumed: true })
    .where(eq(entregadorAlteracoesPendentes.id, matched.id));

  const [updated] = await db
    .update(entregadores)
    .set(
      params.campo === 'CPF'
        ? { cpf: matched.novoValor }
        : { fotoRosto: matched.novoValor }
    )
    .where(eq(entregadores.id, params.entregadorId))
    .returning();

  await logRegistro(
    'SEGURANCA_ANTIHACK',
    `${
      params.campo === 'CPF' ? 'CPF' : 'Foto oficial do rosto'
    } alterado(a) com sucesso após confirmação por email (entregador #${params.entregadorId}).`
  );

  return updated;
}

/**
 * Sincroniza todas as lojas cadastradas que ainda possuem coordenadas antigas de exemplo (Alegre-ES)
 * ou (0, 0), geocodificando o endereço/cidade real de cada loja e persistindo no banco.
 */
export async function syncRegisteredStoresRealLocations(): Promise<{
  syncedCount: number;
  unresolvedIds: number[];
  updatedLojaIds: number[];
}> {
  const allLojas = await db.select().from(lojas);
  const updatedLojaIds: number[] = [];
  const unresolvedIds: number[] = [];

  for (const loja of allLojas) {
    const needsSync = isLegacyStorePlaceholderCoords({
      lat: loja.lat,
      lng: loja.lng,
      cidade: loja.cidade,
      endereco: loja.endereco,
    });
    if (!needsSync) continue;

    const geocoded = await geocodeBrazilianAddressServer({
      endereco: loja.endereco,
      cidade: loja.cidade,
      estado: loja.estado,
    });

    if (geocoded) {
      await db
        .update(lojas)
        .set({ lat: geocoded.lat, lng: geocoded.lng })
        .where(eq(lojas.id, loja.id));
      updatedLojaIds.push(loja.id);
    } else {
      // Limpa o antigo placeholder de Alegre para 0, 0 quando não há endereço real válido
      if (loja.lat !== 0 || loja.lng !== 0) {
        await db
          .update(lojas)
          .set({ lat: 0, lng: 0 })
          .where(eq(lojas.id, loja.id));
      }
      unresolvedIds.push(loja.id);
    }
  }

  return {
    syncedCount: updatedLojaIds.length,
    unresolvedIds,
    updatedLojaIds,
  };
}


