import {
  EmailAuthProvider,
  applyActionCode,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  updatePassword,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type Query,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isFirebaseSdkError,
  OperationType,
} from './firebase.ts';
import { compactOrderMpPaymentsForStorage } from './client-error-utils.ts';
import {
  formatFirebaseAuthError,
  sendFirebaseEmailVerificationLink,
} from './firebase-auth-errors.ts';
import {
  hashPasswordForHistory,
  isPasswordReusedInHistory,
  PASSWORD_REUSED_ERROR,
  savePasswordHashToFirestore,
  setUserPasswordResetRequiredFirestore,
} from './firestore-password-history.ts';
import { syncDriverGpsToFirestore } from './firestore-gps.ts';
import {
  isLojaOnlineAndOpen,
  persistExpiredLojasToFirestore,
} from './loja-presence.ts';
import { isRegisteredAdmInFirestore } from './firestore-adm.ts';
import {
  ensureUserPortalLink,
  isSensitiveConfigKeyForNonAdm,
} from './firestore-bootstrap.ts';
import {
  recordRegisteredAccountEmail,
} from './firestore-account-lookup.ts';
import { validateStoreLogoImage } from './logo-moderation.ts';
import {
  isDriverHeartbeatFresh,
  isValidNonZeroCoords,
} from './geo-validation.ts';
import {
  isRetryableAuthOrNetworkError,
  normalizeLojaId,
  pickPreferredLojaId,
} from './loja-link-guard.ts';
import {
  isLojaColaboradorAuthEmail,
  normalizeLojaColaboradorPermissoes,
  type LojaColaboradorPermissaoKey,
  type LojaColaboradorPermissoes,
} from './loja-colaboradores.ts';
import {
  DELIVERY_PIN_ERROR_MSG,
  generateDeliveryPin4,
  hashDeliveryPin,
  sanitizePedidoForDriver,
  verifyDeliveryPinHash,
} from './delivery-pin.ts';
import {
  fetchExactDeliveryRoute,
  fetchSingleRouteDistanceKm,
  isValidRouteCoord,
} from './route-distance.ts';
import { getMaintenanceConfigFirestore } from './firestore-maintenance.ts';
import { resolveMaintenanceForLocation } from './maintenance-regions.ts';
import {
  ALEGRE_ES_CENTER,
  ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
  BTMFOOD_TERMO_CLIENTE,
  BTMFOOD_TERMO_ENTREGADOR,
  BTMFOOD_TERMO_LOJA,
  CAIXA_MOVIMENTACOES_CONFIG_KEY,
  CAIXA_PIN_CONFIG_KEY,
  CAIXA_RESET_AT_CONFIG_KEY,
  DRIVER_VEHICLE_REQUESTS_CONFIG_KEY,
  GIFT_CARDS_CONFIG_KEY,
  ORDER_MP_PAYMENTS_CONFIG_KEY,
  TERMS_CONFIG_KEY_CLIENTE,
  TERMS_CONFIG_KEY_ENTREGADOR,
  TERMS_CONFIG_KEY_LOJA,
  WALLET_TOPUPS_CONFIG_KEY,
  type AtendimentoSaldoMov,
  type CaixaFormaPagamento,
  type CaixaMovimentacao,
  type CaixaPedidoClienteRef,
  BLOCKED_DELIVERED_CANCEL_LOG,
  LOJA_LOCKED_BY_DRIVER_ERROR,
  applySignedDeltaToReceberDevedor,
  clampLojaInactivityMinutes,
  computeCaixaFinancialSnapshot,
  computeCardInstallmentDetails,
  didPedidoReceiveOnlinePayment,
  evaluatePedidoTravado,
  formatCaixaFormaFromPedido,
  canClienteCancelPedido,
  getPedidoCaixaInflowCents,
  getPedidoCashDueCents,
  getPedidoEffectiveTotalCents,
  getPedidoRefundEligibility,
  getPedidoSettledPartyDeltas,
  isCaixaSaldoCompromissoTipo,
  isPedidoCashInDriverHand,
  isPedidoConfirmedPaid,
  isPedidoDriverCashPending,
  isPedidoLockedByAppDriver,
  parseAtendimentoSaldoMovs,
  parseCaixaAjusteFinanceiro,
  parseCaixaMovimentacoes,
  parseCaixaResetAtMs,
  areSameCity,
  calculateOrderPricing,
  evaluateOrderWeightRules,
  fromCents,
  generateRandomBtmPixKey,
  getAvailableDriversForStore,
  isEmailLikePixKey,
  getDriverVehicleDisplayLabel,
  getEffectiveLojaCoverageKm,
  sanitizeLojaHorariosSemana,
  getPlatformPixConfig,
  getProximityDispatchQueue,
  getDriverActiveBatchOrders,
  canDriverAcceptBatchOrder,
  calculateBatchAdditionalOrderPayout,
  isSecondaryBatchPedido,
  orderBatchDeliveriesByProximity,
  isDeliveryCategory,
  isMercadoPagoProdToken,
  isMercadoPagoTestToken,
  normalizeDriverVehicleType,
  normalizeOptionalCoverageKm,
  normalizeVehicleCoverageKm,
  parseDeliveryPricingRules,
  parseDriverVehicleChangeRequests,
  parseGfoodPlatformRules,
  DRIVER_GPS_ACTION_RADIUS_METERS,
  DRIVER_GPS_CUSTOMER_BLOCKED_MSG,
  DRIVER_GPS_STORE_BLOCKED_MSG,
  STORE_WAIT_FEE_MAX_CENTS,
  calculateStoreWaitFee,
  haversineKm,
  parseGiftCardsBtm,
  toCents,
  validateStrongPassword,
  type ChamadoSuporte,
  type Cliente,
  type ClientPricingQuote,
  type Colaborador,
  type Configuracao,
  type Cupom,
  type DriverVehicleChangeRequest,
  type Entregador,
  type FeedbackItem,
  type GiftCardBtm,
  type Loja,
  type MercadoPagoConfigSummary,
  type MercadoPagoMode,
  type MercadoPagoPublicConfig,
  type MercadoPagoTestPixResult,
  type Notificacao,
  type OrderItem,
  type OrderMercadoPagoPayment,
  type Pedido,
  type PedidoMensagem,
  type Registro,
  type SignatureReviewPortal,
  type SignatureReviewRecord,
  type SignatureReviewStatus,
  type Socio,
} from '../types/btm.ts';

const SENTINEL_DOC_ID = '_init';
const DEFAULT_READ_LIMIT = 500;

function nowIso(): string {
  return new Date().toISOString();
}

function toFixedMoney(value: number | string | null | undefined): string {
  return fromCents(Math.max(0, toCents(value))).toFixed(2);
}

function sanitizeConfigDocId(chave: string): string {
  const clean = String(chave ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_');
  return clean || `cfg_${Date.now()}`;
}

function stableNumericIdFromString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (Math.abs(hash) % 900_000_000) + 1;
}

let monotonicNumericIdSeq = 0;

function generateNumericId(): number {
  const base = Math.floor(Date.now() % 1_000_000_000);
  let randPart = Math.floor(Math.random() * 900);
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    const arr = new Uint32Array(1);
    globalThis.crypto.getRandomValues(arr);
    randPart = arr[0] % 900;
  }
  monotonicNumericIdSeq = (monotonicNumericIdSeq + 1) % 1000;
  // 900.000 combinações/ms (prefixo criptográfico 100..999 + sequência monotônica 000..999), seguro em JS/Firestore (< MAX_SAFE_INTEGER)
  const suffix = (randPart + 100) * 1000 + monotonicNumericIdSeq;
  return base * 1_000_000 + suffix;
}

function parseJsonBody(raw: BodyInit | null | undefined): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object'
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }
  return {};
}

function stripUndefined<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      out[k] = v;
    }
  }
  return out as T;
}

function isSentinelData(id: string, data: DocumentData | undefined): boolean {
  return id === SENTINEL_DOC_ID || Boolean(data && data._initialized === true);
}

function onlyDocDigits(raw: unknown): string {
  return String(raw ?? '').replace(/\D/g, '');
}

export type ScopedAccountPortal = 'CLIENTE' | 'ENTREGADOR' | 'LOJA';

const PORTAL_SCOPED_AUTH_DOMAIN = '@portal.btmfood.app';

/**
 * Gera um identificador técnico determinístico por portal para o Firebase Auth
 * quando o mesmo e-mail real já existe em outro app (ex: Cliente + Entregador + Loja).
 * O e-mail exibido e salvo no perfil (`email`) continua sendo sempre o e-mail real do usuário.
 */
export function buildPortalScopedAuthEmail(
  email: string,
  portal: ScopedAccountPortal
): string {
  const clean = String(email ?? '').trim().toLowerCase();
  const atIdx = clean.lastIndexOf('@');
  if (atIdx <= 0) return clean;
  const local = clean.slice(0, atIdx).replace(/[^a-z0-9._+-]/g, '_');
  const domain = clean.slice(atIdx + 1).replace(/[^a-z0-9.-]/g, '_');
  const tag =
    portal === 'ENTREGADOR'
      ? 'entregador'
      : portal === 'LOJA'
      ? 'loja'
      : 'cliente';
  return `${local}__${domain}.${tag}${PORTAL_SCOPED_AUTH_DOMAIN}`;
}

export function isPortalScopedAuthEmail(email: string | null | undefined): boolean {
  return String(email ?? '')
    .trim()
    .toLowerCase()
    .endsWith(PORTAL_SCOPED_AUTH_DOMAIN);
}

export class PortalDuplicateAccountError extends Error {
  code: 'CPF_ALREADY_EXISTS' | 'EMAIL_ALREADY_EXISTS_IN_APP';

  constructor(
    code: 'CPF_ALREADY_EXISTS' | 'EMAIL_ALREADY_EXISTS_IN_APP',
    message: string
  ) {
    super(message);
    this.name = 'PortalDuplicateAccountError';
    this.code = code;
  }
}

export function getPortalLabel(portal: ScopedAccountPortal): string {
  if (portal === 'CLIENTE') return 'App Cliente';
  if (portal === 'ENTREGADOR') return 'App Entregador';
  return 'App Loja';
}

function getPortalCollectionName(portal: ScopedAccountPortal): string {
  if (portal === 'CLIENTE') return 'clientes';
  if (portal === 'ENTREGADOR') return 'entregadores';
  return 'lojas';
}

/**
 * Verifica duplicidade de e-mail ou CPF/CNPJ APENAS dentro do mesmo app.
 * Permite que o mesmo usuário (mesmo e-mail e mesmo CPF) tenha conta em apps diferentes
 * (ex: Cliente + Entregador + Loja), bloqueando apenas 2 contas no mesmo app.
 */
export async function checkDuplicateInPortalCollection(params: {
  portal: ScopedAccountPortal;
  email?: string;
  cpfOrDoc?: string;
}): Promise<{
  duplicate: boolean;
  code?: 'CPF_ALREADY_EXISTS' | 'EMAIL_ALREADY_EXISTS_IN_APP';
  message?: string;
}> {
  const colName = getPortalCollectionName(params.portal);
  const appLabel = getPortalLabel(params.portal);
  const emailNorm = String(params.email ?? '').trim().toLowerCase();
  const docDigits = onlyDocDigits(params.cpfOrDoc);

  if (!emailNorm && docDigits.length < 11) {
    return { duplicate: false };
  }

  try {
    const snap = await getDocs(query(collection(db, colName), limit(DEFAULT_READ_LIMIT)));
    for (const d of snap.docs) {
      if (isSentinelData(d.id, d.data())) continue;
      const raw = d.data();

      if (emailNorm) {
        const existingEmail = String(raw?.email ?? '').trim().toLowerCase();
        if (existingEmail && existingEmail === emailNorm) {
          return {
            duplicate: true,
            code: 'EMAIL_ALREADY_EXISTS_IN_APP',
            message: `Este e-mail já possui uma conta cadastrada no ${appLabel}. Faça login ou clique em Esqueci a senha.`,
          };
        }
      }

      if (docDigits.length >= 11) {
        const existingDoc = onlyDocDigits(
          params.portal === 'LOJA' ? raw?.documento : raw?.cpf
        );
        if (existingDoc && existingDoc === docDigits) {
          const docLabel = params.portal === 'LOJA' ? 'CPF/CNPJ' : 'CPF';
          return {
            duplicate: true,
            code: 'CPF_ALREADY_EXISTS',
            message: `Este ${docLabel} já está cadastrado no ${appLabel}. Não é permitido ter 2 contas no mesmo app.`,
          };
        }
      }
    }
  } catch {
    // Se não houver permissão de leitura antes da autenticação, a checagem será refeita logo após autenticar
  }

  return { duplicate: false };
}

function normalizeOwnerPhoneDigits(value: unknown): string {
  const digits = String(value ?? '').replace(/\D+/g, '');
  if (digits.length > 11 && digits.startsWith('55')) {
    return digits.slice(2);
  }
  return digits;
}

function maskEmailForHint(email: string): string {
  const clean = email.trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at <= 1) return clean;
  const local = clean.slice(0, at);
  const domain = clean.slice(at + 1);
  return `${local.slice(0, 2)}***@${domain}`;
}

async function tryAutoRelinkLojaDoc(
  docId: string,
  lojaId: number,
  raw: Record<string, unknown>,
  curUid: string,
  emailNorm: string,
  options?: { allowUserPortalLinkWithoutDocWrite?: boolean }
): Promise<boolean> {
  if (!curUid && !emailNorm) return false;
  const realEmail =
    emailNorm && !isPortalScopedAuthEmail(emailNorm) ? emailNorm : '';
  const patch: Record<string, unknown> = {};
  if (curUid) {
    if (!String(raw.uid || '').trim()) patch.uid = curUid;
    if (!String(raw.authUid || '').trim()) patch.authUid = curUid;
    if (!String(raw.id_dono || '').trim()) patch.id_dono = curUid;
  }
  if (realEmail && !String(raw.authEmail || '').trim()) {
    patch.authEmail = realEmail;
  }
  let docUpdated = Object.keys(patch).length === 0;
  if (!docUpdated) {
    try {
      await updateDoc(doc(db, 'lojas', docId), {
        ...patch,
        updatedAt: serverTimestamp(),
      });
      docUpdated = true;
    } catch {
      // Se a regra bloquear (ex: e-mail ainda não verificado ou vínculo apenas por telefone),
      // nunca apaga nem sobrescreve nada.
      docUpdated = false;
    }
  }
  if (docUpdated || options?.allowUserPortalLinkWithoutDocWrite) {
    void ensureUserPortalLink('LOJA', lojaId);
  }
  return docUpdated;
}

export interface ResolvedLojaCandidate {
  docId: string;
  id: number;
  nome: string;
  email: string;
  authEmail?: string;
  emailVerificado?: boolean;
  raw: Record<string, unknown>;
}

export interface FindOwnedLojasResult {
  stores: ResolvedLojaCandidate[];
  linkedLojaId: number | null;
  hadError: boolean;
  firstError: unknown;
  confirmedEmpty: boolean;
}

function lojaDocMatchesOwner(
  raw: Record<string, unknown>,
  curUid: string,
  candidateEmails: Set<string>,
  curAuthEmail: string
): boolean {
  const docEmail = String(raw?.email ?? '').trim().toLowerCase();
  const docAuthEmail = String(raw?.authEmail ?? '').trim().toLowerCase();
  const docUid = String(raw?.uid ?? '').trim();
  const docAuthUid = String(raw?.authUid ?? '').trim();
  const docDono = String(raw?.id_dono ?? '').trim();
  const scopedForDoc = docEmail
    ? buildPortalScopedAuthEmail(docEmail, 'LOJA').toLowerCase()
    : '';
  if (
    curUid &&
    (docUid === curUid || docAuthUid === curUid || docDono === curUid)
  ) {
    return true;
  }
  if (
    (docEmail && candidateEmails.has(docEmail)) ||
    (docAuthEmail && candidateEmails.has(docAuthEmail)) ||
    (docDono && candidateEmails.has(docDono.toLowerCase())) ||
    (scopedForDoc &&
      (candidateEmails.has(scopedForDoc) ||
        (curAuthEmail && scopedForDoc === curAuthEmail)))
  ) {
    return true;
  }
  return false;
}

async function runWithTokenRefreshRetry<T>(
  fn: () => Promise<T>,
  allowRefresh = true
): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (allowRefresh && auth.currentUser && isRetryableAuthOrNetworkError(err)) {
      try {
        await auth.currentUser.getIdToken(true);
      } catch {
        // segue para tentar novamente mesmo assim ou propagar erro original
      }
      return fn();
    }
    throw err;
  }
}

export async function findOwnedLojasFromFirestore(
  email: string,
  options?: { phone?: string | null; preferredId?: number | null }
): Promise<FindOwnedLojasResult> {
  const emailNorm = String(email ?? '').trim().toLowerCase();
  const curUid = auth.currentUser?.uid?.trim() || '';
  const curAuthEmail = String(auth.currentUser?.email ?? '').trim().toLowerCase();
  let phoneDigits = normalizeOwnerPhoneDigits(options?.phone);
  const preferredId = normalizeLojaId(options?.preferredId);

  const candidateEmails = new Set<string>();
  if (emailNorm) candidateEmails.add(emailNorm);
  if (curAuthEmail) candidateEmails.add(curAuthEmail);
  const nonScopedEmails = Array.from(candidateEmails).filter(
    (e) => e.includes('@') && !isPortalScopedAuthEmail(e)
  );

  const extractCandidate = (
    dId: string,
    raw: Record<string, unknown>
  ): ResolvedLojaCandidate | null => {
    const idNum =
      normalizeLojaId(raw?.id) ?? normalizeLojaId(dId);
    if (!idNum) return null;
    const docEmail = String(raw?.email ?? '').trim().toLowerCase();
    const docAuthEmail = String(raw?.authEmail ?? '').trim().toLowerCase();
    return {
      docId: dId,
      id: idNum,
      nome: String(raw?.nome ?? '').trim(),
      email: docEmail || emailNorm || curAuthEmail,
      authEmail: docAuthEmail || undefined,
      emailVerificado: raw?.emailVerificado !== false,
      raw,
    };
  };

  let hadError = false;
  let firstError: unknown = null;
  let linkedLojaId: number | null = null;
  const recordErr = (err: unknown) => {
    hadError = true;
    if (firstError === null) firstError = err;
  };

  const matchedById = new Map<number, ResolvedLojaCandidate>();
  const addMatch = (candidate: ResolvedLojaCandidate | null) => {
    if (!candidate) return;
    if (!matchedById.has(candidate.id)) {
      matchedById.set(candidate.id, candidate);
    }
  };

  // 1) Lê /users/{uid}.portals.LOJA para descobrir vínculo salvo na nuvem (funciona em qualquer aparelho!)
  if (curUid) {
    try {
      const userSnap = await runWithTokenRefreshRetry(() =>
        getDoc(doc(db, 'users', curUid))
      );
      if (userSnap.exists()) {
        const uData = userSnap.data() as Record<string, unknown>;
        const portalsObj = uData.portals as Record<string, unknown> | undefined;
        const candidateId = normalizeLojaId(
          portalsObj?.LOJA ?? (uData.portal === 'LOJA' ? uData.targetId : null)
        );
        if (candidateId) {
          linkedLojaId = candidateId;
        }
        if (phoneDigits.length < 10) {
          phoneDigits = normalizeOwnerPhoneDigits(
            uData.telefone || uData.phone || uData.whatsapp
          );
        }
      }
    } catch (err) {
      recordErr(err);
    }
  }

  // 2) Leitura direta por ID (linkedLojaId + preferredId) — nunca depende do limite de 500 lojas
  const directIds = new Set<number>();
  if (linkedLojaId) directIds.add(linkedLojaId);
  if (preferredId) directIds.add(preferredId);

  if (directIds.size > 0) {
    await Promise.all(
      Array.from(directIds).map(async (idNum) => {
        try {
          const snap = await runWithTokenRefreshRetry(() =>
            getDoc(doc(db, 'lojas', String(idNum)))
          );
          if (!snap.exists() || isSentinelData(snap.id, snap.data())) return;
          const raw = snap.data() as Record<string, unknown>;
          const isTrustedLink = linkedLojaId !== null && idNum === linkedLojaId;
          if (
            isTrustedLink ||
            lojaDocMatchesOwner(raw, curUid, candidateEmails, curAuthEmail)
          ) {
            addMatch(extractCandidate(snap.id, raw));
          }
        } catch (err) {
          recordErr(err);
        }
      })
    );
  }

  // 3) Consultas diretas indexadas de campo único em /lojas (traz matriz + todas as filiais em qualquer aparelho!)
  const queriesToRun: Array<Query<DocumentData>> = [];
  if (curUid) {
    queriesToRun.push(
      query(collection(db, 'lojas'), where('uid', '==', curUid), limit(50)),
      query(collection(db, 'lojas'), where('authUid', '==', curUid), limit(50)),
      query(collection(db, 'lojas'), where('id_dono', '==', curUid), limit(50))
    );
  }
  for (const em of nonScopedEmails) {
    queriesToRun.push(
      query(collection(db, 'lojas'), where('email', '==', em), limit(50)),
      query(collection(db, 'lojas'), where('authEmail', '==', em), limit(50)),
      query(collection(db, 'lojas'), where('id_dono', '==', em), limit(50))
    );
  }

  let succeededQueries = 0;
  if (queriesToRun.length > 0) {
    const settled = await Promise.allSettled(
      queriesToRun.map((q) => runWithTokenRefreshRetry(() => getDocs(q)))
    );
    for (const res of settled) {
      if (res.status === 'fulfilled') {
        succeededQueries += 1;
        for (const d of res.value.docs) {
          if (isSentinelData(d.id, d.data())) continue;
          const raw = d.data() as Record<string, unknown>;
          if (lojaDocMatchesOwner(raw, curUid, candidateEmails, curAuthEmail)) {
            addMatch(extractCandidate(d.id, raw));
          }
        }
      } else {
        recordErr(res.reason);
      }
    }
  }

  // 4) Fallback de varredura caso ainda não tenha achado (ex.: maiúsculas/minúsculas ou telefone)
  let fallbackSucceeded = false;
  if (matchedById.size === 0) {
    try {
      const snap = await runWithTokenRefreshRetry(() =>
        getDocs(query(collection(db, 'lojas'), limit(DEFAULT_READ_LIMIT)))
      );
      fallbackSucceeded = true;
      let phoneFallbackMatch: ResolvedLojaCandidate | null = null;
      for (const d of snap.docs) {
        if (isSentinelData(d.id, d.data())) continue;
        const raw = d.data() as Record<string, unknown>;
        if (lojaDocMatchesOwner(raw, curUid, candidateEmails, curAuthEmail)) {
          addMatch(extractCandidate(d.id, raw));
          continue;
        }
        if (
          !phoneFallbackMatch &&
          phoneDigits.length >= 10 &&
          normalizeOwnerPhoneDigits(raw?.telefone) === phoneDigits
        ) {
          phoneFallbackMatch = extractCandidate(d.id, raw);
        }
      }
      if (matchedById.size === 0 && phoneFallbackMatch) {
        const relinked = await tryAutoRelinkLojaDoc(
          phoneFallbackMatch.docId,
          phoneFallbackMatch.id,
          phoneFallbackMatch.raw,
          curUid,
          emailNorm || curAuthEmail
        );
        if (relinked) {
          addMatch(phoneFallbackMatch);
        }
      }
    } catch (err) {
      recordErr(err);
    }
  }

  const stores = Array.from(matchedById.values()).sort((a, b) => a.id - b.id);
  const confirmedEmpty =
    stores.length === 0 &&
    !hadError &&
    (succeededQueries > 0 || fallbackSucceeded);

  return {
    stores,
    linkedLojaId,
    hadError: stores.length === 0 && hadError,
    firstError,
    confirmedEmpty,
  };
}

export async function findPortalTargetByEmail(
  portal: ScopedAccountPortal,
  email: string,
  options?: {
    phone?: string | null;
    preferredId?: number | null;
    throwOnError?: boolean;
  }
): Promise<{
  id: number;
  nome: string;
  email: string;
  authEmail?: string;
  emailVerificado?: boolean;
} | null> {
  const emailNorm = String(email ?? '').trim().toLowerCase();
  const curUid = auth.currentUser?.uid?.trim() || '';
  const curAuthEmail = String(auth.currentUser?.email ?? '').trim().toLowerCase();
  const phoneDigits = normalizeOwnerPhoneDigits(options?.phone);
  if (!emailNorm && !curUid && phoneDigits.length < 10) return null;
  const colName = getPortalCollectionName(portal);

  const extractProfile = (
    dId: string,
    raw: Record<string, unknown>
  ): {
    id: number;
    nome: string;
    email: string;
    authEmail?: string;
    emailVerificado?: boolean;
  } | null => {
    const idNum =
      typeof raw?.id === 'number' && Number.isFinite(raw.id)
        ? raw.id
        : Number(dId);
    if (!Number.isFinite(idNum) || idNum <= 0) return null;
    const docEmail = String(raw?.email ?? '').trim().toLowerCase();
    const docAuthEmail = String(raw?.authEmail ?? '').trim().toLowerCase();
    return {
      id: idNum,
      nome: String(raw?.nome ?? '').trim(),
      email: docEmail || emailNorm,
      authEmail: docAuthEmail || undefined,
      emailVerificado: raw?.emailVerificado !== false,
    };
  };

  // Para LOJA: usa busca resiliente multi-estratégia (users/{uid}, getDoc direto, queries indexadas e fallback)
  if (portal === 'LOJA') {
    const res = await findOwnedLojasFromFirestore(emailNorm, {
      phone: options?.phone,
      preferredId: options?.preferredId,
    });
    if (res.stores.length > 0) {
      const chosenId = pickPreferredLojaId(res.stores, [
        options?.preferredId,
        res.linkedLojaId,
      ]);
      const chosen =
        res.stores.find((s) => s.id === chosenId) ?? res.stores[0];
      void tryAutoRelinkLojaDoc(
        chosen.docId,
        chosen.id,
        chosen.raw,
        curUid,
        emailNorm || curAuthEmail,
        { allowUserPortalLinkWithoutDocWrite: true }
      );
      return {
        id: chosen.id,
        nome: chosen.nome,
        email: chosen.email,
        authEmail: chosen.authEmail,
        emailVerificado: chosen.emailVerificado,
      };
    }
    if (res.hadError && options?.throwOnError) {
      throw (
        res.firstError ||
        new Error('Falha temporária ao verificar vínculo da loja.')
      );
    }
    return null;
  }

  // Para CLIENTE, consulta primeiro por uid/authUid (exigido pelas regras de segurança do Firestore)
  if (portal === 'CLIENTE' && curUid) {
    try {
      const byUid = await getDocs(
        query(collection(db, 'clientes'), where('uid', '==', curUid), limit(5))
      );
      for (const d of byUid.docs) {
        if (isSentinelData(d.id, d.data())) continue;
        const found = extractProfile(d.id, d.data() as Record<string, unknown>);
        if (found) return found;
      }
    } catch {
      // ignora
    }
    try {
      const byAuthUid = await getDocs(
        query(collection(db, 'clientes'), where('authUid', '==', curUid), limit(5))
      );
      for (const d of byAuthUid.docs) {
        if (isSentinelData(d.id, d.data())) continue;
        const found = extractProfile(d.id, d.data() as Record<string, unknown>);
        if (found) return found;
      }
    } catch {
      // ignora
    }
  }

  if (!emailNorm) {
    return null;
  }

  try {
    const snap = await getDocs(query(collection(db, colName), limit(DEFAULT_READ_LIMIT)));
    for (const d of snap.docs) {
      if (isSentinelData(d.id, d.data())) continue;
      const raw = d.data() as Record<string, unknown>;
      const docEmail = String(raw?.email ?? '').trim().toLowerCase();
      const docAuthEmail = String(raw?.authEmail ?? '').trim().toLowerCase();
      if (docEmail === emailNorm || (docAuthEmail && docAuthEmail === emailNorm)) {
        const found = extractProfile(d.id, raw);
        if (found) return found;
      }
    }
  } catch (err) {
    if (options?.throwOnError) throw err;
  }
  return null;
}

export type LinkStoreByContactResult =
  | {
      status: 'linked';
      lojaId: number;
      lojaNome: string;
    }
  | {
      status: 'needs_support';
      lojaId: number;
      lojaNome: string;
      maskedEmail: string;
    }
  | {
      status: 'not_found';
    }
  | {
      status: 'error';
      message: string;
    };

export async function tryLinkStoreByOwnerContact(params: {
  phone?: string;
  email?: string;
  lojaNome?: string;
}): Promise<LinkStoreByContactResult> {
  const fbUser = auth.currentUser;
  const curUid = fbUser?.uid?.trim() || '';
  const curEmail = String(fbUser?.email ?? '').trim().toLowerCase();
  if (!curUid) {
    return { status: 'error', message: 'Sessão expirada. Entre novamente na sua conta.' };
  }

  const phoneDigits = normalizeOwnerPhoneDigits(params.phone);
  const inputEmail = String(params.email ?? '').trim().toLowerCase();
  const inputLojaNome = String(params.lojaNome ?? '').trim().toLowerCase();

  if (phoneDigits.length < 10 && !inputEmail.includes('@')) {
    return {
      status: 'error',
      message: 'Informe seu telefone com DDD ou o e-mail cadastrado na loja.',
    };
  }

  try {
    const snap = await getDocs(
      query(collection(db, 'lojas'), limit(DEFAULT_READ_LIMIT))
    );
    let matchedDoc: {
      docId: string;
      id: number;
      nome: string;
      raw: Record<string, unknown>;
    } | null = null;

    for (const d of snap.docs) {
      if (isSentinelData(d.id, d.data())) continue;
      const raw = d.data() as Record<string, unknown>;
      const idNum =
        typeof raw?.id === 'number' && Number.isFinite(raw.id)
          ? raw.id
          : Number(d.id);
      if (!Number.isInteger(idNum) || idNum <= 0) continue;

      const docEmail = String(raw?.email ?? '').trim().toLowerCase();
      const docAuthEmail = String(raw?.authEmail ?? '').trim().toLowerCase();
      const docDono = String(raw?.id_dono ?? '').trim().toLowerCase();
      const docPhone = normalizeOwnerPhoneDigits(raw?.telefone);
      const docNome = String(raw?.nome ?? '').trim();

      const emailHit =
        Boolean(inputEmail) &&
        (docEmail === inputEmail ||
          docAuthEmail === inputEmail ||
          docDono === inputEmail);
      const phoneHit =
        phoneDigits.length >= 10 &&
        Boolean(docPhone) &&
        docPhone === phoneDigits;
      const curAccountHit =
        String(raw?.uid ?? '').trim() === curUid ||
        String(raw?.authUid ?? '').trim() === curUid ||
        String(raw?.id_dono ?? '').trim() === curUid ||
        (curEmail &&
          !isPortalScopedAuthEmail(curEmail) &&
          (docEmail === curEmail || docAuthEmail === curEmail));

      if (emailHit || phoneHit || curAccountHit) {
        if (
          inputLojaNome &&
          docNome.toLowerCase().includes(inputLojaNome)
        ) {
          matchedDoc = { docId: d.id, id: idNum, nome: docNome || `Loja #${idNum}`, raw };
          break;
        }
        if (!matchedDoc || curAccountHit || (emailHit && phoneHit)) {
          matchedDoc = { docId: d.id, id: idNum, nome: docNome || `Loja #${idNum}`, raw };
        }
      }
    }

    if (!matchedDoc) {
      return { status: 'not_found' };
    }

    const relinked = await tryAutoRelinkLojaDoc(
      matchedDoc.docId,
      matchedDoc.id,
      matchedDoc.raw,
      curUid,
      curEmail
    );
    if (relinked) {
      return {
        status: 'linked',
        lojaId: matchedDoc.id,
        lojaNome: matchedDoc.nome,
      };
    }

    // Loja encontrada, mas e-mail da conta atual difere do e-mail salvo: abre chamado seguro pro ADM vincular
    try {
      const chamadoId = generateNumericId();
      await putDoc('chamadosSuporte', String(chamadoId), {
        id: chamadoId,
        origem: 'LOJA',
        uid: curUid,
        remetenteNome: matchedDoc.nome,
        assunto: `Vincular conta à loja #${matchedDoc.id}`,
        mensagem: `Lojista solicitou vínculo da conta ${curEmail || curUid} à loja "${matchedDoc.nome}" (ID #${matchedDoc.id}). Telefone informado: ${params.phone || 'não informado'}. E-mail informado: ${inputEmail || 'não informado'}.`,
        status: 'ABERTO',
        respostaAdm: '',
        createdAt: nowIso(),
      });
    } catch {
      // não impede o retorno do aviso ao lojista para aprovação interna
    }

    const docEmail = String(matchedDoc.raw.email ?? '').trim();
    return {
      status: 'needs_support',
      lojaId: matchedDoc.id,
      lojaNome: matchedDoc.nome,
      maskedEmail: docEmail ? maskEmailForHint(docEmail) : '',
    };
  } catch {
    return {
      status: 'error',
      message: 'Não consegui consultar as lojas agora. Verifique sua internet e tente de novo.',
    };
  }
}

export async function markPortalEmailVerifiedInFirestore(
  portal: ScopedAccountPortal,
  targetId: number
): Promise<void> {
  if (!Number.isFinite(targetId) || targetId <= 0) return;
  const colName = getPortalCollectionName(portal);
  try {
    await setDoc(
      doc(db, colName, String(targetId)),
      {
        emailVerificado: true,
        emailVerificadoEm: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch {
    // ignora se a regra/documento não permitir atualização direta
  }
}

export async function findAdmStaffByEmail(email: string): Promise<{
  kind: 'COLABORADOR' | 'SOCIO';
  id: number;
  nome: string;
  isAdmin: boolean;
  isSocio: boolean;
  cidadeTravada?: string;
  permissoes?: string[];
} | null> {
  const emailNorm = String(email ?? '').trim().toLowerCase();
  if (!emailNorm) return null;

  try {
    let colabDocs = (
      await getDocs(
        query(collection(db, 'colaboradores'), where('email', '==', emailNorm), limit(1))
      )
    ).docs;
    if (colabDocs.length === 0 && auth.currentUser) {
      const isMainAdm = await isRegisteredAdmInFirestore(
        auth.currentUser.uid,
        auth.currentUser.email || ''
      ).catch(() => false);
      if (isMainAdm) {
        colabDocs = (
          await getDocs(query(collection(db, 'colaboradores'), limit(DEFAULT_READ_LIMIT)))
        ).docs;
      }
    }
    for (const d of colabDocs) {
      if (isSentinelData(d.id, d.data())) continue;
      const raw = d.data();
      if (String(raw?.email ?? '').trim().toLowerCase() === emailNorm) {
        if (raw?.ativo === false) return null;
        const idNum =
          typeof raw?.id === 'number' && Number.isFinite(raw.id)
            ? raw.id
            : Number(d.id);
        const permissoes = Array.isArray(raw?.permissoes)
          ? (raw.permissoes as unknown[]).map((p) => String(p)).filter(Boolean)
          : undefined;
        return {
          kind: 'COLABORADOR',
          id: Number.isFinite(idNum) && idNum > 0 ? idNum : 0,
          nome: String(raw?.nome ?? '').trim() || emailNorm.split('@')[0],
          isAdmin: Boolean(raw?.isAdmin),
          isSocio: false,
          permissoes,
        };
      }
    }
  } catch {
    // ignora
  }

  try {
    let socioDocs = (
      await getDocs(
        query(collection(db, 'socios'), where('email', '==', emailNorm), limit(1))
      )
    ).docs;
    if (socioDocs.length === 0 && auth.currentUser) {
      const isMainAdm = await isRegisteredAdmInFirestore(
        auth.currentUser.uid,
        auth.currentUser.email || ''
      ).catch(() => false);
      if (isMainAdm) {
        socioDocs = (
          await getDocs(query(collection(db, 'socios'), limit(DEFAULT_READ_LIMIT)))
        ).docs;
      }
    }
    for (const d of socioDocs) {
      if (isSentinelData(d.id, d.data())) continue;
      const raw = d.data();
      if (String(raw?.email ?? '').trim().toLowerCase() === emailNorm) {
        if (raw?.ativo === false) return null;
        const idNum =
          typeof raw?.id === 'number' && Number.isFinite(raw.id)
            ? raw.id
            : Number(d.id);
        const permissoes = Array.isArray(raw?.permissoes)
          ? (raw.permissoes as unknown[]).map((p) => String(p)).filter(Boolean)
          : undefined;
        return {
          kind: 'SOCIO',
          id: Number.isFinite(idNum) && idNum > 0 ? idNum : 0,
          nome: String(raw?.nome ?? '').trim() || emailNorm.split('@')[0],
          isAdmin: false,
          isSocio: true,
          cidadeTravada: String(raw?.cidade ?? '').trim() || undefined,
          permissoes,
        };
      }
    }
  } catch {
    // ignora
  }

  return null;
}

async function listCollection<T>(colName: string, maxDocs = DEFAULT_READ_LIMIT): Promise<T[]> {
  try {
    const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
    const items: T[] = [];
    for (const d of snap.docs) {
      const raw = d.data();
      if (isSentinelData(d.id, raw)) continue;
      const numericDocId = Number(d.id);
      const id =
        typeof raw.id === 'number' && Number.isFinite(raw.id)
          ? raw.id
          : Number.isInteger(numericDocId) && numericDocId > 0
          ? numericDocId
          : d.id;
      items.push({ ...raw, id } as T);
    }
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

async function listPedidosScoped(
  field: 'lojaId' | 'entregadorId' | 'clienteUid' | 'status',
  value: string | number,
  maxDocs = 200
): Promise<Pedido[]> {
  if (value === '' || value === null || value === undefined) {
    return [];
  }
  try {
    const snap = await getDocs(
      query(collection(db, 'pedidos'), where(field, '==', value), limit(maxDocs))
    );
    const items: Pedido[] = [];
    for (const d of snap.docs) {
      const raw = d.data();
      if (isSentinelData(d.id, raw)) continue;
      const numericDocId = Number(d.id);
      const id =
        typeof raw.id === 'number' && Number.isFinite(raw.id)
          ? raw.id
          : Number.isInteger(numericDocId) && numericDocId > 0
          ? numericDocId
          : d.id;
      items.push({ ...raw, id } as Pedido);
    }
    return items;
  } catch {
    return [];
  }
}

export async function findDocById<T extends { id: number | string }>(
  colName: string,
  id: number | string
): Promise<{ docId: string; data: T } | null> {
  const strId = String(id);
  try {
    const directSnap = await getDoc(doc(db, colName, strId));
    if (directSnap.exists() && !isSentinelData(directSnap.id, directSnap.data())) {
      const raw = directSnap.data();
      return {
        docId: directSnap.id,
        data: { ...raw, id: raw.id ?? (Number(strId) || strId) } as T,
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${colName}/${strId}`);
  }

  // Fallback scan (bounded) for docs created with auto-generated IDs.
  // Never run unfiltered collection scans on user-scoped collections (pedidos/clientes)
  // for non-admin sessions, as Firestore rules restrict list queries to owner-scoped filters.
  const restrictedUserCols = new Set(['pedidos', 'clientes', 'notificacoes', 'feedbacks', 'chamadosSuporte', 'transacoesSaldo']);
  if (restrictedUserCols.has(colName)) {
    const uid = auth.currentUser?.uid?.trim() || '';
    const email = auth.currentUser?.email?.trim().toLowerCase() || '';
    const isMainAdm = await isRegisteredAdmInFirestore(uid, email).catch(() => false);
    if (!isMainAdm) {
      if (colName === 'pedidos' && uid) {
        try {
          const ownedSnap = await getDocs(
            query(collection(db, 'pedidos'), where('clienteUid', '==', uid), limit(100))
          );
          for (const d of ownedSnap.docs) {
            const raw = d.data();
            if (isSentinelData(d.id, raw)) continue;
            if (String(raw.id) === strId || d.id === strId) {
              return {
                docId: d.id,
                data: { ...raw, id: raw.id ?? (Number(d.id) || d.id) } as T,
              };
            }
          }
        } catch (error) {
          console.error('[BTMFood:findDocById:pedidos]', error);
        }
      }
      return null;
    }
  }

  try {
    const snap = await getDocs(query(collection(db, colName), limit(DEFAULT_READ_LIMIT)));
    for (const d of snap.docs) {
      const raw = d.data();
      if (isSentinelData(d.id, raw)) continue;
      if (String(raw.id) === strId || d.id === strId) {
        return {
          docId: d.id,
          data: { ...raw, id: raw.id ?? (Number(d.id) || d.id) } as T,
        };
      }
    }
  } catch (error) {
    console.error(`[BTMFood:findDocById:${colName}]`, error);
  }
  return null;
}

async function resolveClienteDocForSaldo(
  rawClienteId: unknown
): Promise<{ docId: string; data: Cliente & { uid?: string; authUid?: string; saldoBTM?: number } } | null> {
  const idStr =
    rawClienteId !== null && rawClienteId !== undefined
      ? String(rawClienteId).trim()
      : '';
  if (idStr && idStr !== '0' && idStr.toLowerCase() !== 'nan') {
    const direct = await findDocById<Cliente>('clientes', idStr);
    if (direct) {
      return direct as {
        docId: string;
        data: Cliente & { uid?: string; authUid?: string; saldoBTM?: number };
      };
    }
  }
  const curUid = auth.currentUser?.uid?.trim() || '';
  const curEmail = auth.currentUser?.email?.trim().toLowerCase() || '';
  if (!curUid && !curEmail) return null;

  const isMainAdm = await isRegisteredAdmInFirestore(curUid, curEmail).catch(() => false);
  const candidateDocs = [];
  if (curUid) {
    const [byUid, byAuthUid] = await Promise.all([
      getDocs(query(collection(db, 'clientes'), where('uid', '==', curUid), limit(5))).catch(
        () => null
      ),
      getDocs(query(collection(db, 'clientes'), where('authUid', '==', curUid), limit(5))).catch(
        () => null
      ),
    ]);
    if (byUid) candidateDocs.push(...byUid.docs);
    if (byAuthUid) candidateDocs.push(...byAuthUid.docs);
  }
  if (candidateDocs.length === 0 && curEmail) {
    const [byEmail, byAuthEmail] = await Promise.all([
      getDocs(query(collection(db, 'clientes'), where('email', '==', curEmail), limit(5))).catch(
        () => null
      ),
      getDocs(
        query(collection(db, 'clientes'), where('authEmail', '==', curEmail), limit(5))
      ).catch(() => null),
    ]);
    if (byEmail) candidateDocs.push(...byEmail.docs);
    if (byAuthEmail) candidateDocs.push(...byAuthEmail.docs);
  }
  if (candidateDocs.length === 0 && isMainAdm) {
    const snap = await getDocs(query(collection(db, 'clientes'), limit(DEFAULT_READ_LIMIT)));
    candidateDocs.push(...snap.docs);
  }

  for (const d of candidateDocs) {
    const raw = d.data();
    if (isSentinelData(d.id, raw)) continue;
    const docUid = String(raw.uid ?? raw.authUid ?? '').trim();
    const docEmail = String(raw.email ?? raw.authEmail ?? '').trim().toLowerCase();
    if ((curUid && (d.id === curUid || docUid === curUid)) || (curEmail && docEmail === curEmail)) {
      const numericDocId = Number(d.id);
      return {
        docId: d.id,
        data: {
          ...raw,
          id:
            typeof raw.id === 'number' && Number.isFinite(raw.id)
              ? raw.id
              : Number.isInteger(numericDocId) && numericDocId > 0
              ? numericDocId
              : d.id,
        } as Cliente & { uid?: string; authUid?: string; saldoBTM?: number },
      };
    }
  }
  return null;
}

function readSaldoCentsFromClienteDoc(
  raw: Partial<Cliente & { saldoBTM?: number | string }> | null | undefined
): number {
  if (!raw) return 0;
  const candidate =
    raw.saldoCreditos !== undefined && raw.saldoCreditos !== null && String(raw.saldoCreditos).trim() !== ''
      ? raw.saldoCreditos
      : raw.saldoBTM;
  return Math.max(0, toCents(candidate));
}

/**
 * Lê o saldo BTM diretamente do Firestore via getDoc (sem depender de cache/localStorage).
 */
export async function fetchFreshClienteSaldoFromFirestore(
  clienteId: number | string | null | undefined
): Promise<{ saldoBTM: number; saldoCreditos: string; docId: string | null }> {
  const found = await resolveClienteDocForSaldo(clienteId);
  if (!found) {
    return { saldoBTM: 0, saldoCreditos: '0.00', docId: null };
  }
  const snap = await getDoc(doc(db, 'clientes', found.docId));
  if (!snap.exists()) {
    return { saldoBTM: 0, saldoCreditos: '0.00', docId: found.docId };
  }
  const cents = readSaldoCentsFromClienteDoc(
    snap.data() as Partial<Cliente & { saldoBTM?: number | string }>
  );
  return {
    saldoBTM: fromCents(cents),
    saldoCreditos: fromCents(cents).toFixed(2),
    docId: found.docId,
  };
}

async function putDoc<T extends Record<string, unknown>>(
  colName: string,
  docId: string,
  payload: T,
  merge = true
): Promise<void> {
  const path = `${colName}/${docId}`;
  try {
    await setDoc(doc(db, colName, docId), stripUndefined(payload), { merge });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

async function removeDoc(colName: string, docId: string): Promise<void> {
  const path = `${colName}/${docId}`;
  try {
    await deleteDoc(doc(db, colName, docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function appendRegistro(
  tipo: string,
  descricao: string,
  valor: string | null = null
): Promise<Registro> {
  const id = generateNumericId();
  const registro: Registro = {
    id,
    tipo,
    admNome:
      auth.currentUser?.displayName ||
      auth.currentUser?.email ||
      'Administrador BTMFood',
    descricao,
    valor,
    createdAt: nowIso(),
  };
  await putDoc('registros', String(id), registro as unknown as Record<string, unknown>);
  return registro;
}

async function createSystemNotificacao(params: {
  portal: Notificacao['portal'];
  targetId?: number | null;
  cidade?: string;
  titulo: string;
  mensagem: string;
}): Promise<void> {
  const id = generateNumericId();
  const notif: Notificacao = {
    id,
    portal: params.portal,
    targetId: params.targetId ?? null,
    ...(params.cidade ? { cidade: params.cidade } : {}),
    titulo: params.titulo.slice(0, 180),
    mensagem: params.mensagem.slice(0, 1000),
    lida: false,
    createdAt: nowIso(),
  };
  await putDoc('notificacoes', String(id), notif as unknown as Record<string, unknown>).catch(() => {});
}

// ==========================================
// CONFIGURAÇÕES (Firestore collection `configuracoes`)
// ==========================================
const SECRET_CONFIG_KEYS_LIST = [
  'btm_caixa_pin_hash_v1',
  'adm_master_senha_hash',
  'adm_master_email',
  'btm_caixa_pin_v1',
  'caixa_pin_seguranca',
  'pix_privacy_random_key_v1',
  'mp_access_token_test_enc',
  'mp_access_token_prod_enc',
] as const;

const SECRET_CONFIG_KEYS = new Set<string>(SECRET_CONFIG_KEYS_LIST);

export async function getConfiguracoesFirestore(): Promise<Configuracao[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, 'configuracoes'),
        where('chave', 'not-in', [...SECRET_CONFIG_KEYS_LIST]),
        limit(200)
      )
    );
    const items: Configuracao[] = [];
    for (const d of snap.docs) {
      const raw = d.data();
      if (isSentinelData(d.id, raw)) continue;
      const numericDocId = Number(d.id);
      const id =
        typeof raw.id === 'number' && Number.isFinite(raw.id)
          ? raw.id
          : Number.isInteger(numericDocId) && numericDocId > 0
          ? numericDocId
          : d.id;
      items.push({ ...raw, id } as Configuracao);
    }
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'configuracoes');
  }
}

export async function upsertConfiguracoesFirestore(
  items: Array<{ chave: string; valor: string }>
): Promise<Configuracao[]> {
  const valid = items
    .map((it) => ({
      chave: String(it.chave ?? '').trim(),
      valor: String(it.valor ?? ''),
    }))
    .filter((it) => it.chave.length > 0 && !SECRET_CONFIG_KEYS.has(it.chave));

  if (valid.length === 0) return [];

  const updatedAt = nowIso();
  const saved: Configuracao[] = [];

  try {
    const batch = writeBatch(db);
    for (const item of valid) {
      const docId = sanitizeConfigDocId(item.chave);
      if (item.chave.startsWith('carrossel_img_') && item.valor.trim() === '') {
        batch.delete(doc(db, 'configuracoes', docId));
        continue;
      }
      const record: Configuracao = {
        id: stableNumericIdFromString(item.chave),
        chave: item.chave,
        valor: item.valor,
        updatedAt,
      };
      saved.push(record);
      const shouldReplaceClean = item.chave === ORDER_MP_PAYMENTS_CONFIG_KEY;
      batch.set(
        doc(db, 'configuracoes', docId),
        { ...record, updatedAtServer: serverTimestamp() },
        shouldReplaceClean ? { merge: false } : { merge: true }
      );
    }
    await batch.commit();
    return saved;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'configuracoes');
  }
}

export async function getPublicTermsFirestore(): Promise<{
  cliente: string;
  loja: string;
  entregador: string;
}> {
  if (!auth.currentUser) {
    return {
      cliente: BTMFOOD_TERMO_CLIENTE.join('\n'),
      loja: BTMFOOD_TERMO_LOJA.join('\n'),
      entregador: BTMFOOD_TERMO_ENTREGADOR.join('\n'),
    };
  }
  try {
    const cfgs = await getConfiguracoesFirestore();
    const map = new Map(cfgs.map((c) => [c.chave, c.valor]));
    return {
      cliente: map.get(TERMS_CONFIG_KEY_CLIENTE) ?? '',
      loja: map.get(TERMS_CONFIG_KEY_LOJA) ?? '',
      entregador: map.get(TERMS_CONFIG_KEY_ENTREGADOR) ?? '',
    };
  } catch {
    return { cliente: '', loja: '', entregador: '' };
  }
}

// ==========================================
// ADM MASTER PASSWORD (Firestore `settings/admSecurity`)
// ==========================================
const ADM_SECURITY_DOC_PATH = 'settings/admSecurity';

async function getAdmSecurityDoc(): Promise<{
  configured: boolean;
  passwordHash: string;
  admEmail: string;
}> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'admSecurity'));
    if (!snap.exists()) {
      return {
        configured: false,
        passwordHash: '',
        admEmail: auth.currentUser?.email || 'beto.maced@gmail.com',
      };
    }
    const raw = snap.data() as Record<string, unknown>;
    const passwordHash = String(raw.passwordHash ?? '').trim();
    return {
      configured: Boolean(raw.configured && passwordHash),
      passwordHash,
      admEmail: String(
        raw.admEmail || auth.currentUser?.email || 'beto.maced@gmail.com'
      ),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, ADM_SECURITY_DOC_PATH);
  }
}

async function verifyAdmMasterPassword(rawPassword: string): Promise<boolean> {
  const password = String(rawPassword ?? '');
  if (!password) return false;
  const email = (auth.currentUser?.email || 'beto.maced@gmail.com')
    .trim()
    .toLowerCase();
  const sec = await getAdmSecurityDoc();

  if (sec.configured && sec.passwordHash) {
    const candidateHash = await hashPasswordForHistory(
      sec.admEmail.trim().toLowerCase(),
      password
    );
    const altHash = await hashPasswordForHistory(email, password);
    if (candidateHash === sec.passwordHash || altHash === sec.passwordHash) {
      return true;
    }
  }

  // Também aceita a senha de login atual do Firebase Auth do ADM e sincroniza o hash no Firestore
  if (auth.currentUser && auth.currentUser.email) {
    try {
      const cred = EmailAuthProvider.credential(auth.currentUser.email, password);
      await reauthenticateWithCredential(auth.currentUser, cred);
      if (!sec.configured) {
        const syncedHash = await hashPasswordForHistory(
          auth.currentUser.email.trim().toLowerCase(),
          password
        );
        await putDoc('settings', 'admSecurity', {
          configured: true,
          passwordHash: syncedHash,
          admEmail: auth.currentUser.email.trim().toLowerCase(),
          updatedAt: nowIso(),
        });
      }
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

const CAIXA_PIN_HASH_NS = 'btm_caixa_pin_v1@security.local';

async function getStoredCaixaPinHashFirestore(): Promise<string> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'caixaPin'));
    if (snap.exists()) {
      const raw = snap.data() as Record<string, unknown>;
      const fromSettings = String(raw.pinHash ?? '').trim();
      if (fromSettings) return fromSettings;
    }
  } catch {
    // fallback below
  }
  const cfgs = await getConfiguracoesFirestore();
  return cfgs.find((c) => c.chave === CAIXA_PIN_CONFIG_KEY)?.valor?.trim() || '';
}

export async function verifyCaixaPinFirestore(rawPin: unknown): Promise<boolean> {
  const pin = String(rawPin ?? '').trim();
  if (!/^\d{4}$/.test(pin)) return false;
  const stored = await getStoredCaixaPinHashFirestore();
  if (!stored) {
    throw new Error(
      'PIN do Caixa ainda não configurado. Cadastre um PIN de 4 dígitos em Caixa -> Ajuste Financeiro antes de confirmar movimentações.'
    );
  }
  const candidateHash = await hashPasswordForHistory(CAIXA_PIN_HASH_NS, pin);
  return candidateHash === stored;
}

async function updateCaixaPinFirestore(
  currentPin: string,
  newPin: string
): Promise<void> {
  const stored = await getStoredCaixaPinHashFirestore();
  if (stored) {
    const candidateHash = /^\d{4}$/.test(String(currentPin ?? '').trim())
      ? await hashPasswordForHistory(CAIXA_PIN_HASH_NS, String(currentPin ?? '').trim())
      : '';
    if (!candidateHash || candidateHash !== stored) {
      throw new Error('PIN atual incorreto.');
    }
  }
  const cleanNew = String(newPin ?? '').trim();
  if (!/^\d{4}$/.test(cleanNew)) {
    throw new Error('O novo PIN deve ter exatamente 4 números.');
  }
  const newHash = await hashPasswordForHistory(CAIXA_PIN_HASH_NS, cleanNew);
  await putDoc('settings', 'caixaPin', {
    pinHash: newHash,
    updatedAt: nowIso(),
  });
}

function buildPedidoCaixaEntradaMov(
  pedido: Pedido,
  loja?: Pick<Loja, 'nome' | 'cidade'> | null
): CaixaMovimentacao | null {
  if (pedido.isBrindeBtm) return null;
  if (!isPedidoConfirmedPaid(pedido)) return null;
  const totalCents = getPedidoEffectiveTotalCents(pedido);
  if (totalCents <= 0) return null;
  const inflowCents = getPedidoCaixaInflowCents(pedido);
  const cashDueCents = getPedidoCashDueCents(pedido);
  const driverCashPending = isPedidoDriverCashPending(pedido);

  // Retirada/Entrega Própria 100% em dinheiro não entra no Caixa nem em "A receber do entregador"
  // (a taxa do App é descontada automaticamente do saldoReceber/saldoDevedor da loja na entrega).
  if (inflowCents <= 0 && !driverCashPending) {
    return null;
  }

  const totalStr = fromCents(totalCents).toFixed(2);
  const clienteNome = String(pedido.clienteNome || 'Cliente').trim() || 'Cliente';
  const lojaNome = loja?.nome || `Loja #${pedido.lojaId}`;
  const formaPagamento = formatCaixaFormaFromPedido(pedido);

  if (inflowCents > 0) {
    const inflowStr = fromCents(inflowCents).toFixed(2);
    const inflowBr = inflowStr.replace('.', ',');
    const partialCashNote =
      cashDueCents > 0
        ? ` (Saldo BTM R$ ${inflowBr} no Caixa + R$ ${fromCents(cashDueCents)
            .toFixed(2)
            .replace('.', ',')} em dinheiro)`
        : '';
    return {
      id: `cx-ped-${pedido.id}`,
      tipo: 'ENTRADA_PEDIDO',
      direcao: 'ENTRADA',
      valor: inflowStr,
      dataHora: pedido.createdAt || nowIso(),
      quemFez: clienteNome,
      paraQuem: `Caixa BTMFood / ${lojaNome}`,
      motivo: `Entrada - Pedido #${pedido.id} - Cliente ${clienteNome} - R$ ${inflowBr}${partialCashNote}`,
      formaPagamento: cashDueCents > 0 ? 'Saldo' : formaPagamento,
      status: 'RECEBIDO',
      alvoId: pedido.clienteId ?? null,
      alvoTipo: 'CLIENTE',
      pedidoId: pedido.id,
      lojaId: pedido.lojaId,
      lojaNome,
      cidade: loja?.cidade || '',
      clienteNome,
      valorClientePago: totalStr,
    };
  }

  const cashDueStr = fromCents(cashDueCents).toFixed(2);
  const cashDueBr = cashDueStr.replace('.', ',');
  return {
    id: `cx-ped-${pedido.id}`,
    tipo: 'A_RECEBER_ENTREGADOR',
    direcao: 'ENTRADA',
    valor: cashDueStr,
    dataHora: pedido.createdAt || nowIso(),
    quemFez: clienteNome,
    paraQuem: `A receber do entregador / ${lojaNome}`,
    motivo: `A receber do entregador - Pedido #${pedido.id} - Cliente ${clienteNome} - R$ ${cashDueBr}`,
    formaPagamento,
    status: 'A_RECEBER_ENTREGADOR',
    alvoId: pedido.clienteId ?? null,
    alvoTipo: 'CLIENTE',
    pedidoId: pedido.id,
    lojaId: pedido.lojaId,
    lojaNome,
    cidade: loja?.cidade || '',
    clienteNome,
    valorClientePago: totalStr,
  };
}

async function ensurePedidoCaixaEntradaFirestore(
  pedido: Pedido,
  loja?: Pick<Loja, 'nome' | 'cidade'> | null
): Promise<boolean> {
  if (pedido.isBrindeBtm) return false;
  const mov = buildPedidoCaixaEntradaMov(pedido, loja);
  if (!mov) return false;
  const cfgs = await getConfiguracoesFirestore();
  const existing = parseCaixaMovimentacoes(cfgs);
  const alreadyExists = existing.some(
    (m) =>
      (m.tipo === 'ENTRADA_PEDIDO' || m.tipo === 'A_RECEBER_ENTREGADOR') &&
      Number(m.pedidoId) === pedido.id
  );
  if (alreadyExists) return false;
  let resolvedLoja = loja;
  if (!resolvedLoja) {
    const foundLoja = await findDocById<Loja>('lojas', pedido.lojaId);
    resolvedLoja = foundLoja?.data ?? null;
    if (resolvedLoja) {
      mov.lojaNome = resolvedLoja.nome;
      mov.cidade = resolvedLoja.cidade || '';
      mov.paraQuem =
        mov.tipo === 'A_RECEBER_ENTREGADOR'
          ? `A receber do entregador / ${resolvedLoja.nome}`
          : `Caixa BTMFood / ${resolvedLoja.nome}`;
    }
  }
  const nextList = [mov, ...existing]
    .sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''))
    .slice(0, 1500);
  await upsertConfiguracoesFirestore([
    { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
  ]);
  return true;
}

async function removePedidoCaixaEntradaFirestore(pedidoId: number): Promise<void> {
  if (!Number.isFinite(pedidoId) || pedidoId <= 0) return;
  const cfgs = await getConfiguracoesFirestore();
  const existing = parseCaixaMovimentacoes(cfgs);
  const filtered = existing.filter(
    (m) =>
      !(
        m.pedidoId &&
        Number(m.pedidoId) === pedidoId &&
        (m.tipo === 'ENTRADA_PEDIDO' || m.tipo === 'A_RECEBER_ENTREGADOR')
      )
  );
  if (filtered.length !== existing.length) {
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(filtered) },
    ]);
  }
}

async function syncCancelledPedidoCaixaEntradaFirestore(pedido: Pedido): Promise<void> {
  if (pedido.isBrindeBtm) return;
  const paidInCaixaCents = didPedidoReceiveOnlinePayment(pedido)
    ? getPedidoRefundEligibility(pedido).paidInCaixaCents
    : 0;
  if (paidInCaixaCents <= 0) {
    await removePedidoCaixaEntradaFirestore(pedido.id);
    return;
  }
  const cfgs = await getConfiguracoesFirestore();
  const existing = parseCaixaMovimentacoes(cfgs);
  const paidStr = fromCents(paidInCaixaCents).toFixed(2);
  let changed = false;
  const updated = existing.map((m) => {
    if (
      m.pedidoId &&
      Number(m.pedidoId) === pedido.id &&
      m.tipo === 'ENTRADA_PEDIDO' &&
      toCents(m.valor) !== paidInCaixaCents
    ) {
      changed = true;
      return {
        ...m,
        valor: paidStr,
        motivo: `Entrada (Pix/Cartão aguardando devolução) - Pedido #${pedido.id} - R$ ${paidStr.replace('.', ',')}`,
      };
    }
    return m;
  });
  if (changed) {
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(updated) },
    ]);
  }
}

function computeConfirmedCaixaBalanceCents(
  allPedidos: Pedido[],
  movimentacoes: CaixaMovimentacao[],
  resetAtMs = 0
): {
  entradasCents: number;
  saidasCents: number;
  devolucoesCents: number;
  saldoCents: number;
} {
  const snap = computeCaixaFinancialSnapshot({
    pedidos: allPedidos,
    lojas: [],
    entregadores: [],
    movimentacoes,
    resetAtMs,
  });
  return {
    entradasCents: snap.entradasCents,
    saidasCents: snap.saidasCents,
    devolucoesCents: snap.devolucoesCents,
    saldoCents: snap.saldoEmCaixaCents,
  };
}

async function saveAdmMasterPassword(newPassword: string): Promise<void> {
  const pwdErr = validateStrongPassword(newPassword);
  if (pwdErr) {
    throw new Error(pwdErr);
  }
  const email = (auth.currentUser?.email || 'beto.maced@gmail.com')
    .trim()
    .toLowerCase();
  const passwordHash = await hashPasswordForHistory(email, newPassword);
  await putDoc('settings', 'admSecurity', {
    configured: true,
    passwordHash,
    admEmail: email,
    updatedAt: nowIso(),
    updatedByUid: auth.currentUser?.uid ?? null,
  });
  await appendRegistro('SEGURANCA_ADM', 'Senha master do ADM configurada/atualizada no Firestore.');
}

// ==========================================
// MERCADO PAGO CONFIG (Firestore `settings/mercadopago`)
// ==========================================
const MP_SETTINGS_PATH = 'settings/mercadopago';

function maskCredential(value: string): string {
  const clean = String(value ?? '').trim();
  if (!clean) return '';
  if (clean.length <= 12) return '••••••••';
  const suffix = clean.slice(-4);
  if (clean.startsWith('APP_USR-') && clean.length > 18) {
    return `${clean.slice(0, 12)}••••${suffix}`;
  }
  if (clean.startsWith('TEST-') && clean.length > 15) {
    return `${clean.slice(0, 9)}••••${suffix}`;
  }
  return `${clean.slice(0, 8)}••••${suffix}`;
}

interface StoredMpConfig {
  mode: MercadoPagoMode;
  testTokenMasked: string;
  hasTestToken: boolean;
  testTokenValid: boolean;
  testTokenHash: string;
  prodTokenMasked: string;
  hasProdToken: boolean;
  prodTokenValid: boolean;
  prodTokenHash: string;
  testPublicKey: string;
  prodPublicKey: string;
  updatedAt: string;
}

function buildMpSummary(raw: Partial<StoredMpConfig> | null | undefined): MercadoPagoConfigSummary {
  const mode: MercadoPagoMode = raw?.mode === 'REAL' ? 'REAL' : 'TESTE';
  const hasTestToken = Boolean(raw?.hasTestToken && raw?.testTokenMasked);
  const testTokenValid = Boolean(hasTestToken && raw?.testTokenValid !== false);
  const hasProdToken = Boolean(raw?.hasProdToken && raw?.prodTokenMasked);
  const prodTokenValid = Boolean(hasProdToken && raw?.prodTokenValid !== false);
  const testPublicKey = String(raw?.testPublicKey ?? '').trim();
  const prodPublicKey = String(raw?.prodPublicKey ?? '').trim();
  const hasTestPublicKey = Boolean(testPublicKey);
  const hasProdPublicKey = Boolean(prodPublicKey);
  const testPublicKeyValid = hasTestPublicKey && isMercadoPagoTestToken(testPublicKey);
  const prodPublicKeyValid = hasProdPublicKey && isMercadoPagoProdToken(prodPublicKey);
  const tokensDuplicated = Boolean(
    raw?.testTokenHash && raw?.prodTokenHash && raw.testTokenHash === raw.prodTokenHash
  );
  const publicKeysDuplicated = Boolean(
    hasTestPublicKey && hasProdPublicKey && testPublicKey === prodPublicKey
  );

  const activeTokenReady = mode === 'REAL' ? prodTokenValid : testTokenValid;
  const activeTokenMasked =
    mode === 'REAL'
      ? String(raw?.prodTokenMasked ?? '')
      : String(raw?.testTokenMasked ?? '');
  const activePublicKeyReady = mode === 'REAL' ? prodPublicKeyValid : testPublicKeyValid;
  const activePublicKeyMasked =
    mode === 'REAL'
      ? maskCredential(prodPublicKey)
      : maskCredential(testPublicKey);

  return {
    mode,
    hasTestToken,
    testTokenMasked: String(raw?.testTokenMasked ?? ''),
    testTokenValid,
    hasProdToken,
    prodTokenMasked: String(raw?.prodTokenMasked ?? ''),
    prodTokenValid,
    tokensDuplicated,
    hasTestPublicKey,
    testPublicKeyMasked: maskCredential(testPublicKey),
    testPublicKeyValid,
    hasProdPublicKey,
    prodPublicKeyMasked: maskCredential(prodPublicKey),
    prodPublicKeyValid,
    publicKeysDuplicated,
    activeTokenReady,
    activeTokenMasked,
    activePublicKeyReady,
    activePublicKeyMasked,
    activeEnvironmentLabel: mode === 'REAL' ? 'PRODUÇÃO' : 'TESTE',
    webhookUrl:
      typeof window !== 'undefined' ? window.location.origin : '',
  };
}

async function getStoredMpConfig(): Promise<Partial<StoredMpConfig>> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'mercadopago'));
    return snap.exists() ? (snap.data() as Partial<StoredMpConfig>) : {};
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, MP_SETTINGS_PATH);
  }
}

function resolveMercadoPagoApiUrls(path: string): string[] {
  const envOrigin = String(import.meta.env.VITE_BTM_BACKEND_ORIGIN ?? '')
    .trim()
    .replace(/\/+$/, '');
  const currentHost =
    typeof window !== 'undefined' ? (window.location.hostname || '').toLowerCase() : '';
  const currentOrigin =
    typeof window !== 'undefined' ? (window.location.origin || '').replace(/\/+$/, '') : '';
  const isStaticHost =
    currentHost === 'btmfood.com.br' ||
    currentHost === 'www.btmfood.com.br' ||
    currentHost.endsWith('.github.io') ||
    (typeof window !== 'undefined' && window.location.protocol === 'capacitor:');

  if (isStaticHost) {
    if (envOrigin) {
      return [`${envOrigin}${path}`];
    }
    throw new Error(
      'Este endereço (btmfood.com.br) é hospedagem estática e não tem backend configurado (VITE_BTM_BACKEND_ORIGIN ausente no deploy). Configure o endereço do servidor publicado no deploy ou acesse diretamente o endereço do servidor.'
    );
  }

  if (envOrigin && envOrigin.toLowerCase() !== currentOrigin.toLowerCase()) {
    return [path, `${envOrigin}${path}`];
  }
  return [path];
}

async function callServerMercadoPagoApi<T>(
  path: string,
  init: RequestInit = {},
  portalHeader?: 'ADM' | 'CLIENTE'
): Promise<T> {
  const user = auth.currentUser;
  if (!user && !path.startsWith('/api/mercadopago/public-config')) {
    throw new Error('Faça login novamente para acessar o Mercado Pago.');
  }
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (user) {
    const idToken = await user.getIdToken();
    headers.Authorization = `Bearer ${idToken}`;
  }
  if (portalHeader) {
    headers['x-btm-portal'] = portalHeader;
  }

  const candidateUrls = resolveMercadoPagoApiUrls(path);
  let lastErrorMsg = 'Erro ao comunicar com o servidor do Mercado Pago.';

  for (let i = 0; i < candidateUrls.length; i += 1) {
    const targetUrl = candidateUrls[i];
    const isCrossOrigin =
      targetUrl.startsWith('http://') || targetUrl.startsWith('https://');
    const res = await fetch(targetUrl, {
      ...init,
      credentials: isCrossOrigin ? 'omit' : 'include',
      headers: {
        ...headers,
        ...((init.headers as Record<string, string> | undefined) ?? {}),
      },
    });
    const contentType = String(res.headers.get('content-type') || '').toLowerCase();
    const isJson = contentType.includes('application/json');
    const data = isJson
      ? ((await res.json().catch(() => null)) as Record<string, unknown> | null)
      : null;

    if (res.ok && data !== null) {
      return data as T;
    }

    const canRetryNext =
      i + 1 < candidateUrls.length &&
      (res.status === 405 || res.status === 404 || !isJson);
    if (canRetryNext) {
      continue;
    }

    if (res.status === 405) {
      lastErrorMsg =
        'O servidor recusou a requisição (HTTP 405). Verifique se o app está apontando para o servidor backend publicado (VITE_BTM_BACKEND_ORIGIN) e não para hospedagem estática.';
    } else if (data && typeof data.error === 'string' && data.error.trim()) {
      lastErrorMsg = data.error.trim();
    } else {
      lastErrorMsg = `Erro HTTP ${res.status} ao comunicar com o servidor do Mercado Pago.`;
    }
    throw new Error(lastErrorMsg);
  }

  throw new Error(lastErrorMsg);
}

export async function getMercadoPagoPublicConfigFirestore(): Promise<MercadoPagoPublicConfig> {
  try {
    return await callServerMercadoPagoApi<MercadoPagoPublicConfig>(
      '/api/mercadopago/public-config',
      { method: 'GET' }
    );
  } catch (err: unknown) {
    const rawMsg =
      err instanceof Error
        ? err.message
        : typeof err === 'string'
        ? err
        : 'Falha ao consultar a configuração pública de cartão no servidor.';
    console.error('[BTMFood:mpPublicConfig] Falha ao carregar /api/mercadopago/public-config', err);
    return {
      mode: 'TESTE',
      publicKey: '',
      pixReady: false,
      cardReady: false,
      configError: rawMsg,
    };
  }
}

async function mirrorNonSecretMpSummaryToFirestore(
  summary: MercadoPagoConfigSummary,
  body: Record<string, unknown>
): Promise<void> {
  try {
    const current = await getStoredMpConfig().catch(() => ({} as Partial<StoredMpConfig>));
    const next: Partial<StoredMpConfig> = {
      ...current,
      mode: summary.mode,
      hasTestToken: summary.hasTestToken,
      testTokenMasked: summary.testTokenMasked,
      testTokenValid: summary.testTokenValid,
      hasProdToken: summary.hasProdToken,
      prodTokenMasked: summary.prodTokenMasked,
      prodTokenValid: summary.prodTokenValid,
      updatedAt: nowIso(),
    };
    if (body.clearTestPublicKey) {
      next.testPublicKey = '';
    } else if (typeof body.testPublicKey === 'string' && body.testPublicKey.trim()) {
      next.testPublicKey = body.testPublicKey.trim();
    }
    if (body.clearProdPublicKey) {
      next.prodPublicKey = '';
    } else if (typeof body.prodPublicKey === 'string' && body.prodPublicKey.trim()) {
      next.prodPublicKey = body.prodPublicKey.trim();
    }
    await putDoc('settings', 'mercadopago', next as Record<string, unknown>);
  } catch {
    // Espelho não-sensível no Firestore é opcional; a fonte da verdade fica no servidor.
  }
}

// ==========================================
// ORDER PAYMENTS & WALLET RECHARGES HELPERS
// ==========================================
interface WalletRechargeRecord {
  id: string;
  clienteId: number;
  valor: number;
  metodo: 'PIX' | 'CARTAO';
  modo?: MercadoPagoMode;
  status: 'PENDENTE' | 'APROVADO' | 'RECUSADO' | 'CANCELADO';
  mpPaymentId?: string;
  mpStatus?: string;
  qrCode?: string;
  qrCodeBase64?: string;
  ticketUrl?: string;
  receiverName?: string;
  criadoEm: string;
  aprovadoEm?: string | null;
}

async function readJsonConfigArray<T>(chave: string): Promise<T[]> {
  try {
    const snap = await getDoc(doc(db, 'configuracoes', sanitizeConfigDocId(chave)));
    if (!snap.exists()) return [];
    const val = String((snap.data() as Record<string, unknown>).valor ?? '');
    if (!val) return [];
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

async function saveJsonConfigArray(chave: string, arr: unknown[]): Promise<void> {
  const payloadArr =
    chave === ORDER_MP_PAYMENTS_CONFIG_KEY
      ? compactOrderMpPaymentsForStorage(
          arr as Array<{ status?: string; qrCodeBase64?: string }>
        )
      : arr;
  await upsertConfiguracoesFirestore([{ chave, valor: JSON.stringify(payloadArr) }]);
}

function generateGiftCode9(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 9; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function csvEscape(v: unknown): string {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  if (/[",;]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

// ==========================================
// CALLER AUTHORIZATION & PRICE VERIFICATION
// ==========================================
interface CallerAuthContext {
  authenticated: boolean;
  uid: string;
  email: string;
  isMainAdmin: boolean;
  isAdm: boolean;
  ownedLojaIds: Set<number>;
  colaboradorLojaId: number | null;
  colaboradorPermissoes: LojaColaboradorPermissoes | null;
  ownedEntregadorIds: Set<number>;
  ownedClienteIds: Set<number>;
}

let cachedCallerAuth: {
  key: string;
  expiresAt: number;
  ctx: CallerAuthContext;
} | null = null;

function normAuthEmail(value: unknown): string {
  return String(value ?? '').trim().toLowerCase();
}

function matchesCallerIdentity(
  docData: { email?: string; authEmail?: string; uid?: string; authUid?: string; id_dono?: string },
  uid: string,
  email: string
): boolean {
  const dono = String(docData.id_dono || '').trim();
  if (
    uid &&
    (String(docData.uid || '').trim() === uid ||
      String(docData.authUid || '').trim() === uid ||
      dono === uid)
  ) {
    return true;
  }
  if (email) {
    const e1 = normAuthEmail(docData.email);
    const e2 = normAuthEmail(docData.authEmail);
    const e3 = normAuthEmail(dono);
    if ((e1 && e1 === email) || (e2 && e2 === email) || (e3 && e3 === email)) return true;
  }
  return false;
}

async function resolveCallerAuthContext(forceRefresh = false): Promise<CallerAuthContext> {
  const fbUser = auth.currentUser;
  const uid = String(fbUser?.uid || '').trim();
  const email = normAuthEmail(fbUser?.email);

  if (!uid && !email) {
    return {
      authenticated: false,
      uid: '',
      email: '',
      isMainAdmin: false,
      isAdm: false,
      ownedLojaIds: new Set<number>(),
      colaboradorLojaId: null,
      colaboradorPermissoes: null,
      ownedEntregadorIds: new Set<number>(),
      ownedClienteIds: new Set<number>(),
    };
  }

  const isColabSessionEmail = isLojaColaboradorAuthEmail(email);
  const cacheKey = `${uid}:${email}`;
  if (
    !forceRefresh &&
    !isColabSessionEmail &&
    cachedCallerAuth &&
    cachedCallerAuth.key === cacheKey &&
    cachedCallerAuth.expiresAt > Date.now()
  ) {
    return cachedCallerAuth.ctx;
  }

  const isMainAdmin = await isRegisteredAdmInFirestore(uid, email).catch(() => false);

  const [socios, colaboradores, lojas, entregadores, clientes] =
    await Promise.all([
      isMainAdmin
        ? listCollection<Socio>('socios', 200).catch(() => [] as Socio[])
        : email
        ? getDocs(query(collection(db, 'socios'), where('email', '==', email), limit(5)))
            .then((s) =>
              s.docs
                .filter((d) => !isSentinelData(d.id, d.data()))
                .map((d) => ({ ...d.data(), id: d.data().id ?? (Number(d.id) || d.id) }) as Socio)
            )
            .catch(() => [] as Socio[])
        : Promise.resolve([] as Socio[]),
      isMainAdmin
        ? listCollection<Colaborador>('colaboradores', 200).catch(() => [] as Colaborador[])
        : email
        ? getDocs(query(collection(db, 'colaboradores'), where('email', '==', email), limit(5)))
            .then((s) =>
              s.docs
                .filter((d) => !isSentinelData(d.id, d.data()))
                .map(
                  (d) =>
                    ({ ...d.data(), id: d.data().id ?? (Number(d.id) || d.id) }) as Colaborador
                )
            )
            .catch(() => [] as Colaborador[])
        : Promise.resolve([] as Colaborador[]),
      listCollection<Loja & { uid?: string; authUid?: string; authEmail?: string }>('lojas', 300).catch(
        () => [] as Array<Loja & { uid?: string; authUid?: string; authEmail?: string }>
      ),
      listCollection<Entregador & { uid?: string; authUid?: string; authEmail?: string }>(
        'entregadores',
        300
      ).catch(
        () => [] as Array<Entregador & { uid?: string; authUid?: string; authEmail?: string }>
      ),
      isMainAdmin
        ? listCollection<Cliente & { uid?: string; authUid?: string; authEmail?: string }>(
            'clientes',
            500
          ).catch(
            () => [] as Array<Cliente & { uid?: string; authUid?: string; authEmail?: string }>
          )
        : Promise.all([
            uid
              ? getDocs(query(collection(db, 'clientes'), where('uid', '==', uid), limit(5))).catch(
                  () => null
                )
              : Promise.resolve(null),
            uid
              ? getDocs(
                  query(collection(db, 'clientes'), where('authUid', '==', uid), limit(5))
                ).catch(() => null)
              : Promise.resolve(null),
            email
              ? getDocs(
                  query(collection(db, 'clientes'), where('email', '==', email), limit(5))
                ).catch(() => null)
              : Promise.resolve(null),
            email
              ? getDocs(
                  query(collection(db, 'clientes'), where('authEmail', '==', email), limit(5))
                ).catch(() => null)
              : Promise.resolve(null),
          ]).then((snaps) => {
            const byDoc = new Map<string, Cliente & { uid?: string; authUid?: string; authEmail?: string }>();
            for (const snap of snaps) {
              if (!snap) continue;
              for (const d of snap.docs) {
                if (isSentinelData(d.id, d.data())) continue;
                const raw = d.data();
                const numericDocId = Number(d.id);
                const id =
                  typeof raw.id === 'number' && Number.isFinite(raw.id)
                    ? raw.id
                    : Number.isInteger(numericDocId) && numericDocId > 0
                    ? numericDocId
                    : d.id;
                byDoc.set(
                  d.id,
                  { ...raw, id } as Cliente & { uid?: string; authUid?: string; authEmail?: string }
                );
              }
            }
            return Array.from(byDoc.values());
          }),
    ]);

  const isSocio = socios.some(
    (s) => s.ativo !== false && email && normAuthEmail(s.email) === email
  );
  const isColaborador = colaboradores.some(
    (c) => c.ativo !== false && email && normAuthEmail(c.email) === email
  );

  const ownedLojaIds = new Set<number>();
  for (const l of lojas) {
    if (matchesCallerIdentity(l, uid, email)) ownedLojaIds.add(Number(l.id));
  }
  let colaboradorLojaId: number | null = null;
  let colaboradorPermissoes: LojaColaboradorPermissoes | null = null;
  let colabAuthReadFailed = false;
  if (uid && isColabSessionEmail) {
    try {
      const colabAuthSnap = await getDoc(doc(db, 'loja_colaborador_auth', uid));
      if (colabAuthSnap.exists()) {
        const colabAuthData = colabAuthSnap.data() as {
          lojaId?: number;
          ativo?: boolean;
          permissoes?: Partial<Record<string, unknown>>;
        };
        const cid = Number(colabAuthData.lojaId);
        if (colabAuthData.ativo === true && Number.isFinite(cid) && cid > 0) {
          colaboradorLojaId = cid;
          colaboradorPermissoes = normalizeLojaColaboradorPermissoes(
            colabAuthData.permissoes
          );
        }
      }
    } catch (err) {
      colabAuthReadFailed = true;
      console.error(
        'Erro ao verificar vínculo do colaborador (loja_colaborador_auth):',
        JSON.stringify({ uid, email, error: err instanceof Error ? err.message : String(err) })
      );
      colaboradorLojaId = null;
      colaboradorPermissoes = null;
    }
  }
  const ownedEntregadorIds = new Set<number>();
  for (const e of entregadores) {
    if (matchesCallerIdentity(e, uid, email)) ownedEntregadorIds.add(Number(e.id));
  }
  const ownedClienteIds = new Set<number>();
  for (const c of clientes) {
    if (matchesCallerIdentity(c, uid, email)) ownedClienteIds.add(Number(c.id));
  }

  const ctx: CallerAuthContext = {
    authenticated: true,
    uid,
    email,
    isMainAdmin,
    isAdm: isMainAdmin || isSocio || isColaborador,
    ownedLojaIds,
    colaboradorLojaId,
    colaboradorPermissoes,
    ownedEntregadorIds,
    ownedClienteIds,
  };

  if (!colabAuthReadFailed && !isColabSessionEmail) {
    cachedCallerAuth = {
      key: cacheKey,
      expiresAt: Date.now() + 8000,
      ctx,
    };
  }
  return ctx;
}

function assertColabPerm(
  caller: CallerAuthContext,
  perm: LojaColaboradorPermissaoKey,
  errorMsg: string
): void {
  if (caller.isAdm || !caller.colaboradorLojaId) return;
  const perms = normalizeLojaColaboradorPermissoes(caller.colaboradorPermissoes);
  if (!perms[perm]) {
    throw new Error(errorMsg);
  }
}

async function requireAdmCaller(
  errorMsg = 'Acesso negado: esta operação é exclusiva da equipe ADM.'
): Promise<CallerAuthContext> {
  const ctx = await resolveCallerAuthContext();
  if (!ctx.authenticated || !ctx.isAdm) {
    throw new Error(errorMsg);
  }
  return ctx;
}

function normalizeMenuItemName(value: unknown): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

/**
 * Recalcula e valida preços dos itens do pedido diretamente contra o cardápio oficial da loja no Firestore,
 * impedindo adulteração de preço ou quantidade negativa pelo navegador.
 */
export function reconcileOrderItemsWithStoreMenu(
  rawItens: OrderItem[],
  loja: Loja | null | undefined
): OrderItem[] {
  const menu = Array.isArray(loja?.cardapio) ? loja.cardapio : [];
  const sanitized: OrderItem[] = [];

  for (const raw of rawItens) {
    const qtd = Math.min(99, Math.max(0, Math.floor(Number(raw?.qtd) || 0)));
    if (qtd <= 0) continue;
    const rawName = String(raw?.nome ?? '').trim().slice(0, 140);
    if (!rawName) continue;

    const normRawName = normalizeMenuItemName(rawName);
    const matched = menu.find((m) => {
      const normMenu = normalizeMenuItemName(m.nome);
      if (!normMenu) return false;
      return (
        normMenu === normRawName ||
        normRawName.startsWith(`${normMenu} (`) ||
        normRawName.startsWith(`${normMenu} -`)
      );
    });

    let safePreco = Math.max(0, Number(raw?.preco) || 0);
    let safePesoKg =
      raw?.pesoKg !== undefined && Number.isFinite(Number(raw.pesoKg))
        ? Math.max(0, Number(raw.pesoKg))
        : undefined;

    if (matched) {
      const basePreco = Math.max(0, Number(matched.preco) || 0);
      if (matched.pesoKg !== undefined && Number.isFinite(Number(matched.pesoKg))) {
        safePesoKg = Math.max(0, Number(matched.pesoKg));
      }
      if (
        matched.modoMontagem === 'CLIENTE_MONTA' &&
        Array.isArray(matched.opcoesMontagem) &&
        matched.opcoesMontagem.length > 0
      ) {
        const escolhaNorm = normalizeMenuItemName(raw?.montagemEscolha || rawName);
        let extrasTotal = 0;
        for (const opt of matched.opcoesMontagem) {
          const optNameNorm = normalizeMenuItemName(opt.nome);
          if (optNameNorm && escolhaNorm.includes(optNameNorm)) {
            extrasTotal += Math.max(0, Number(opt.precoAdicional ?? 0) || 0);
          }
        }
        const computedCustom = Math.round((basePreco + extrasTotal) * 100) / 100;
        safePreco = Math.max(basePreco, computedCustom);
      } else {
        safePreco = Math.round(basePreco * 100) / 100;
      }
    } else if (menu.length > 0) {
      throw new Error(
        `Item "${rawName}" não encontrado no cardápio atual da loja. Atualize o carrinho e tente novamente.`
      );
    } else {
      safePreco = Math.round(safePreco * 100) / 100;
    }

    sanitized.push({
      nome: rawName,
      qtd,
      preco: safePreco,
      ...(safePesoKg !== undefined ? { pesoKg: safePesoKg } : {}),
      ...(raw?.montagemEscolha
        ? { montagemEscolha: String(raw.montagemEscolha).trim().slice(0, 260) }
        : {}),
    });
  }

  return sanitized;
}

// ==========================================
// MAIN CLIENT-SIDE FIRESTORE ROUTER
// Zero fetch('/api/*') — 100% browser Firestore + Firebase Auth
// ==========================================
export async function executeFirestoreApi<T = unknown>(
  rawUrl: string,
  options: RequestInit = {}
): Promise<T> {
  const method = String(options.method || 'GET').toUpperCase();
  const parsedUrl = new URL(
    rawUrl,
    typeof window !== 'undefined' ? window.location.origin : 'https://btmfood.local'
  );
  const pathname = parsedUrl.pathname.replace(/\/+$/, '');
  const body = parseJsonBody(options.body);

  // Proteção central: rotas administrativas `/api/adm/*` exigem perfil ADM autenticado
  // (exceto status booleano da senha e extrato do próprio cliente verificado na rota específica)
  if (
    pathname.startsWith('/api/adm/') &&
    pathname !== '/api/adm/password-status' &&
    !pathname.startsWith('/api/adm/atendimentos/extrato-cliente/')
  ) {
    await requireAdmCaller();
  }

  // ------------------------------------------
  // 1. AUTH & VERIFICATION HELPERS
  // ------------------------------------------
  if (pathname === '/api/auth/status' && method === 'GET') {
    const fbUser = auth.currentUser;
    if (!fbUser) {
      return {
        uid: '',
        email: null,
        emailVerificado: false,
        portal: null,
        smtpConfigured: false,
        customSession: null,
      } as T;
    }
    return {
      uid: fbUser.uid,
      email: fbUser.email,
      emailVerificado: true,
      portal: null,
      smtpConfigured: false,
      customSession: null,
    } as T;
  }

  if (
    (pathname === '/api/auth/send-verification' ||
      pathname === '/api/auth/portal-resend-otp') &&
    method === 'POST'
  ) {
    if (!auth.currentUser) {
      throw new Error(
        'Sessão expirada. Faça login novamente para enviar o link de verificação pelo Firebase.'
      );
    }
    const sendRes = await sendFirebaseEmailVerificationLink(auth.currentUser);
    if (!sendRes.ok) {
      throw new Error(sendRes.error);
    }
    return { ok: true, sent: true } as T;
  }

  if (
    (pathname === '/api/auth/verify-code' ||
      pathname === '/api/auth/portal-verify-email') &&
    method === 'POST'
  ) {
    if (!auth.currentUser) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    const rawCode = String(body.code ?? '').trim();
    if (rawCode && rawCode.length > 6) {
      try {
        await applyActionCode(auth, rawCode);
      } catch (err: unknown) {
        throw new Error(formatFirebaseAuthError(err, 'applyActionCode'));
      }
    }
    await auth.currentUser.reload();
    if (!auth.currentUser.emailVerified) {
      throw new Error(
        'Seu e-mail ainda não foi confirmado no Firebase. Verifique seu e-mail e clique no link para confirmar.'
      );
    }
    return { ok: true, verified: true } as T;
  }

  if (pathname === '/api/auth/change-password' && method === 'POST') {
    const fbUser = auth.currentUser;
    if (!fbUser || !fbUser.email) {
      throw new Error('Faça login novamente para alterar a senha.');
    }
    const newPassword = String(body.newPassword ?? '');
    const currentPassword = String(body.currentPassword ?? '');
    const pwdErr = validateStrongPassword(newPassword);
    if (pwdErr) throw new Error(pwdErr);

    const emailNorm = fbUser.email.trim().toLowerCase();
    const newHash = await hashPasswordForHistory(emailNorm, newPassword);
    const reused = await isPasswordReusedInHistory({
      uid: fbUser.uid,
      email: emailNorm,
      passwordHash: newHash,
    });
    if (reused) {
      throw new Error(PASSWORD_REUSED_ERROR);
    }

    if (currentPassword) {
      const cred = EmailAuthProvider.credential(emailNorm, currentPassword);
      await reauthenticateWithCredential(fbUser, cred);
    }
    await updatePassword(fbUser, newPassword);
    await savePasswordHashToFirestore(fbUser.uid, emailNorm, newHash);
    await setUserPasswordResetRequiredFirestore(fbUser.uid, emailNorm, false);
    return { ok: true } as T;
  }

  if (pathname === '/api/auth/verify-password' && method === 'POST') {
    const fbUser = auth.currentUser;
    if (!fbUser || !fbUser.email) {
      throw new Error('Sessão expirada. Faça login novamente para confirmar sua senha.');
    }
    const currentPassword = String(body.currentPassword ?? '');
    if (!currentPassword.trim()) {
      throw new Error('Digite a senha de login da loja.');
    }
    const emailNorm = fbUser.email.trim().toLowerCase();
    try {
      const cred = EmailAuthProvider.credential(emailNorm, currentPassword);
      await reauthenticateWithCredential(fbUser, cred);
    } catch (err: unknown) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      if (code === 'auth/too-many-requests') {
        throw new Error(
          'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.'
        );
      }
      throw new Error('Senha de login incorreta. Tente novamente.');
    }
    return { ok: true, verified: true } as T;
  }

  // ------------------------------------------
  // 1B. PIN DE 4 DÍGITOS DO DONO PARA TROCAR DE LOJA
  // ------------------------------------------
  if (pathname === '/api/loja/pin-status' && method === 'GET') {
    const fbUser = auth.currentUser;
    if (!fbUser) {
      return { hasPin: false } as T;
    }
    const snap = await getDoc(doc(db, 'users', fbUser.uid));
    const data = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    const hasPin = Boolean(
      data &&
        typeof data.switchStorePinHash === 'string' &&
        data.switchStorePinHash.trim().length > 0
    );
    return { hasPin } as T;
  }

  if (pathname === '/api/loja/pin' && method === 'POST') {
    const fbUser = auth.currentUser;
    if (!fbUser || !fbUser.email) {
      throw new Error('Faça login novamente para salvar seu PIN.');
    }
    const pin = String(body.pin ?? '').replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(pin)) {
      throw new Error('Informe um PIN válido de exatamente 4 números.');
    }
    const emailNorm = fbUser.email.trim().toLowerCase();
    const userDocRef = doc(db, 'users', fbUser.uid);
    const snap = await getDoc(userDocRef);
    const existingData = snap.exists()
      ? (snap.data() as Record<string, unknown>)
      : null;
    const alreadyHasPin = Boolean(
      existingData &&
        typeof existingData.switchStorePinHash === 'string' &&
        existingData.switchStorePinHash.trim().length > 0
    );
    const currentPassword = String(body.currentPassword ?? '');
    if (alreadyHasPin) {
      if (!currentPassword.trim()) {
        throw new Error(
          'Informe sua senha de login para alterar o PIN de 4 dígitos.'
        );
      }
      try {
        const cred = EmailAuthProvider.credential(emailNorm, currentPassword);
        await reauthenticateWithCredential(fbUser, cred);
      } catch {
        throw new Error(
          'Senha de login incorreta. Informe sua senha de login para alterar o PIN.'
        );
      }
    }
    const pinHash = await hashPasswordForHistory(
      `store-switch-pin:${fbUser.uid}`,
      pin
    );
    await setDoc(
      userDocRef,
      {
        email: emailNorm,
        switchStorePinHash: pinHash,
        hasSwitchStorePin: true,
        switchStorePinUpdatedAt: nowIso(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return { ok: true, hasPin: true } as T;
  }

  if (pathname === '/api/loja/pin/verify' && method === 'POST') {
    const fbUser = auth.currentUser;
    if (!fbUser) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    const pin = String(body.pin ?? '').replace(/\D/g, '').trim();
    const snap = await getDoc(doc(db, 'users', fbUser.uid));
    const data = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    const storedHash =
      data && typeof data.switchStorePinHash === 'string'
        ? data.switchStorePinHash.trim()
        : '';
    if (!storedHash) {
      return { ok: true, hasPin: false } as T;
    }
    if (!/^\d{4}$/.test(pin)) {
      throw new Error(
        'PIN incorreto, tente novamente, ou trocar em configurações com senha de login'
      );
    }
    const attemptHash = await hashPasswordForHistory(
      `store-switch-pin:${fbUser.uid}`,
      pin
    );
    if (attemptHash !== storedHash) {
      throw new Error(
        'PIN incorreto, tente novamente, ou trocar em configurações com senha de login'
      );
    }
    return { ok: true, verified: true, hasPin: true } as T;
  }

  // ------------------------------------------
  // 1C. PIN DE 4 DÍGITOS POR LOJA (PROTEÇÃO DE FUNÇÕES DA LOJA)
  // ------------------------------------------
  const lojaPinStatusMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin-status$/);
  if (lojaPinStatusMatch && method === 'GET') {
    const lojaIdStr = decodeURIComponent(lojaPinStatusMatch[1]).trim();
    const lojaIdNum = Number(lojaIdStr);
    const lojaFound = Number.isFinite(lojaIdNum)
      ? await findDocById<Loja>('lojas', lojaIdNum)
      : null;
    if (!lojaFound) {
      throw new Error('Loja não encontrada.');
    }
    const callerPinStatus = await resolveCallerAuthContext();
    if (
      !callerPinStatus.authenticated ||
      (!callerPinStatus.isAdm && !callerPinStatus.ownedLojaIds.has(lojaFound.data.id))
    ) {
      throw new Error('Acesso negado ao PIN desta loja.');
    }
    const pinDocId = String(lojaFound.data.id);
    const pinSnap = await getDoc(doc(db, 'loja_pins', pinDocId));
    const pinData = pinSnap.exists()
      ? (pinSnap.data() as {
          pinHash?: string;
          failedAttempts?: number;
          lockedUntil?: string | null;
        })
      : null;
    const hasPin = Boolean(pinData?.pinHash && String(pinData.pinHash).trim().length > 0);
    const nowMs = Date.now();
    const lockedUntilIso = pinData?.lockedUntil ? String(pinData.lockedUntil) : null;
    const lockedUntilMs = lockedUntilIso ? Date.parse(lockedUntilIso) : NaN;
    const isLocked = Number.isFinite(lockedUntilMs) && lockedUntilMs > nowMs;
    const remainingLockMs = isLocked ? Math.max(0, lockedUntilMs - nowMs) : 0;
    const failedAttempts = isLocked
      ? Math.max(3, Number(pinData?.failedAttempts ?? 3))
      : lockedUntilIso && Number.isFinite(lockedUntilMs) && lockedUntilMs <= nowMs
      ? 0
      : Math.max(0, Number(pinData?.failedAttempts ?? 0));
    return {
      hasPin,
      failedAttempts,
      locked: isLocked,
      lockedUntil: isLocked ? lockedUntilIso : null,
      remainingLockMs,
    } as T;
  }

  const lojaPinCreateMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin\/create$/);
  if (lojaPinCreateMatch && method === 'POST') {
    const lojaIdStr = decodeURIComponent(lojaPinCreateMatch[1]).trim();
    const lojaIdNum = Number(lojaIdStr);
    const lojaFound = Number.isFinite(lojaIdNum)
      ? await findDocById<Loja>('lojas', lojaIdNum)
      : null;
    if (!lojaFound) {
      throw new Error('Loja não encontrada.');
    }
    const callerPinCreate = await resolveCallerAuthContext();
    if (
      !callerPinCreate.authenticated ||
      (!callerPinCreate.isAdm && !callerPinCreate.ownedLojaIds.has(lojaFound.data.id))
    ) {
      throw new Error('Acesso negado: apenas o dono da loja pode cadastrar o PIN.');
    }
    const pin = String(body.pin ?? '').replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(pin)) {
      throw new Error('Informe um PIN válido de exatamente 4 números.');
    }
    const pinDocId = String(lojaFound.data.id);
    const pinRef = doc(db, 'loja_pins', pinDocId);
    const existingSnap = await getDoc(pinRef);
    const existingHash = existingSnap.exists()
      ? String((existingSnap.data() as { pinHash?: string }).pinHash ?? '').trim()
      : '';
    if (existingHash) {
      throw new Error('Esta loja já possui um PIN cadastrado. Use "Trocar PIN da Loja" no Perfil.');
    }
    const pinHash = await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, pin);
    const ts = nowIso();
    await setDoc(
      pinRef,
      {
        lojaId: lojaFound.data.id,
        pinHash,
        failedAttempts: 0,
        lockedUntil: null,
        createdAt: ts,
        updatedAt: ts,
      },
      { merge: true }
    );
    await putDoc('lojas', lojaFound.docId, {
      hasLojaPin: true,
      lojaPinUpdatedAt: ts,
    });
    return { ok: true, hasPin: true } as T;
  }

  const lojaPinVerifyMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin\/verify$/);
  if (lojaPinVerifyMatch && method === 'POST') {
    const lojaIdStr = decodeURIComponent(lojaPinVerifyMatch[1]).trim();
    const lojaIdNum = Number(lojaIdStr);
    const lojaFound = Number.isFinite(lojaIdNum)
      ? await findDocById<Loja>('lojas', lojaIdNum)
      : null;
    if (!lojaFound) {
      throw new Error('Loja não encontrada.');
    }
    const callerPinVerify = await resolveCallerAuthContext();
    if (
      !callerPinVerify.authenticated ||
      (!callerPinVerify.isAdm && !callerPinVerify.ownedLojaIds.has(lojaFound.data.id))
    ) {
      throw new Error('Acesso negado ao PIN desta loja.');
    }
    const pinDocId = String(lojaFound.data.id);
    const pinRef = doc(db, 'loja_pins', pinDocId);
    const pinSnap = await getDoc(pinRef);
    const pinData = pinSnap.exists()
      ? (pinSnap.data() as {
          pinHash?: string;
          failedAttempts?: number;
          lockedUntil?: string | null;
        })
      : null;
    const storedHash = pinData?.pinHash ? String(pinData.pinHash).trim() : '';
    if (!storedHash) {
      return { ok: false, verified: false, hasPin: false, needsSetup: true } as T;
    }

    const nowMs = Date.now();
    const prevLockedUntilIso = pinData?.lockedUntil ? String(pinData.lockedUntil) : null;
    const prevLockedUntilMs = prevLockedUntilIso ? Date.parse(prevLockedUntilIso) : NaN;
    if (Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs > nowMs) {
      return {
        ok: false,
        verified: false,
        locked: true,
        lockedUntil: prevLockedUntilIso,
        remainingLockMs: Math.max(0, prevLockedUntilMs - nowMs),
        attemptsLeft: 0,
        error: 'PIN incorreto, tente novamente',
      } as T;
    }

    const pin = String(body.pin ?? '').replace(/\D/g, '').trim();
    const rawPairs = Array.isArray(body.digitPairs) ? body.digitPairs : null;
    let verifiedMatch = false;
    if (/^\d{4}$/.test(pin)) {
      const candidateHash = await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, pin);
      verifiedMatch = candidateHash === storedHash;
    } else if (
      rawPairs &&
      rawPairs.length === 4 &&
      rawPairs.every((p: unknown) => typeof p === 'string' && /^\d{2}$/.test(p))
    ) {
      const pairs = rawPairs as string[];
      outerLoop: for (const d0 of pairs[0]) {
        for (const d1 of pairs[1]) {
          for (const d2 of pairs[2]) {
            for (const d3 of pairs[3]) {
              const candidate = `${d0}${d1}${d2}${d3}`;
              const candidateHash = await hashPasswordForHistory(
                `loja-panel-pin:${pinDocId}`,
                candidate
              );
              if (candidateHash === storedHash) {
                verifiedMatch = true;
                break outerLoop;
              }
            }
          }
        }
      }
    }

    if (verifiedMatch) {
      await setDoc(
        pinRef,
        {
          failedAttempts: 0,
          lockedUntil: null,
          lastVerifiedAt: nowIso(),
        },
        { merge: true }
      );
      return {
        ok: true,
        verified: true,
        locked: false,
        lockedUntil: null,
        remainingLockMs: 0,
        attemptsLeft: 3,
      } as T;
    }

    const baseAttempts =
      prevLockedUntilIso && Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs <= nowMs
        ? 0
        : Math.max(0, Number(pinData?.failedAttempts ?? 0));
    const nextAttempts = baseAttempts + 1;
    const LOCKOUT_MS = 5 * 60 * 1000;
    const lockedNow = nextAttempts >= 3;
    const nextLockedUntil = lockedNow ? new Date(nowMs + LOCKOUT_MS).toISOString() : null;

    await setDoc(
      pinRef,
      {
        failedAttempts: nextAttempts,
        lockedUntil: nextLockedUntil,
        updatedAt: nowIso(),
      },
      { merge: true }
    );

    return {
      ok: false,
      verified: false,
      locked: lockedNow,
      lockedUntil: nextLockedUntil,
      remainingLockMs: lockedNow ? LOCKOUT_MS : 0,
      attemptsLeft: Math.max(0, 3 - nextAttempts),
      error: 'PIN incorreto, tente novamente',
    } as T;
  }

  const lojaPinChangeMatch = pathname.match(/^\/api\/lojas\/([^/]+)\/pin\/change$/);
  if (lojaPinChangeMatch && method === 'POST') {
    const lojaIdStr = decodeURIComponent(lojaPinChangeMatch[1]).trim();
    const lojaIdNum = Number(lojaIdStr);
    const lojaFound = Number.isFinite(lojaIdNum)
      ? await findDocById<Loja>('lojas', lojaIdNum)
      : null;
    if (!lojaFound) {
      throw new Error('Loja não encontrada.');
    }
    const callerPinChange = await resolveCallerAuthContext();
    if (
      !callerPinChange.authenticated ||
      (!callerPinChange.isAdm && !callerPinChange.ownedLojaIds.has(lojaFound.data.id))
    ) {
      throw new Error('Acesso negado: apenas o dono da loja pode alterar o PIN.');
    }
    const currentPin = String(body.currentPin ?? '').replace(/\D/g, '').trim();
    const newPin = String(body.newPin ?? '').replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(newPin)) {
      throw new Error('O novo PIN deve ter exatamente 4 números.');
    }
    const pinDocId = String(lojaFound.data.id);
    const pinRef = doc(db, 'loja_pins', pinDocId);
    const pinSnap = await getDoc(pinRef);
    const pinData = pinSnap.exists()
      ? (pinSnap.data() as {
          pinHash?: string;
          failedAttempts?: number;
          lockedUntil?: string | null;
        })
      : null;
    const storedHash = pinData?.pinHash ? String(pinData.pinHash).trim() : '';
    const nowMs = Date.now();
    const prevLockedUntilIso = pinData?.lockedUntil ? String(pinData.lockedUntil) : null;
    const prevLockedUntilMs = prevLockedUntilIso ? Date.parse(prevLockedUntilIso) : NaN;

    if (Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs > nowMs) {
      return {
        ok: false,
        locked: true,
        lockedUntil: prevLockedUntilIso,
        remainingLockMs: Math.max(0, prevLockedUntilMs - nowMs),
        attemptsLeft: 0,
        error: 'PIN incorreto, tente novamente',
      } as T;
    }

    if (storedHash) {
      let currentValid = false;
      const rawCurrentPairs = Array.isArray(body.currentPinPairs)
        ? body.currentPinPairs
        : null;
      if (/^\d{4}$/.test(currentPin)) {
        const currentHash = await hashPasswordForHistory(
          `loja-panel-pin:${pinDocId}`,
          currentPin
        );
        currentValid = currentHash === storedHash;
      } else if (
        rawCurrentPairs &&
        rawCurrentPairs.length === 4 &&
        rawCurrentPairs.every(
          (p: unknown) => typeof p === 'string' && /^\d{2}$/.test(p)
        )
      ) {
        const pairs = rawCurrentPairs as string[];
        outerChangeLoop: for (const d0 of pairs[0]) {
          for (const d1 of pairs[1]) {
            for (const d2 of pairs[2]) {
              for (const d3 of pairs[3]) {
                const candidate = `${d0}${d1}${d2}${d3}`;
                const candidateHash = await hashPasswordForHistory(
                  `loja-panel-pin:${pinDocId}`,
                  candidate
                );
                if (candidateHash === storedHash) {
                  currentValid = true;
                  break outerChangeLoop;
                }
              }
            }
          }
        }
      }
      if (!currentValid) {
        const baseAttempts =
          prevLockedUntilIso && Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs <= nowMs
            ? 0
            : Math.max(0, Number(pinData?.failedAttempts ?? 0));
        const nextAttempts = baseAttempts + 1;
        const LOCKOUT_MS = 5 * 60 * 1000;
        const lockedNow = nextAttempts >= 3;
        const nextLockedUntil = lockedNow ? new Date(nowMs + LOCKOUT_MS).toISOString() : null;
        await setDoc(
          pinRef,
          {
            failedAttempts: nextAttempts,
            lockedUntil: nextLockedUntil,
            updatedAt: nowIso(),
          },
          { merge: true }
        );
        return {
          ok: false,
          locked: lockedNow,
          lockedUntil: nextLockedUntil,
          remainingLockMs: lockedNow ? LOCKOUT_MS : 0,
          attemptsLeft: Math.max(0, 3 - nextAttempts),
          error: 'PIN incorreto, tente novamente',
        } as T;
      }
    }

    const nextHash = await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, newPin);
    const ts = nowIso();
    await setDoc(
      pinRef,
      {
        lojaId: lojaFound.data.id,
        pinHash: nextHash,
        failedAttempts: 0,
        lockedUntil: null,
        updatedAt: ts,
      },
      { merge: true }
    );
    await putDoc('lojas', lojaFound.docId, {
      hasLojaPin: true,
      lojaPinUpdatedAt: ts,
    });
    return { ok: true, hasPin: true } as T;
  }

  const lojaPinResetWithPasswordMatch = pathname.match(
    /^\/api\/lojas\/([^/]+)\/pin\/reset-with-password$/
  );
  if (lojaPinResetWithPasswordMatch && method === 'POST') {
    const lojaIdStr = decodeURIComponent(lojaPinResetWithPasswordMatch[1]).trim();
    const lojaIdNum = Number(lojaIdStr);
    const lojaFound = Number.isFinite(lojaIdNum)
      ? await findDocById<Loja>('lojas', lojaIdNum)
      : null;
    if (!lojaFound) {
      throw new Error('Loja não encontrada.');
    }
    const callerPinReset = await resolveCallerAuthContext();
    if (
      !callerPinReset.authenticated ||
      (!callerPinReset.isAdm && !callerPinReset.ownedLojaIds.has(lojaFound.data.id))
    ) {
      throw new Error('Acesso negado: apenas o dono da loja pode redefinir o PIN.');
    }
    const fbUser = auth.currentUser;
    if (!fbUser || !fbUser.email) {
      throw new Error('Sessão expirada. Faça login novamente para redefinir o PIN.');
    }
    const currentPassword = String(body.currentPassword ?? '');
    if (!currentPassword.trim()) {
      throw new Error('Informe a senha de login da loja para redefinir o PIN.');
    }
    const newPin = String(body.newPin ?? '').replace(/\D/g, '').trim();
    if (!/^\d{4}$/.test(newPin)) {
      throw new Error('O novo PIN deve ter exatamente 4 números.');
    }
    const emailNorm = fbUser.email.trim().toLowerCase();
    try {
      const cred = EmailAuthProvider.credential(emailNorm, currentPassword);
      await reauthenticateWithCredential(fbUser, cred);
    } catch (err: unknown) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code?: unknown }).code ?? '')
          : '';
      if (code === 'auth/too-many-requests') {
        throw new Error(
          'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.'
        );
      }
      throw new Error(
        'Senha de login incorreta. Não foi possível redefinir o PIN.'
      );
    }

    const pinDocId = String(lojaFound.data.id);
    const pinRef = doc(db, 'loja_pins', pinDocId);
    const nextHash = await hashPasswordForHistory(`loja-panel-pin:${pinDocId}`, newPin);
    const ts = nowIso();
    await setDoc(
      pinRef,
      {
        lojaId: lojaFound.data.id,
        pinHash: nextHash,
        failedAttempts: 0,
        lockedUntil: null,
        updatedAt: ts,
      },
      { merge: true }
    );
    await putDoc('lojas', lojaFound.docId, {
      hasLojaPin: true,
      lojaPinUpdatedAt: ts,
    });
    return { ok: true, hasPin: true } as T;
  }

  // ------------------------------------------
  // 2. CONFIGURAÇÕES & TERMOS
  // ------------------------------------------
  if (pathname === '/api/public/termos' && method === 'GET') {
    return (await getPublicTermsFirestore()) as T;
  }

  if (pathname === '/api/configuracoes' && method === 'GET') {
    const [callerCfg, cfgs] = await Promise.all([
      resolveCallerAuthContext(),
      getConfiguracoesFirestore(),
    ]);
    return cfgs.filter((c) => {
      if (c.chave === CAIXA_PIN_CONFIG_KEY) return false;
      return callerCfg.isAdm || !isSensitiveConfigKeyForNonAdm(c.chave);
    }) as T;
  }

  if (pathname === '/api/configuracoes' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem alterar configurações da plataforma.');
    const rawItems = Array.isArray(body.items)
      ? (body.items as Array<{ chave: string; valor: string }>)
      : typeof body.chave === 'string'
      ? [{ chave: body.chave, valor: String(body.valor ?? '') }]
      : [];
    const safeItems = rawItems
      .map((it) => ({
        chave: String(it?.chave ?? '').trim(),
        valor: String(it?.valor ?? '').trim(),
      }))
      .filter((it) => it.chave.length > 0 && it.chave !== CAIXA_PIN_CONFIG_KEY && !SECRET_CONFIG_KEYS.has(it.chave));

    for (const item of safeItems) {
      if (
        item.chave === 'termo_digital_cliente' ||
        item.chave === 'termo_escrito_loja' ||
        item.chave === 'termo_escrito_entregador'
      ) {
        if (item.valor.length > 20000) {
          throw new Error('O texto do termo excede o limite máximo de 20.000 caracteres.');
        }
      }
      if (item.chave === 'chave_pix_plataforma') {
        if (isEmailLikePixKey(item.valor)) {
          throw new Error(
            'Por privacidade, não é permitido usar e-mail como Chave PIX. Use apenas uma chave aleatória gerada pelo app.'
          );
        }
        if (!item.valor) {
          item.valor = generateRandomBtmPixKey();
        }
      }
      if (item.chave === 'nome_recebedor_pix' && isEmailLikePixKey(item.valor)) {
        throw new Error(
          'Por privacidade, não use e-mail pessoal no nome do recebedor PIX.'
        );
      }
      if (
        item.chave === 'taxa_entregador_app_pct' ||
        item.chave === 'taxa_loja_app_pct'
      ) {
        const parsed = Number(item.valor.replace(',', '.'));
        if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100) {
          throw new Error(
            'As taxas percentuais do app devem ser números entre 0 e 100.'
          );
        }
        item.valor = String(Math.round(parsed * 100) / 100);
      }
      if (
        item.chave === 'entregador_app_taxa_inicial' ||
        item.chave === 'entregador_app_valor_km' ||
        item.chave === 'piso_minimo_entregador'
      ) {
        const parsed = Number(item.valor.replace(',', '.'));
        if (!Number.isFinite(parsed) || parsed < 0 || parsed > 500) {
          throw new Error(
            'Os valores de entrega do app (taxa inicial, valor por km e piso mínimo do entregador) devem ser números válidos entre 0 e 500.'
          );
        }
        item.valor = String(Math.round(parsed * 100) / 100);
      }
    }

    const vehicleCoverageKeys = new Set([
      'veiculo_km_bicicleta',
      'veiculo_km_moto',
    ]);
    const coverageKeys = new Set([
      'raio_entregador_km',
      'cobertura_entrega_km',
      ...vehicleCoverageKeys,
    ]);
    const coverageItems = safeItems.filter((it) => coverageKeys.has(it.chave));
    if (coverageItems.length > 0) {
      const pinValid = await verifyCaixaPinFirestore(body.pin);
      if (!pinValid) {
        throw new Error(
          'PIN ADM de 4 dígitos incorreto ou não informado para salvar a área de cobertura.'
        );
      }
      for (const item of coverageItems) {
        if (vehicleCoverageKeys.has(item.chave)) {
          const parsedVehicleKm = normalizeVehicleCoverageKm(item.valor);
          if (parsedVehicleKm === null) {
            throw new Error(
              'Alcance por veículo inválido. Informe um valor entre 0,5 e 100 km.'
            );
          }
          item.valor = String(parsedVehicleKm);
        } else {
          const parsedKm = normalizeOptionalCoverageKm(item.valor);
          if (parsedKm === null) {
            throw new Error(
              'Distância de cobertura inválida. Informe um valor entre 1 e 100 km.'
            );
          }
          item.valor = String(parsedKm);
        }
      }
    }
    const saved = await upsertConfiguracoesFirestore(safeItems);
    if (coverageItems.length > 0) {
      const keyLabels: Record<string, string> = {
        raio_entregador_km: 'Teto entregador',
        cobertura_entrega_km: 'Radar lojas',
        veiculo_km_bicicleta: 'Bicicleta',
        veiculo_km_moto: 'Moto',
      };
      const summary = coverageItems
        .map((it) => `${keyLabels[it.chave] ?? it.chave}: ${it.valor} km`)
        .join(' · ');
      await appendRegistro(
        'COBERTURA_GLOBAL_ATUALIZADA',
        `Cobertura global e alcance por veículo atualizados com PIN ADM (${summary}).`
      );
    }
    return { ok: true, items: saved } as T;
  }

  // ------------------------------------------
  // 3. ADM SEGURANÇA, SENHA MASTER, MERCADO PAGO & FINANCEIRO
  // ------------------------------------------
  if (pathname === '/api/adm/password-status' && method === 'GET') {
    const sec = await getAdmSecurityDoc();
    return { configured: sec.configured } as T;
  }

  if (pathname === '/api/adm/password-config' && method === 'GET') {
    const sec = await getAdmSecurityDoc();
    return {
      configured: sec.configured,
      currentPassword: null,
      admEmail: sec.admEmail,
    } as T;
  }

  if (pathname === '/api/adm/verify-password' && method === 'POST') {
    const ok = await verifyAdmMasterPassword(String(body.password ?? ''));
    if (!ok) {
      throw new Error('Senha ADM incorreta.');
    }
    return { ok: true } as T;
  }

  if (pathname === '/api/adm/verify-login-password' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem acessar Ajustes.');
    const password = String(body.password ?? '');
    if (!password) {
      throw new Error('Informe a senha do administrador.');
    }
    const fbUser = auth.currentUser;
    const hasPasswordProvider = Boolean(
      fbUser?.providerData?.some((p) => p.providerId === 'password')
    );
    if (fbUser && fbUser.email && hasPasswordProvider) {
      try {
        const cred = EmailAuthProvider.credential(fbUser.email, password);
        await reauthenticateWithCredential(fbUser, cred);
        return { ok: true } as T;
      } catch {
        throw new Error('Senha do administrador incorreta.');
      }
    }
    const ok = await verifyAdmMasterPassword(password);
    if (!ok) {
      throw new Error('Senha do administrador incorreta.');
    }
    return { ok: true } as T;
  }

  if (pathname === '/api/adm/set-master-password' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem alterar a senha master ADM.');
    const sec = await getAdmSecurityDoc();
    if (sec.configured) {
      const currentPwd = String(body.currentPassword ?? '');
      if (!currentPwd.trim()) {
        throw new Error('Informe a senha atual do ADM para alterar.');
      }
      const okCurrent = await verifyAdmMasterPassword(currentPwd);
      if (!okCurrent) {
        throw new Error('Senha atual do ADM incorreta.');
      }
    }
    const newPassword = String(body.newPassword ?? '');
    await saveAdmMasterPassword(newPassword);
    return { ok: true, configured: true } as T;
  }

  if (pathname === '/api/adm/reset-temp-password' && method === 'POST') {
    const caller = await requireAdmCaller(
      'Apenas administradores podem gerar senha provisória.'
    );
    const entityType = String(body.entityType ?? '').toUpperCase();
    const id = Number(body.id);
    if (!['LOJA', 'ENTREGADOR', 'COLABORADOR', 'SOCIO'].includes(entityType)) {
      throw new Error('Tipo inválido para geração de senha provisória.');
    }
    if ((entityType === 'COLABORADOR' || entityType === 'SOCIO') && !caller.isMainAdmin) {
      throw new Error(
        'Apenas o ADM principal pode gerar senha provisória para Funcionários e Sócios.'
      );
    }
    const randBuf = new Uint32Array(1);
    crypto.getRandomValues(randBuf);
    const digits = String(100000 + (randBuf[0] % 900000));
    const tempPassword = `Btm${digits}`;
    const colMap: Record<string, string> = {
      LOJA: 'lojas',
      ENTREGADOR: 'entregadores',
      COLABORADOR: 'colaboradores',
      SOCIO: 'socios',
    };
    const colName = colMap[entityType];
    if (colName && Number.isFinite(id)) {
      const found = await findDocById<{ id: number; email?: string; nome?: string }>(
        colName,
        id
      );
      if (!found) {
        throw new Error('Cadastro não encontrado.');
      }
      const targetEmail = String(found.data.email ?? '').trim().toLowerCase();
      const tempPasswordHash = targetEmail
        ? await hashPasswordForHistory(targetEmail, tempPassword)
        : undefined;
      await putDoc(
        colName,
        found.docId,
        stripUndefined({
          tempPasswordGeneratedAt: nowIso(),
          tempPasswordHash,
          mustChangePassword: true,
        })
      );
      if (
        targetEmail &&
        entityType !== 'COLABORADOR' &&
        entityType !== 'SOCIO'
      ) {
        await sendPasswordResetEmail(auth, targetEmail).catch(() => {});
      }
    }
    await appendRegistro(
      'SENHA_PROVISORIA',
      `Senha provisória gerada para ${entityType} #${id}.`
    );
    return { ok: true, tempPassword } as T;
  }

  if (pathname === '/api/adm/confirm-user-email' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem confirmar e-mail manualmente.');
    const portal = String(body.portal ?? '').toUpperCase();
    const targetId = Number(body.targetId ?? body.id);
    const colMap: Record<string, string> = {
      LOJA: 'lojas',
      ENTREGADOR: 'entregadores',
      CLIENTE: 'clientes',
      COLABORADOR: 'colaboradores',
    };
    const colName = colMap[portal];
    if (colName && Number.isFinite(targetId)) {
      const found = await findDocById<{ id: number }>(colName, targetId);
      if (found) {
        await putDoc(colName, found.docId, { emailVerificado: true });
      }
    }
    return { ok: true } as T;
  }

  if (pathname === '/api/adm/mercadopago/config' && method === 'GET') {
    await requireAdmCaller('Apenas administradores podem consultar configurações do Mercado Pago.');
    return await callServerMercadoPagoApi<T>(
      '/api/adm/mercadopago/config',
      { method: 'GET' },
      'ADM'
    );
  }

  if (pathname === '/api/adm/mercadopago/config' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem alterar configurações do Mercado Pago.');
    const summary = await callServerMercadoPagoApi<MercadoPagoConfigSummary>(
      '/api/adm/mercadopago/config',
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
      'ADM'
    );
    await mirrorNonSecretMpSummaryToFirestore(summary, body);
    return summary as T;
  }

  if (pathname === '/api/mercadopago/public-config' && method === 'GET') {
    return (await getMercadoPagoPublicConfigFirestore()) as T;
  }

  if (pathname === '/api/mercadopago/customer/cards' && method === 'GET') {
    return await callServerMercadoPagoApi<T>(
      '/api/mercadopago/customer/cards',
      { method: 'GET' },
      'CLIENTE'
    );
  }

  if (pathname === '/api/mercadopago/customer/cards' && method === 'POST') {
    return await callServerMercadoPagoApi<T>(
      '/api/mercadopago/customer/cards',
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
      'CLIENTE'
    );
  }

  const deleteSavedCardMatch = pathname.match(
    /^\/api\/mercadopago\/customer\/cards\/([a-zA-Z0-9_-]{3,128})$/
  );
  if (deleteSavedCardMatch && method === 'DELETE') {
    return await callServerMercadoPagoApi<T>(
      `/api/mercadopago/customer/cards/${encodeURIComponent(deleteSavedCardMatch[1])}`,
      { method: 'DELETE' },
      'CLIENTE'
    );
  }

  if (pathname === '/api/adm/mercadopago/test-pix' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem executar teste Pix.');
    return await callServerMercadoPagoApi<T>(
      '/api/adm/mercadopago/test-pix',
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
      'ADM'
    );
  }

  const testPixStatusMatch = pathname.match(
    /^\/api\/adm\/mercadopago\/test-pix\/(\d{1,30})\/status$/
  );
  if (testPixStatusMatch && method === 'GET') {
    await requireAdmCaller('Apenas administradores podem consultar o teste Pix.');
    return await callServerMercadoPagoApi<T>(
      `/api/adm/mercadopago/test-pix/${encodeURIComponent(testPixStatusMatch[1])}/status`,
      { method: 'GET' },
      'ADM'
    );
  }

  // Rede de Segurança ADM: detectar e sinalizar pedidos pagos travados sem apagar nem cancelar
  if (pathname === '/api/adm/pedidos-travados/sync' && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode sincronizar alertas de pedidos travados.');
    const allPedidos = await listCollection<Pedido>('pedidos', 500);
    const nowMs = Date.now();
    const now = nowIso();
    const flaggedIds: number[] = [];
    let totalTravados = 0;

    for (const p of allPedidos) {
      const evalRes = evaluatePedidoTravado(p, nowMs);
      if (!evalRes.isTravado) continue;
      totalTravados += 1;
      if (!evalRes.precisaPersistirFlag || !evalRes.motivoCode) continue;
      const foundDoc = await findDocById<Pedido>('pedidos', p.id);
      if (!foundDoc) continue;
      await putDoc('pedidos', foundDoc.docId, {
        pedidoTravado: true,
        motivoTravamento: evalRes.motivoCode,
        travadoDesde: evalRes.travadoDesdeIso || now,
        updatedAt: now,
      });
      flaggedIds.push(p.id);
      await appendRegistro(
        'PEDIDO_PAGO_TRAVADO',
        `Alerta de segurança: Pedido pago #${p.id} (cliente ${p.clienteNome || 'N/A'}) marcado como travado (${evalRes.motivoLabel}).`
      ).catch(() => {});
      const notifId = generateNumericId();
      await putDoc('notificacoes', String(notifId), {
        id: notifId,
        portal: 'ADM',
        targetId: null,
        titulo: `🚨 Pedido pago travado #${p.id}`,
        mensagem: `${evalRes.motivoLabel}. Cliente: ${p.clienteNome || 'N/A'} · Valor: R$ ${p.valorTotal}.`,
        lida: false,
        createdAt: now,
      }).catch(() => {});
    }
    return { flaggedIds, totalTravados } as T;
  }

  // Rede de Segurança ADM: simular pedido pago travado para testes sem dinheiro real
  if (pathname === '/api/adm/pedidos-travados/simular' && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode criar uma simulação de pedido pago travado.');
    const tipo =
      String(body.tipo ?? 'SEM_ENTREGADOR_15MIN').toUpperCase() === 'LOJA_NAO_ACEITOU_10MIN'
        ? 'LOJA_NAO_ACEITOU_10MIN'
        : 'SEM_ENTREGADOR_15MIN';
    const [allLojas, allClientes] = await Promise.all([
      listCollection<Loja>('lojas', 50),
      listCollection<Cliente>('clientes', 50),
    ]);
    const loja = allLojas[0];
    const cliente = allClientes[0];
    const lojaRaw = loja as unknown as Record<string, unknown> | undefined;
    const cliRaw = cliente as unknown as Record<string, unknown> | undefined;
    const id = generateNumericId();
    const nowMs = Date.now();
    const backdatedMs = nowMs - (tipo === 'LOJA_NAO_ACEITOU_10MIN' ? 12 : 17) * 60 * 1000;
    const backdatedIso = new Date(backdatedMs).toISOString();
    const now = nowIso();
    const simPaymentId = `SIM_TEST_${id}_${nowMs}`;
    const simPedido: Pedido = {
      id,
      lojaId: loja?.id ?? 1,
      lojaUid: String(lojaRaw?.authUid ?? ''),
      clienteId: cliente?.id ?? null,
      clienteUid: String(cliRaw?.authUid ?? ''),
      entregadorId: null,
      entregadorUid: '',
      disponivelEntregadorApp: false,
      clienteNome: cliente?.nome ? `${cliente.nome} (SIMULAÇÃO TESTE)` : 'Cliente Simulação Teste',
      enderecoEntrega:
        cliente?.enderecoPadrao || loja?.endereco || 'Endereço de Simulação Teste, Centro',
      destinoLat: Number(cliente?.lat ?? loja?.lat ?? ALEGRE_ES_CENTER.lat),
      destinoLng: Number(cliente?.lng ?? loja?.lng ?? ALEGRE_ES_CENTER.lng),
      distanciaKm: 1.5,
      itens: [
        {
          nome: '[SIMULAÇÃO SEM DINHEIRO REAL] Pedido Teste Travado',
          qtd: 1,
          preco: 15,
        },
      ],
      subtotal: '15.00',
      taxaEntrega: '5.00',
      valorTotal: '20.00',
      valorEntregador: '4.50',
      valorApp: '2.00',
      valorLoja: '13.50',
      taxaLoja: '1.50',
      formaPagamento: 'PIX',
      pixChaveUsada: '',
      codigoEntrega: '0000',
      recusadoPorIds: [],
      tipoEntrega: 'ENTREGA',
      entregadorOrigem: 'APP',
      status: tipo === 'LOJA_NAO_ACEITOU_10MIN' ? 'NOVO' : 'PRONTO',
      pixConfirmado: true,
      mpPaymentId: simPaymentId,
      pagoEm: backdatedIso,
      prontoEm: tipo === 'SEM_ENTREGADOR_15MIN' ? backdatedIso : null,
      pedidoTravado: true,
      motivoTravamento: tipo,
      travadoDesde: backdatedIso,
      isSimulacaoTeste: true,
      pagoLoja: false,
      pagoEntregador: false,
      creditoUsado: '0.00',
      descontoCupom: '0.00',
      cupomCodigo: '',
      createdAt: backdatedIso,
      updatedAt: now,
    };
    await putDoc('pedidos', String(id), { ...simPedido });
    await appendRegistro(
      'SIMULACAO_PEDIDO_TRAVADO',
      `Simulação de pedido pago travado #${id} criada pelo ADM (${tipo}) sem movimentação financeira real.`
    ).catch(() => {});
    return { pedido: simPedido } as T;
  }

  // Rede de Segurança ADM: remover pedidos fictícios de simulação de teste (nunca exclui pedidos reais)
  if (pathname === '/api/adm/pedidos-travados/limpar-simulacoes' && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode remover simulações de teste.');
    const targetIdRaw = body.pedidoId !== undefined ? Number(body.pedidoId) : null;
    const allPedidos = await listCollection<Pedido>('pedidos', 500);
    const removedIds: number[] = [];

    for (const p of allPedidos) {
      const isSim =
        Boolean(p.isSimulacaoTeste) || String(p.mpPaymentId ?? '').startsWith('SIM_TEST_');
      if (!isSim) continue;
      if (targetIdRaw && Number.isInteger(targetIdRaw) && p.id !== targetIdRaw) continue;
      const foundDoc = await findDocById<Pedido>('pedidos', p.id).catch(() => null);
      if (!foundDoc) continue;
      await deleteDoc(doc(db, 'pedidos', foundDoc.docId));
      removedIds.push(p.id);
    }

    if (removedIds.length > 0) {
      await appendRegistro(
        'SIMULACAO_PEDIDO_TRAVADO_REMOVIDA',
        `ADM removeu ${removedIds.length} pedido(s) de simulação teste (${removedIds
          .map((id) => `#${id}`)
          .join(', ')}).`
      ).catch(() => {});
    }

    return { removedIds, removedCount: removedIds.length } as T;
  }

  // Rede de Segurança ADM: atribuir entregador manualmente a um pedido travado
  const admAssignDriverMatch = pathname.match(/^\/api\/adm\/pedidos\/(\d+)\/atribuir-entregador$/);
  if (admAssignDriverMatch && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode atribuir entregador manualmente.');
    const targetPedidoId = Number(admAssignDriverMatch[1]);
    const targetEntregadorId = Number(body.entregadorId ?? 0);
    if (!Number.isInteger(targetEntregadorId) || targetEntregadorId <= 0) {
      throw new Error('Selecione um entregador válido para atribuir.');
    }
    const [foundPed, foundEnt] = await Promise.all([
      findDocById<Pedido>('pedidos', targetPedidoId),
      findDocById<Entregador>('entregadores', targetEntregadorId),
    ]);
    if (!foundPed) throw new Error('Pedido não encontrado.');
    if (!foundEnt) throw new Error('Entregador não encontrado.');
    const ped = foundPed.data;
    const ent = foundEnt.data;
    const entRaw = ent as unknown as Record<string, unknown>;
    if (
      ped.status === 'ENTREGUE' ||
      ped.status === 'CANCELADO' ||
      ped.status === 'REEMBOLSADO' ||
      ped.status === 'DEVOLVIDO' ||
      ped.status === 'NAO_DEVOLVIDO'
    ) {
      throw new Error(`Pedido #${ped.id} já está finalizado (${ped.status}) e não pode ser atribuído.`);
    }
    if (!isPedidoConfirmedPaid(ped)) {
      throw new Error('Este pedido não possui pagamento confirmado.');
    }
    if (ent.aprovadoAdm === false || ent.bloqueado || ent.status === 'RESERVA') {
      throw new Error(
        `Entregador ${ent.nome} não está aprovado/ativo para receber corridas no momento.`
      );
    }

    const now = nowIso();
    const patch: Record<string, unknown> = {
      status: 'EM_ENTREGA',
      entregadorId: ent.id,
      entregadorUid: String(entRaw.authUid ?? ''),
      entregadorOrigem: 'APP',
      aceitoEm: now,
      aceitoEntregadorEm: now,
      chamadaEntregadorId: null,
      chamadaIniciadaEm: null,
      disponivelEntregadorApp: false,
      pedidoTravado: false,
      pedidoTravadoResolvidoEm: now,
      pedidoTravadoResolucao: 'ATRIBUIDO_MANUALMENTE',
      updatedAt: now,
    };
    await putDoc('pedidos', foundPed.docId, patch);
    await putDoc('entregadores', foundEnt.docId, {
      status: 'EM_ROTA',
      updatedAt: now,
    }).catch(() => {});

    await appendRegistro(
      'PEDIDO_TRAVADO_ATRIBUIDO_ADM',
      `ADM atribuiu manualmente o entregador #${ent.id} (${ent.nome}) ao pedido #${ped.id}.`
    ).catch(() => {});

    const driverNotifId = generateNumericId();
    await putDoc('notificacoes', String(driverNotifId), {
      id: driverNotifId,
      portal: 'ENTREGADOR',
      targetId: ent.id,
      titulo: `Entrega #${ped.id} atribuída pelo ADM`,
      mensagem: `O ADM atribuiu o pedido #${ped.id} (${ped.clienteNome}) para você. Verifique sua rota ativa.`,
      lida: false,
      createdAt: now,
    }).catch(() => {});

    if (ped.clienteId) {
      const cliNotifId = generateNumericId();
      await putDoc('notificacoes', String(cliNotifId), {
        id: cliNotifId,
        portal: 'CLIENTE',
        targetId: ped.clienteId,
        titulo: `Entregador designado para o pedido #${ped.id}`,
        mensagem: `${ent.nome} foi designado para realizar sua entrega.`,
        lida: false,
        createdAt: now,
      }).catch(() => {});
    }

    return { pedido: { ...ped, ...patch }, entregador: ent } as T;
  }

  // Helper compartilhado para gravar no Firestore um reembolso já confirmado pelo Mercado Pago
  const persistConfirmedRefundInFirestore = async (params: {
    foundPed: { docId: string; data: Pedido };
    resolvedMpPaymentId: string;
    confirmedRefundId: string;
    refundedAmount: number;
    refundedAtIso?: string | null;
    idempotencyKey: string;
    admNomeActor: string;
    motivo: string;
    isSimulation: boolean;
    storedPayments: OrderMercadoPagoPayment[];
    paymentRec: OrderMercadoPagoPayment | null;
    registroTipo: string;
    alreadyRefunded?: boolean;
  }): Promise<{ pedido: Pedido; syncedNow: boolean }> => {
    const ped = params.foundPed.data;
    const now = nowIso();
    const refundedAt = String(params.refundedAtIso || '').trim() || now;
    const totalCents = getPedidoEffectiveTotalCents(ped);
    const credCents = Math.min(totalCents, Math.max(0, toCents(ped.creditoUsado)));

    const refundPatch: Record<string, unknown> = {
      status: 'REEMBOLSADO',
      mpPaymentId: (params.resolvedMpPaymentId || ped.mpPaymentId || '').slice(0, 120) || null,
      pedidoTravado: false,
      pedidoTravadoResolvidoEm: now,
      pedidoTravadoResolucao: params.isSimulation ? 'REEMBOLSADO_SIMULACAO' : 'REEMBOLSADO_MP',
      disponivelEntregadorApp: false,
      chamadaEntregadorId: null,
      chamadaIniciadaEm: null,
      reembolsoId: String(params.confirmedRefundId || '').slice(0, 120),
      reembolsoValor: params.refundedAmount.toFixed(2),
      reembolsoChaveIdempotencia: String(params.idempotencyKey || '').slice(0, 160),
      reembolsadoEm: refundedAt.slice(0, 64),
      reembolsadoPor: String(params.admNomeActor || 'ADM').slice(0, 140),
      canceladoPor: String((ped as unknown as Record<string, unknown>).canceladoPor || 'ADM').slice(0, 64),
      canceladoEm:
        String((ped as unknown as Record<string, unknown>).canceladoEm || '').slice(0, 64) ||
        refundedAt.slice(0, 64),
      motivoCancelamento: (
        params.motivo ||
        String((ped as unknown as Record<string, unknown>).motivoCancelamento || '').trim() ||
        'Pedido cancelado e reembolsado pelo ADM (rede de segurança)'
      ).slice(0, 480),
      updatedAt: now,
    };

    const pedidoRef = doc(db, 'pedidos', params.foundPed.docId);
    const txRes = await runTransaction(db, async (tx) => {
      const snap = await tx.get(pedidoRef);
      const fresh = (snap.exists() ? snap.data() : ped) as Pedido;
      if (fresh.status === 'REEMBOLSADO' && fresh.reembolsoId) {
        return { syncedNow: false, pedido: fresh };
      }
      tx.set(pedidoRef, refundPatch, { merge: true });
      return { syncedNow: true, pedido: { ...fresh, ...refundPatch } as Pedido };
    });

    if (!txRes.syncedNow) {
      return txRes;
    }

    // Estorna Saldo BTM usado (se houver, não for simulação e não tiver sido estornado em cancelamento prévio)
    if (!params.isSimulation && credCents > 0 && ped.status !== 'CANCELADO' && ped.clienteId) {
      const cliFound = await resolveClienteDocForSaldo(ped.clienteId).catch(() => null);
      if (cliFound) {
        const cliRef = doc(db, 'clientes', cliFound.docId);
        await runTransaction(db, async (tx) => {
          const cSnap = await tx.get(cliRef);
          if (!cSnap.exists()) return;
          const cData = cSnap.data() as Cliente;
          const nextSaldo = fromCents(Math.max(0, toCents(cData.saldoCreditos) + credCents));
          tx.set(
            cliRef,
            {
              saldoCreditos: nextSaldo.toFixed(2),
              saldoBTM: nextSaldo,
              updatedAt: now,
            },
            { merge: true }
          );
        }).catch(() => {});
      }
    }

    // Libera entregador se estava alocado (tudo protegido para nunca falhar após o pedido já estar REEMBOLSADO)
    if (ped.entregadorId) {
      try {
        const [entFound, otherOrders] = await Promise.all([
          findDocById<Entregador>('entregadores', ped.entregadorId).catch(() => null),
          listPedidosScoped('entregadorId', ped.entregadorId, 50).catch(() => [] as Pedido[]),
        ]);
        const stillBusy = otherOrders.some(
          (o) => o.id !== ped.id && o.status === 'EM_ENTREGA'
        );
        if (entFound && !stillBusy && entFound.data.status === 'EM_ROTA') {
          await putDoc('entregadores', entFound.docId, {
            status: 'ONLINE',
            updatedAt: now,
          }).catch(() => {});
        }
      } catch {
        // Melhor esforço
      }
    }

    // Atualiza registro do pagamento MP e limpa entrada no Caixa (nunca exclui o pedido)
    if (params.paymentRec) {
      const updatedRec: OrderMercadoPagoPayment = {
        ...params.paymentRec,
        status: 'CANCELADO',
        mpStatus: 'refunded',
        atualizadoEm: now,
      };
      await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [
        updatedRec,
        ...params.storedPayments.filter((p) => p.pedidoId !== ped.id),
      ].slice(0, 150)).catch(() => {});
    }
    if (!params.isSimulation) {
      await removePedidoCaixaEntradaFirestore(ped.id).catch(() => {});
    }

    await appendRegistro(
      params.registroTipo,
      `Pedido #${ped.id} marcado como REEMBOLSADO por ${params.admNomeActor}. Valor: R$ ${params.refundedAmount.toFixed(
        2
      )}, Reembolso ID: ${params.confirmedRefundId}, Chave idempotência: ${params.idempotencyKey}${
        params.alreadyRefunded ? ' [SINCRONIZADO DO MERCADO PAGO]' : ''
      }${params.isSimulation ? ' [SIMULAÇÃO TESTE]' : ''}.`
    ).catch(() => {});

    if (ped.clienteId) {
      const cliNotifId = generateNumericId();
      await putDoc('notificacoes', String(cliNotifId), {
        id: cliNotifId,
        portal: 'CLIENTE',
        targetId: ped.clienteId,
        titulo: `Pedido #${ped.id} cancelado e reembolsado`,
        mensagem: `Pedido cancelado e valor reembolsado para a mesma forma de pagamento (R$ ${params.refundedAmount
          .toFixed(2)
          .replace('.', ',')}).`,
        lida: false,
        createdAt: now,
      }).catch(() => {});
    }

    return txRes;
  };

  // Sincronização automática ADM <-> Mercado Pago para reembolsos já efetuados no MP (ex: webhook ou erro de gravação anterior)
  if (pathname === '/api/adm/pedidos/sync-mp-reembolsos' && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode sincronizar reembolsos com o Mercado Pago.');

    const [allPedidos, storedPayments] = await Promise.all([
      listCollection<Pedido>('pedidos', 400),
      readJsonConfigArray<OrderMercadoPagoPayment>(ORDER_MP_PAYMENTS_CONFIG_KEY).catch(
        () => [] as OrderMercadoPagoPayment[]
      ),
    ]);

    const paymentByPedidoId = new Map<number, OrderMercadoPagoPayment>();
    for (const rec of storedPayments) {
      if (rec.pedidoId && !paymentByPedidoId.has(rec.pedidoId)) {
        paymentByPedidoId.set(rec.pedidoId, rec);
      }
    }

    interface CandidateSync {
      pedido: Pedido;
      mpPaymentId: string;
      paymentRec: OrderMercadoPagoPayment | null;
      priority: number;
    }

    const candidates: CandidateSync[] = [];
    for (const ped of allPedidos) {
      if (ped.status === 'REEMBOLSADO') continue;
      const paymentRec = paymentByPedidoId.get(ped.id) ?? null;
      const mpId = String(ped.mpPaymentId || paymentRec?.mpPaymentId || '').trim();
      if (!/^\d{1,30}$/.test(mpId)) continue;

      const elig = getPedidoRefundEligibility(ped, false);
      const stuckEval = evaluatePedidoTravado(ped);
      const isPendingRefund = elig.isPendingRefund;
      const isTravado = Boolean(ped.pedidoTravado) || stuckEval.isTravado;
      const isPaidNonDelivered =
        Boolean(ped.pixConfirmado) &&
        ped.status !== 'ENTREGUE' &&
        String(ped.formaPagamento ?? '').toUpperCase() !== 'DINHEIRO';

      if (!isPendingRefund && !isTravado && !isPaidNonDelivered) continue;

      const priority = isPendingRefund ? 0 : isTravado ? 1 : 2;
      candidates.push({ pedido: ped, mpPaymentId: mpId, paymentRec, priority });
    }

    candidates.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return Date.parse(b.pedido.updatedAt || b.pedido.createdAt || '') -
        Date.parse(a.pedido.updatedAt || a.pedido.createdAt || '');
    });

    const batch = candidates.slice(0, 25);
    if (batch.length === 0) {
      return {
        checkedCount: 0,
        syncedCount: 0,
        syncedPedidoIds: [] as number[],
        errors: [] as string[],
      } as T;
    }

    type SyncResultRow = {
      pedidoId: number;
      mpPaymentId: string;
      status: string;
      statusDetail?: string;
      isRefunded: boolean;
      refundId?: string;
      amountRefunded?: number;
      refundDate?: string | null;
      error?: string;
    };

    let serverResults: SyncResultRow[] = [];
    try {
      const batchResp = await callServerMercadoPagoApi<{ results?: SyncResultRow[] }>(
        '/api/adm/mercadopago/sync-payments-status',
        {
          method: 'POST',
          body: JSON.stringify({
            payments: batch.map((c) => ({
              pedidoId: c.pedido.id,
              mpPaymentId: c.mpPaymentId,
              modo:
                c.paymentRec?.modo === 'REAL' || c.paymentRec?.modo === 'TESTE'
                  ? c.paymentRec.modo
                  : undefined,
            })),
          }),
        },
        'ADM'
      );
      serverResults = Array.isArray(batchResp?.results) ? batchResp.results : [];
    } catch {
      // Fallback compatível com backends ainda sem a rota em lote: consulta individualmente via GET /api/mercadopago/pix/:id/status
      for (const item of batch) {
        try {
          const modoParam =
            item.paymentRec?.modo === 'REAL' || item.paymentRec?.modo === 'TESTE'
              ? `?modo=${item.paymentRec.modo}`
              : '';
          const check = await callServerMercadoPagoApi<{
            mpPaymentId: string;
            status: string;
            statusDetail?: string;
            isRefunded?: boolean;
            transactionAmount?: number;
            transactionAmountRefunded?: number;
            refundId?: string;
            refundDate?: string | null;
          }>(
            `/api/mercadopago/pix/${encodeURIComponent(item.mpPaymentId)}/status${modoParam}`,
            { method: 'GET' },
            'ADM'
          );
          const statusNorm = String(check?.status ?? '').trim().toLowerCase();
          const detailNorm = String(check?.statusDetail ?? '').trim().toLowerCase();
          const amountRef = Number(check?.transactionAmountRefunded ?? 0);
          const refunded =
            Boolean(check?.isRefunded) ||
            statusNorm === 'refunded' ||
            statusNorm === 'charged_back' ||
            detailNorm === 'refunded' ||
            amountRef > 0;
          serverResults.push({
            pedidoId: item.pedido.id,
            mpPaymentId: item.mpPaymentId,
            status: statusNorm,
            statusDetail: detailNorm,
            isRefunded: refunded,
            refundId: check?.refundId || (refunded ? `MP_REFUNDED_${item.mpPaymentId}` : ''),
            amountRefunded:
              amountRef > 0
                ? amountRef
                : Number(check?.transactionAmount ?? 0) ||
                  getPedidoEffectiveTotalCents(item.pedido) / 100,
            refundDate: check?.refundDate ?? null,
          });
        } catch (err: unknown) {
          serverResults.push({
            pedidoId: item.pedido.id,
            mpPaymentId: item.mpPaymentId,
            status: 'unknown',
            isRefunded: false,
            error: err instanceof Error ? err.message : 'Falha ao consultar status no Mercado Pago.',
          });
        }
      }
    }

    const syncedPedidoIds: number[] = [];
    const errors: string[] = [];

    for (const row of serverResults) {
      if (row.error) {
        errors.push(`Pedido #${row.pedidoId}: ${row.error}`);
        continue;
      }
      const statusNorm = String(row.status ?? '').trim().toLowerCase();
      const detailNorm = String(row.statusDetail ?? '').trim().toLowerCase();
      const confirmedRefunded =
        Boolean(row.isRefunded) ||
        statusNorm === 'refunded' ||
        statusNorm === 'charged_back' ||
        detailNorm === 'refunded';
      if (!confirmedRefunded) continue;

      const candidate = batch.find((c) => c.pedido.id === row.pedidoId);
      if (!candidate) continue;

      const foundPed = await findDocById<Pedido>('pedidos', candidate.pedido.id).catch(() => null);
      if (!foundPed) continue;

      const totalCents = getPedidoEffectiveTotalCents(foundPed.data);
      const credCents = Math.min(totalCents, Math.max(0, toCents(foundPed.data.creditoUsado)));
      const externalCents = Math.max(0, totalCents - credCents);
      const refundedAmt =
        Number.isFinite(Number(row.amountRefunded)) && Number(row.amountRefunded) > 0
          ? Number(row.amountRefunded)
          : (foundPed.data.status === 'CANCELADO' ? externalCents : totalCents) / 100;

      const idempotencyKey =
        String(foundPed.data.reembolsoChaveIdempotencia || '').trim() ||
        `btm-refund-pedido-${foundPed.data.id}-${candidate.mpPaymentId}`;

      try {
        const res = await persistConfirmedRefundInFirestore({
          foundPed,
          resolvedMpPaymentId: candidate.mpPaymentId,
          confirmedRefundId:
            String(row.refundId || '').trim() || `MP_REFUNDED_${candidate.mpPaymentId}`,
          refundedAmount: refundedAmt,
          refundedAtIso: row.refundDate || null,
          idempotencyKey,
          admNomeActor: 'Mercado Pago (Sincronização automática)',
          motivo:
            String(
              (foundPed.data as unknown as Record<string, unknown>).motivoCancelamento || ''
            ).trim() || 'Reembolso confirmado no Mercado Pago (sincronizado automaticamente)',
          isSimulation: false,
          storedPayments,
          paymentRec: candidate.paymentRec,
          registroTipo: 'PEDIDO_REEMBOLSO_SINCRONIZADO_MP',
          alreadyRefunded: true,
        });
        if (res.syncedNow) {
          syncedPedidoIds.push(foundPed.data.id);
        }
      } catch (err: unknown) {
        errors.push(
          `Pedido #${candidate.pedido.id}: ${
            err instanceof Error ? err.message : 'Erro ao atualizar pedido no Firestore.'
          }`
        );
      }
    }

    return {
      checkedCount: batch.length,
      syncedCount: syncedPedidoIds.length,
      syncedPedidoIds,
      errors,
    } as T;
  }

  // Rede de Segurança ADM: cancelar e reembolsar de verdade via Mercado Pago (com idempotência)
  const admCancelRefundMatch = pathname.match(/^\/api\/adm\/pedidos\/(\d+)\/cancelar-reembolsar$/);
  if (admCancelRefundMatch && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode cancelar e reembolsar um pedido.');
    const targetPedidoId = Number(admCancelRefundMatch[1]);
    const motivo = String(body.motivo ?? '').trim().slice(0, 240);
    const admNomeActor = String(body.admNome ?? 'ADM').trim().slice(0, 120) || 'ADM';

    const foundPed = await findDocById<Pedido>('pedidos', targetPedidoId);
    if (!foundPed) throw new Error('Pedido não encontrado.');
    const ped = foundPed.data;

    if (ped.status === 'REEMBOLSADO' || ped.reembolsoId) {
      return {
        pedido: ped,
        refundId: ped.reembolsoId || 'registrado',
        refundedAmount: ped.reembolsoValor || (getPedidoEffectiveTotalCents(ped) / 100).toFixed(2),
        isSimulation: Boolean(ped.isSimulacaoTeste),
        alreadyRefunded: true,
      } as T;
    }
    if (ped.status === 'ENTREGUE') {
      throw new Error('Pedido já entregue não pode ser cancelado e reembolsado por esta ação.');
    }

    const totalCents = getPedidoEffectiveTotalCents(ped);
    const credCents = Math.min(totalCents, Math.max(0, toCents(ped.creditoUsado)));
    const externalCents = Math.max(0, totalCents - credCents);
    const isCash = String(ped.formaPagamento ?? '').toUpperCase() === 'DINHEIRO';

    const storedPayments = await readJsonConfigArray<OrderMercadoPagoPayment>(
      ORDER_MP_PAYMENTS_CONFIG_KEY
    ).catch(() => []);
    const paymentRec = storedPayments.find((p) => p.pedidoId === ped.id) ?? null;
    const resolvedMpPaymentId = String(
      ped.mpPaymentId || paymentRec?.mpPaymentId || ''
    ).trim();
    const isSimulation =
      Boolean(ped.isSimulacaoTeste) || resolvedMpPaymentId.startsWith('SIM_TEST_');
    const idempotencyKey =
      String(ped.reembolsoChaveIdempotencia || '').trim() ||
      `btm-refund-pedido-${ped.id}-${resolvedMpPaymentId || 'saldo'}`;

    let confirmedRefundId = '';
    let refundedAmount = totalCents / 100;
    let refundedAtIso: string | null = null;
    let alreadyRefunded = false;

    if (isSimulation) {
      confirmedRefundId = `SIM_REFUND_${ped.id}_${Date.now()}`;
      refundedAmount = totalCents / 100;
    } else if (!isCash && externalCents > 0) {
      if (!/^\d{1,30}$/.test(resolvedMpPaymentId)) {
        throw new Error(
          'Não foi encontrado o ID real do pagamento no Mercado Pago (paymentId) para este pedido. O status não foi alterado.'
        );
      }
      const modoHint =
        paymentRec?.modo === 'REAL' || paymentRec?.modo === 'TESTE'
          ? paymentRec.modo
          : undefined;
      try {
        const mpRefund = await callServerMercadoPagoApi<{
          refundId: string;
          mpPaymentId: string;
          status: string;
          amount: number;
          dateCreated: string | null;
          mode: 'TESTE' | 'REAL';
          alreadyRefunded?: boolean;
        }>(
          '/api/adm/mercadopago/refund',
          {
            method: 'POST',
            body: JSON.stringify({
              mpPaymentId: resolvedMpPaymentId,
              idempotencyKey,
              pedidoId: ped.id,
              modo: modoHint,
            }),
          },
          'ADM'
        );
        if (!mpRefund?.refundId) {
          throw new Error(
            'O Mercado Pago não confirmou o reembolso. O alerta foi mantido e o status do pedido não foi alterado.'
          );
        }
        confirmedRefundId = String(mpRefund.refundId);
        alreadyRefunded = Boolean(mpRefund.alreadyRefunded);
        refundedAtIso = mpRefund.dateCreated || null;
        const extraCreditRefund = ped.status === 'CANCELADO' ? 0 : credCents / 100;
        refundedAmount =
          Number.isFinite(Number(mpRefund.amount)) && Number(mpRefund.amount) > 0
            ? Number(mpRefund.amount) + extraCreditRefund
            : (ped.status === 'CANCELADO' ? externalCents : totalCents) / 100;
      } catch (refundErr: unknown) {
        // Se o Mercado Pago responder erro (ex: pagamento já reembolsado antes),
        // consulta o status real no Mercado Pago: se já estiver refunded, sincroniza em vez de mostrar erro!
        let recoveredFromMp = false;
        try {
          const modoParam = modoHint ? `?modo=${modoHint}` : '';
          const check = await callServerMercadoPagoApi<{
            mpPaymentId: string;
            status: string;
            statusDetail?: string;
            isRefunded?: boolean;
            transactionAmount?: number;
            transactionAmountRefunded?: number;
            refundId?: string;
            refundDate?: string | null;
          }>(
            `/api/mercadopago/pix/${encodeURIComponent(resolvedMpPaymentId)}/status${modoParam}`,
            { method: 'GET' },
            'ADM'
          );
          const statusNorm = String(check?.status ?? '').trim().toLowerCase();
          const detailNorm = String(check?.statusDetail ?? '').trim().toLowerCase();
          const amountRef = Number(check?.transactionAmountRefunded ?? 0);
          if (
            Boolean(check?.isRefunded) ||
            statusNorm === 'refunded' ||
            statusNorm === 'charged_back' ||
            detailNorm === 'refunded' ||
            amountRef > 0
          ) {
            recoveredFromMp = true;
            alreadyRefunded = true;
            confirmedRefundId =
              String(check?.refundId || '').trim() || `MP_REFUNDED_${resolvedMpPaymentId}`;
            refundedAtIso = check?.refundDate || null;
            const extraCreditRefund = ped.status === 'CANCELADO' ? 0 : credCents / 100;
            const baseMpAmt =
              amountRef > 0
                ? amountRef
                : Number(check?.transactionAmount ?? 0) > 0
                ? Number(check.transactionAmount)
                : externalCents / 100;
            refundedAmount = baseMpAmt + extraCreditRefund;
          }
        } catch {
          // Mantém erro original do reembolso abaixo
        }
        if (!recoveredFromMp) {
          throw refundErr;
        }
      }
    } else if (credCents > 0 && ped.status !== 'CANCELADO') {
      confirmedRefundId = `SALDO_BTM_${ped.id}_${Date.now()}`;
      refundedAmount = credCents / 100;
    } else {
      throw new Error(
        'Este pedido não possui pagamento online ou Saldo BTM confirmado para reembolso automático.'
      );
    }

    // Somente após confirmação real do Mercado Pago (ou simulação/Saldo BTM), atualiza para REEMBOLSADO sem nunca excluir o pedido
    const txRes = await persistConfirmedRefundInFirestore({
      foundPed,
      resolvedMpPaymentId,
      confirmedRefundId,
      refundedAmount,
      refundedAtIso,
      idempotencyKey,
      admNomeActor,
      motivo: motivo || 'Pedido cancelado e reembolsado pelo ADM (rede de segurança)',
      isSimulation,
      storedPayments,
      paymentRec,
      registroTipo: alreadyRefunded
        ? 'PEDIDO_REEMBOLSO_SINCRONIZADO_MP'
        : 'PEDIDO_CANCELADO_REEMBOLSADO_ADM',
      alreadyRefunded,
    });

    return {
      pedido: txRes.pedido,
      refundId: txRes.pedido.reembolsoId || confirmedRefundId,
      refundedAmount: txRes.pedido.reembolsoValor || refundedAmount.toFixed(2),
      isSimulation,
      alreadyRefunded: alreadyRefunded || !txRes.syncedNow,
    } as T;
  }

  // Rede de Segurança ADM: marcar pedido travado como resolvido
  const admMarkResolvedMatch = pathname.match(/^\/api\/adm\/pedidos\/(\d+)\/marcar-resolvido$/);
  if (admMarkResolvedMatch && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode marcar pedido travado como resolvido.');
    const targetPedidoId = Number(admMarkResolvedMatch[1]);
    const foundPed = await findDocById<Pedido>('pedidos', targetPedidoId);
    if (!foundPed) throw new Error('Pedido não encontrado.');
    const ped = foundPed.data;
    const now = nowIso();
    const patch: Record<string, unknown> = {
      pedidoTravado: false,
      pedidoTravadoResolvidoEm: now,
      pedidoTravadoResolucao: 'RESOLVIDO_ADM',
      updatedAt: now,
    };
    await putDoc('pedidos', foundPed.docId, patch);
    await appendRegistro(
      'PEDIDO_TRAVADO_RESOLVIDO_ADM',
      `ADM marcou alerta de pedido travado #${ped.id} como resolvido.`
    ).catch(() => {});
    return { pedido: { ...ped, ...patch } } as T;
  }

  if (pathname === '/api/adm/finance/settle' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem liquidar repasses financeiros.');
    const admPassword = String(body.admPassword ?? '');
    if (admPassword) {
      const ok = await verifyAdmMasterPassword(admPassword);
      if (!ok) throw new Error('Senha ADM incorreta.');
    }
    const tipo = String(body.tipo ?? '').toUpperCase();
    const id = Number(body.id);
    const action = String(body.action ?? '').toUpperCase();
    if (action === 'PAGAR') {
      const pinValid = await verifyCaixaPinFirestore(body.pin);
      if (!pinValid) {
        throw new Error('PIN de pagamento do Caixa (4 dígitos) incorreto ou não informado.');
      }
    }
    const requestedAmount =
      body.amount !== undefined && body.amount !== null && body.amount !== ''
        ? Number(body.amount)
        : undefined;

    const colName = tipo === 'LOJA' ? 'lojas' : 'entregadores';
    const found = await findDocById<{
      id: number;
      nome: string;
      saldoReceber?: string;
      saldoDevedor?: string;
      totalPago?: string;
    }>(colName, id);
    if (!found) {
      throw new Error(`${tipo === 'LOJA' ? 'Loja' : 'Entregador'} não encontrado.`);
    }

    const [cfgsPre, allPedidosPre] =
      action === 'PAGAR'
        ? await Promise.all([
            getConfiguracoesFirestore(),
            listCollection<Pedido>('pedidos', 1000),
          ])
        : [[], []];
    const existingPre = action === 'PAGAR' ? parseCaixaMovimentacoes(cfgsPre) : [];
    const balancePre =
      action === 'PAGAR'
        ? computeConfirmedCaixaBalanceCents(
            allPedidosPre,
            existingPre,
            parseCaixaResetAtMs(cfgsPre)
          )
        : null;

    if (action === 'PAGAR') {
      const linkedPedidos = allPedidosPre
        .filter((p) => (tipo === 'LOJA' ? p.lojaId === id : p.entregadorId === id))
        .filter((p) => p.status !== 'CANCELADO');
      const confirmedLinked = linkedPedidos.filter((p) => isPedidoConfirmedPaid(p));
      const bonusTipo = tipo === 'LOJA' ? 'BONUS_SALDO_LOJA' : 'BONUS_SALDO_ENTREGADOR';
      const hasManualBonus = existingPre.some(
        (m) => m.tipo === bonusTipo && m.alvoTipo === tipo && m.alvoId === id
      );
      if (linkedPedidos.length > 0 && confirmedLinked.length === 0 && !hasManualBonus) {
        throw new Error(
          'Pagamento bloqueado: o pagamento do cliente ainda não foi confirmado no Caixa.'
        );
      }
    }

    const targetRef = doc(db, colName, found.docId);
    const settledCents = await runTransaction(db, async (tx) => {
      const snap = await tx.get(targetRef);
      if (!snap.exists()) {
        throw new Error(`${tipo === 'LOJA' ? 'Loja' : 'Entregador'} não encontrado.`);
      }
      const fresh = snap.data() as {
        saldoReceber?: string;
        saldoDevedor?: string;
        totalPago?: string;
      };
      const freshReceberCents = Math.max(0, toCents(fresh.saldoReceber));
      const freshDevedorCents = Math.max(0, toCents(fresh.saldoDevedor));
      const freshTotalPagoCents = Math.max(0, toCents(fresh.totalPago));

      if (action === 'PAGAR') {
        // Compensa eventual saldoDevedor antes de liberar repasse (impede pagar bruto com débito pendente)
        const offsetCents = Math.min(freshReceberCents, freshDevedorCents);
        const netReceberCents = freshReceberCents - offsetCents;
        const nextDevedorAfterOffset = freshDevedorCents - offsetCents;
        const payCents =
          requestedAmount !== undefined && Number.isFinite(requestedAmount) && requestedAmount > 0
            ? Math.min(netReceberCents, toCents(requestedAmount))
            : netReceberCents;
        if (payCents <= 0) {
          throw new Error(
            offsetCents > 0
              ? 'O saldo a receber é totalmente compensado pelo saldo devedor pendente.'
              : 'Não há saldo a pagar para este cadastro.'
          );
        }
        if (balancePre && balancePre.saldoCents < payCents) {
          throw new Error(
            `Pagamento bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(
              balancePre.saldoCents
            )
              .toFixed(2)
              .replace('.', ',')}).`
          );
        }
        tx.set(
          targetRef,
          {
            saldoReceber: fromCents(Math.max(0, netReceberCents - payCents)).toFixed(2),
            saldoDevedor: fromCents(nextDevedorAfterOffset).toFixed(2),
            totalPago: fromCents(freshTotalPagoCents + payCents).toFixed(2),
            updatedAt: nowIso(),
          },
          { merge: true }
        );
        return payCents;
      }

      const recvCents =
        requestedAmount !== undefined && Number.isFinite(requestedAmount) && requestedAmount > 0
          ? Math.min(freshDevedorCents, toCents(requestedAmount))
          : freshDevedorCents;
      if (recvCents <= 0) {
        throw new Error('Não há saldo devedor para receber deste cadastro.');
      }
      tx.set(
        targetRef,
        {
          saldoDevedor: fromCents(Math.max(0, freshDevedorCents - recvCents)).toFixed(2),
          updatedAt: nowIso(),
        },
        { merge: true }
      );
      return recvCents;
    });

    if (action === 'PAGAR') {
      const cfgs = await getConfiguracoesFirestore();
      const existingMovs = parseCaixaMovimentacoes(cfgs);
      const valStr = fromCents(settledCents).toFixed(2);
      const mov: CaixaMovimentacao = {
        id: `cx-settle-${tipo.toLowerCase()}-${id}-${Date.now()}`,
        tipo: tipo === 'LOJA' ? 'PAGAMENTO_LOJA' : 'PAGAMENTO_ENTREGADOR',
        direcao: 'SAIDA',
        valor: valStr,
        dataHora: nowIso(),
        quemFez: String(
          body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
        ).trim(),
        paraQuem: found.data.nome,
        motivo:
          tipo === 'LOJA'
            ? `Saída - Repasse Lojista - R$ ${valStr.replace('.', ',')}`
            : `Saída - Repasse Entregador - R$ ${valStr.replace('.', ',')}`,
        formaPagamento: 'Pix',
        status: 'PAGO',
        alvoTipo: tipo === 'LOJA' ? 'LOJA' : 'ENTREGADOR',
        alvoId: id,
        ...(tipo === 'LOJA' ? { lojaId: id, lojaNome: found.data.nome } : {}),
        ...((found.data as { cidade?: string }).cidade
          ? { cidade: (found.data as { cidade?: string }).cidade }
          : {}),
      };
      await saveJsonConfigArray(CAIXA_MOVIMENTACOES_CONFIG_KEY, [mov, ...existingMovs].slice(0, 1500));
      await appendRegistro(
        `REPASSE_${tipo}`,
        `Pagamento de repasse para ${found.data.nome} (${tipo} #${id}).`,
        valStr
      );
    } else {
      const cfgs = await getConfiguracoesFirestore();
      const existingMovs = parseCaixaMovimentacoes(cfgs);
      const valStr = fromCents(settledCents).toFixed(2);
      const mov: CaixaMovimentacao = {
        id: `cx-recv-${tipo.toLowerCase()}-${id}-${Date.now()}`,
        tipo: tipo === 'LOJA' ? 'RECEBIMENTO_LOJA' : 'RECEBIMENTO_ENTREGADOR',
        direcao: 'ENTRADA',
        valor: valStr,
        dataHora: nowIso(),
        quemFez: String(
          body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
        ).trim(),
        paraQuem: `Caixa BTMFood (${found.data.nome})`,
        motivo:
          tipo === 'LOJA'
            ? `Recebimento de débito - Lojista ${found.data.nome} - R$ ${valStr.replace('.', ',')}`
            : `Recebimento de débito - Entregador ${found.data.nome} - R$ ${valStr.replace('.', ',')}`,
        formaPagamento: 'Pix',
        status: 'RECEBIDO',
        alvoTipo: tipo === 'LOJA' ? 'LOJA' : 'ENTREGADOR',
        alvoId: id,
        ...(tipo === 'LOJA' ? { lojaId: id, lojaNome: found.data.nome } : {}),
        ...((found.data as { cidade?: string }).cidade
          ? { cidade: (found.data as { cidade?: string }).cidade }
          : {}),
      };
      await saveJsonConfigArray(CAIXA_MOVIMENTACOES_CONFIG_KEY, [mov, ...existingMovs].slice(0, 1500));
      await appendRegistro(
        `RECEBIMENTO_${tipo}`,
        `Recebimento de débito de ${found.data.nome} (${tipo} #${id}) lançado como entrada no Caixa.`,
        valStr
      );
    }
    return { ok: true, valorPago: fromCents(settledCents).toFixed(2) } as T;
  }

  if (pathname === '/api/adm/caixa/pin-status' && method === 'GET') {
    await requireAdmCaller('Apenas administradores podem consultar o PIN do Caixa.');
    const stored = await getStoredCaixaPinHashFirestore();
    return { configured: Boolean(stored) } as T;
  }

  if (pathname === '/api/adm/caixa/pin' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem alterar o PIN do Caixa.');
    const currentPin = String(body.currentPin ?? '').trim();
    const newPin = String(body.newPin ?? '').trim();
    const confirmPin = String(body.confirmPin ?? newPin).trim();
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();
    if (!/^\d{4}$/.test(newPin)) {
      throw new Error('O novo PIN deve conter exatamente 4 dígitos numéricos.');
    }
    if (newPin !== confirmPin) {
      throw new Error('A confirmação do novo PIN não confere.');
    }
    await updateCaixaPinFirestore(currentPin, newPin);
    await appendRegistro(
      'CAIXA_PIN_ALTERADO',
      `${admNome} alterou o PIN de 4 dígitos de pagamento do Caixa.`
    );
    return { ok: true } as T;
  }

  if (pathname === '/api/adm/caixa/migrar-entradas' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem migrar entradas do Caixa.');
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();
    const [allPedidos, allLojas, cfgs] = await Promise.all([
      listCollection<Pedido>('pedidos', 1000),
      listCollection<Loja>('lojas', 300),
      getConfiguracoesFirestore(),
    ]);
    const lojaMap = new Map<number, Loja>();
    for (const l of allLojas) lojaMap.set(l.id, l);

    const existing = parseCaixaMovimentacoes(cfgs);
    const resetAtMs = parseCaixaResetAtMs(cfgs);
    const existingPedidoIds = new Set<number>();
    for (const m of existing) {
      if (
        (m.tipo === 'ENTRADA_PEDIDO' || m.tipo === 'A_RECEBER_ENTREGADOR') &&
        m.pedidoId
      ) {
        existingPedidoIds.add(Number(m.pedidoId));
      }
    }

    const added: CaixaMovimentacao[] = [];
    let totalMigradoCents = 0;
    for (const p of allPedidos) {
      if (resetAtMs > 0) {
        const pMs = Date.parse(p.createdAt || '');
        if (Number.isFinite(pMs) && pMs <= resetAtMs) continue;
      }
      if (existingPedidoIds.has(p.id)) continue;
      const mov = buildPedidoCaixaEntradaMov(p, lojaMap.get(p.lojaId) ?? null);
      if (!mov) continue;
      added.push(mov);
      if (mov.tipo === 'ENTRADA_PEDIDO') {
        totalMigradoCents += toCents(mov.valor);
      }
    }

    if (added.length > 0) {
      const nextList = [...added, ...existing]
        .sort((a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || ''))
        .slice(0, 1500);
      await upsertConfiguracoesFirestore([
        { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
      ]);
      await appendRegistro(
        'CAIXA_MIGRACAO_ENTRADAS',
        `${admNome} migrou ${added.length} pedido(s) pago(s) antigo(s) para Entradas do Caixa (Total em caixa: R$ ${fromCents(totalMigradoCents).toFixed(2)}).`,
        fromCents(totalMigradoCents).toFixed(2)
      );
    }

    return {
      ok: true,
      migrados: added.length,
      totalMigrado: fromCents(totalMigradoCents).toFixed(2),
    } as T;
  }

  if (pathname === '/api/adm/caixa/limpar-saldos' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem zerar os saldos do Caixa.');
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error('Faça login como ADM para limpar os saldos.');
    }
    const pinValid = await verifyCaixaPinFirestore(body.pin);
    if (!pinValid) {
      throw new Error('PIN de pagamento (4 dígitos) incorreto.');
    }
    if (String(body.confirmacao ?? '').trim().toUpperCase() !== 'ZERAR') {
      throw new Error('Digite ZERAR para confirmar a limpeza dos saldos.');
    }

    const zerarClientes = Boolean(body.zerarClientes);
    const admNome = String(
      body.admNome || currentUser.displayName || currentUser.email || 'ADM'
    ).trim();
    const resetIso = nowIso();

    const [lojasList, entsList, pedidosList, clientesList] = await Promise.all([
      listCollection<Loja>('lojas', 500),
      listCollection<Entregador>('entregadores', 500),
      listCollection<Pedido>('pedidos', 1000),
      zerarClientes ? listCollection<Cliente>('clientes', 1000) : Promise.resolve([]),
    ]);

    const commitUpdatesInChunks = async (
      colName: string,
      items: Array<{ id: number | string; patch: Record<string, unknown> }>
    ) => {
      for (let i = 0; i < items.length; i += 350) {
        const chunk = items.slice(i, i + 350);
        const batch = writeBatch(db);
        for (const item of chunk) {
          batch.set(doc(db, colName, String(item.id)), item.patch, { merge: true });
        }
        await batch.commit();
      }
    };

    await commitUpdatesInChunks(
      'lojas',
      lojasList.map((l) => ({
        id: l.id,
        patch: { saldoReceber: '0.00', saldoDevedor: '0.00', totalPago: '0.00' },
      }))
    );

    await commitUpdatesInChunks(
      'entregadores',
      entsList.map((e) => ({
        id: e.id,
        patch: { saldoReceber: '0.00', saldoDevedor: '0.00', totalPago: '0.00' },
      }))
    );

    await commitUpdatesInChunks(
      'pedidos',
      pedidosList
        .filter((p) => !p.pagoLoja || !p.pagoEntregador)
        .map((p) => ({
          id: p.id,
          patch: { pagoLoja: true, pagoEntregador: true },
        }))
    );

    if (zerarClientes && clientesList.length > 0) {
      await commitUpdatesInChunks(
        'clientes',
        clientesList.map((c) => ({
          id: c.id,
          patch: { saldoCreditos: '0.00', saldoBTM: 0, updatedAt: resetIso },
        }))
      );
      const userIdsToZero = Array.from(
        new Set(
          clientesList
            .map((c) => {
              const raw = c as Cliente & { uid?: string; authUid?: string };
              return String(raw.uid || raw.authUid || '').trim();
            })
            .filter(Boolean)
        )
      );
      if (userIdsToZero.length > 0) {
        await commitUpdatesInChunks(
          'users',
          userIdsToZero.map((uid) => ({
            id: uid,
            patch: { saldoCreditos: '0.00', saldoBTM: 0, updatedAt: resetIso },
          }))
        );
      }
    }

    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: '[]' },
      { chave: CAIXA_RESET_AT_CONFIG_KEY, valor: resetIso },
    ]);

    await appendRegistro(
      'CAIXA_LIMPAR_SALDOS',
      `${admNome} zerou todos os saldos do Caixa, ${lojasList.length} loja(s), ${entsList.length} entregador(es)${zerarClientes ? ` e ${clientesList.length} cliente(s)` : ''} para começar do zero.`,
      '0.00'
    );

    return {
      ok: true,
      resetAt: resetIso,
      lojasZeradas: lojasList.length,
      entregadoresZerados: entsList.length,
      clientesZerados: zerarClientes ? clientesList.length : 0,
    } as T;
  }

  if (pathname === '/api/adm/caixa/pagar' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem realizar pagamentos pelo Caixa.');
    const pinValid = await verifyCaixaPinFirestore(body.pin);
    if (!pinValid) {
      throw new Error('PIN de pagamento (4 dígitos) incorreto.');
    }

    const tipo = String(body.tipo ?? '').toUpperCase();
    const id = Number(body.id);
    if (!['LOJA', 'ENTREGADOR'].includes(tipo) || !Number.isInteger(id) || id <= 0) {
      throw new Error('Dados inválidos para pagamento no Caixa.');
    }
    const formaRaw = String(body.formaPagamento ?? 'Pix').trim();
    const formaPagamento: CaixaFormaPagamento =
      formaRaw === 'Dinheiro' || formaRaw === 'Transferência' ? formaRaw : 'Pix';
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();

    const colName = tipo === 'LOJA' ? 'lojas' : 'entregadores';
    const [found, allPedidos, cfgs] = await Promise.all([
      findDocById<{
        id: number;
        nome: string;
        cidade?: string;
        saldoReceber?: string;
        saldoDevedor?: string;
        totalPago?: string;
      }>(colName, id),
      listCollection<Pedido>('pedidos', 1000),
      getConfiguracoesFirestore(),
    ]);
    if (!found) {
      throw new Error(`${tipo === 'LOJA' ? 'Loja' : 'Entregador'} não encontrado.`);
    }

    const curReceberCents = Math.max(0, toCents(found.data.saldoReceber));
    const curDevedorCents = Math.max(0, toCents(found.data.saldoDevedor));
    const netReceberCents = Math.max(0, curReceberCents - curDevedorCents);
    const requestedValor =
      body.valor !== undefined && body.valor !== null && body.valor !== ''
        ? Number(String(body.valor).replace(',', '.'))
        : undefined;
    const payCents =
      requestedValor !== undefined && Number.isFinite(requestedValor) && requestedValor > 0
        ? Math.min(netReceberCents, toCents(requestedValor))
        : netReceberCents;
    if (payCents <= 0) {
      throw new Error(
        curDevedorCents > 0 && curReceberCents > 0
          ? 'O saldo a receber é compensado pelo saldo devedor pendente deste cadastro.'
          : 'Não há saldo a pagar para este cadastro.'
      );
    }

    const existing = parseCaixaMovimentacoes(cfgs);
    const resetAtMs = parseCaixaResetAtMs(cfgs);
    const balance = computeConfirmedCaixaBalanceCents(allPedidos, existing, resetAtMs);

    const linkedPedidos = allPedidos
      .filter((p) =>
        tipo === 'LOJA' ? p.lojaId === id : p.entregadorId === id
      )
      .filter((p) => p.status !== 'CANCELADO')
      .sort((a, b) => Date.parse(b.createdAt || '') - Date.parse(a.createdAt || ''));

    const confirmedLinked = linkedPedidos.filter((p) => isPedidoConfirmedPaid(p));
    const bonusTipo = tipo === 'LOJA' ? 'BONUS_SALDO_LOJA' : 'BONUS_SALDO_ENTREGADOR';
    const hasManualBonus = existing.some(
      (m) => m.tipo === bonusTipo && m.alvoTipo === tipo && m.alvoId === id
    );
    if (linkedPedidos.length > 0 && confirmedLinked.length === 0 && !hasManualBonus) {
      throw new Error(
        'Pagamento bloqueado: o pagamento do cliente ainda não foi confirmado no Caixa.'
      );
    }

    if (balance.saldoCents < payCents) {
      throw new Error(
        `Pagamento bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(
          balance.saldoCents
        )
          .toFixed(2)
          .replace('.', ',')}). Confirme a entrada do pedido do cliente antes de repassar.`
      );
    }

    const pedidosRef: CaixaPedidoClienteRef[] = confirmedLinked.slice(0, 10).map((p) => ({
      pedidoId: p.id,
      clienteNome: String(p.clienteNome || 'Cliente').trim() || 'Cliente',
      valorTotal: fromCents(getPedidoEffectiveTotalCents(p)).toFixed(2),
      formaPagamento: formatCaixaFormaFromPedido(p),
      entrouNoCaixa: getPedidoCaixaInflowCents(p) > 0,
    }));
    const clientePrincipal = pedidosRef[0]?.clienteNome || '';
    const clienteResumo =
      pedidosRef.length > 1
        ? `${clientePrincipal} (+${pedidosRef.length - 1})`
        : clientePrincipal;
    const totalClientePagoCents = pedidosRef.reduce(
      (sum, ref) => sum + toCents(ref.valorTotal),
      0
    );

    const targetRef = doc(db, colName, found.docId);
    const txPaidCents = await runTransaction(db, async (tx) => {
      const freshSnap = await tx.get(targetRef);
      if (!freshSnap.exists()) {
        throw new Error(`${tipo === 'LOJA' ? 'Loja' : 'Entregador'} não encontrado.`);
      }
      const freshData = freshSnap.data() as {
        saldoReceber?: string;
        saldoDevedor?: string;
        totalPago?: string;
      };
      const freshReceberCents = Math.max(0, toCents(freshData.saldoReceber));
      const freshDevedorCents = Math.max(0, toCents(freshData.saldoDevedor));
      const freshTotalPagoCents = Math.max(0, toCents(freshData.totalPago));
      const offsetCents = Math.min(freshReceberCents, freshDevedorCents);
      const freshNetReceber = freshReceberCents - offsetCents;
      const actualPayCents = Math.min(freshNetReceber, payCents);
      if (actualPayCents <= 0) {
        throw new Error('Este saldo já foi pago ou compensado. Atualize a tela.');
      }
      tx.set(
        targetRef,
        {
          saldoReceber: fromCents(Math.max(0, freshNetReceber - actualPayCents)).toFixed(2),
          saldoDevedor: fromCents(Math.max(0, freshDevedorCents - offsetCents)).toFixed(2),
          totalPago: fromCents(freshTotalPagoCents + actualPayCents).toFixed(2),
        },
        { merge: true }
      );
      return actualPayCents;
    });

    const finalValorStr = fromCents(txPaidCents).toFixed(2);
    const finalValorBr = finalValorStr.replace('.', ',');
    const finalMotivo =
      String(body.motivo ?? '').trim() ||
      (tipo === 'LOJA'
        ? `Saída - Repasse Lojista - R$ ${finalValorBr}`
        : `Saída - Repasse Entregador - R$ ${finalValorBr}`);

    const mov: CaixaMovimentacao = {
      id: `cx-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`,
      tipo: tipo === 'LOJA' ? 'PAGAMENTO_LOJA' : 'PAGAMENTO_ENTREGADOR',
      direcao: 'SAIDA',
      valor: finalValorStr,
      dataHora: nowIso(),
      quemFez: admNome,
      paraQuem: found.data.nome,
      motivo: finalMotivo,
      formaPagamento,
      status: 'PAGO',
      alvoId: found.data.id,
      alvoTipo: tipo === 'LOJA' ? 'LOJA' : 'ENTREGADOR',
      cidade: found.data.cidade || '',
      clienteNome: clienteResumo || undefined,
      valorClientePago:
        totalClientePagoCents > 0
          ? fromCents(totalClientePagoCents).toFixed(2)
          : undefined,
      pedidosRef: pedidosRef.length > 0 ? pedidosRef : undefined,
    };

    const freshCfgsAfterPay = await getConfiguracoesFirestore();
    const freshExistingPay = parseCaixaMovimentacoes(freshCfgsAfterPay);
    const nextList = [mov, ...freshExistingPay].slice(0, 1500);
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
    ]);

    await appendRegistro(
      tipo === 'LOJA' ? 'CAIXA_PAGAMENTO_LOJA' : 'CAIXA_PAGAMENTO_ENTREGADOR',
      `${admNome} pagou R$ ${finalValorStr} para ${found.data.nome} via ${formaPagamento}.${
        clienteResumo
          ? ` Cliente ${clienteResumo} pagou R$ ${fromCents(totalClientePagoCents).toFixed(2)}.`
          : ''
      } Motivo: ${finalMotivo}`,
      finalValorStr
    );
    return { ok: true, movimentacao: mov } as T;
  }

  if (pathname === '/api/adm/caixa/receber-debito' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem registrar recebimento de débito no Caixa.');
    const pinValid = await verifyCaixaPinFirestore(body.pin);
    if (!pinValid) {
      throw new Error('PIN de pagamento (4 dígitos) incorreto.');
    }

    const tipo = String(body.tipo ?? '').toUpperCase();
    const id = Number(body.id);
    const rawValor = Number(String(body.valor ?? '').replace(',', '.'));
    const formaRaw = String(body.formaPagamento ?? 'Pix').trim();
    const formaPagamento: CaixaFormaPagamento =
      formaRaw === 'Dinheiro' || formaRaw === 'Transferência' ? formaRaw : 'Pix';
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();

    if (tipo !== 'LOJA' && tipo !== 'ENTREGADOR') {
      throw new Error('Tipo inválido (LOJA ou ENTREGADOR).');
    }
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('ID inválido.');
    }
    if (!Number.isFinite(rawValor) || rawValor <= 0) {
      throw new Error('Informe um valor válido maior que zero.');
    }

    const colName = tipo === 'LOJA' ? 'lojas' : 'entregadores';
    const found = await findDocById<{
      id: number;
      nome: string;
      cidade?: string;
      saldoDevedor?: string;
    }>(colName, id);
    if (!found) {
      throw new Error(`${tipo === 'LOJA' ? 'Loja' : 'Entregador'} não encontrado.`);
    }

    const reqCents = toCents(rawValor);
    const targetRef = doc(db, colName, found.docId);
    const txReceivedCents = await runTransaction(db, async (tx) => {
      const freshSnap = await tx.get(targetRef);
      if (!freshSnap.exists()) {
        throw new Error(`${tipo === 'LOJA' ? 'Loja' : 'Entregador'} não encontrado.`);
      }
      const freshData = freshSnap.data() as { saldoDevedor?: string };
      const freshDevedorCents = Math.max(0, toCents(freshData.saldoDevedor));
      const actualRecvCents = Math.min(freshDevedorCents, reqCents);
      if (actualRecvCents <= 0) {
        throw new Error('Não há débito pendente para receber deste cadastro.');
      }
      tx.set(
        targetRef,
        {
          saldoDevedor: fromCents(Math.max(0, freshDevedorCents - actualRecvCents)).toFixed(2),
          updatedAt: nowIso(),
        },
        { merge: true }
      );
      return actualRecvCents;
    });

    const cfgs = await getConfiguracoesFirestore();
    const existing = parseCaixaMovimentacoes(cfgs);
    const finalValorStr = fromCents(txReceivedCents).toFixed(2);
    const finalValorBr = finalValorStr.replace('.', ',');
    const finalMotivo =
      String(body.motivo ?? '').trim() ||
      (tipo === 'LOJA'
        ? `Recebimento de débito - Lojista ${found.data.nome} - R$ ${finalValorBr}`
        : `Recebimento de débito - Entregador ${found.data.nome} - R$ ${finalValorBr}`);

    const mov: CaixaMovimentacao = {
      id: `cx-recv-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`,
      tipo: tipo === 'LOJA' ? 'RECEBIMENTO_LOJA' : 'RECEBIMENTO_ENTREGADOR',
      direcao: 'ENTRADA',
      valor: finalValorStr,
      dataHora: nowIso(),
      quemFez: admNome,
      paraQuem: `Caixa BTMFood (${found.data.nome})`,
      motivo: finalMotivo,
      formaPagamento,
      status: 'RECEBIDO',
      alvoId: found.data.id,
      alvoTipo: tipo === 'LOJA' ? 'LOJA' : 'ENTREGADOR',
      ...(tipo === 'LOJA' ? { lojaId: found.data.id, lojaNome: found.data.nome } : {}),
      cidade: found.data.cidade || '',
    };

    const nextList = [mov, ...existing].slice(0, 1500);
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
    ]);

    await appendRegistro(
      tipo === 'LOJA' ? 'CAIXA_RECEBIMENTO_LOJA' : 'CAIXA_RECEBIMENTO_ENTREGADOR',
      `${admNome} recebeu débito de R$ ${finalValorStr} de ${found.data.nome} via ${formaPagamento}. Motivo: ${finalMotivo}`,
      finalValorStr
    );
    return { ok: true, movimentacao: mov } as T;
  }

  if (pathname === '/api/adm/caixa/devolver-cliente' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem registrar devolução no Caixa.');
    const pinValid = await verifyCaixaPinFirestore(body.pin);
    if (!pinValid) {
      throw new Error('PIN de pagamento (4 dígitos) incorreto.');
    }

    const pedidoId = Number(body.pedidoId);
    const rawValor = Number(String(body.valor ?? '').replace(',', '.'));
    const motivo = String(body.motivo ?? '').trim();
    const formaRaw = String(body.formaDevolucao ?? 'Pix').trim();
    const formaPagamento: CaixaFormaPagamento =
      formaRaw === 'Estorno' || formaRaw === 'Crédito no App' ? formaRaw : 'Pix';
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();

    if (!Number.isInteger(pedidoId) || pedidoId <= 0) {
      throw new Error('Pedido inválido para devolução.');
    }
    if (!motivo || motivo.length < 3) {
      throw new Error('Informe o motivo da devolução/reembolso.');
    }
    if (!Number.isFinite(rawValor) || rawValor <= 0) {
      throw new Error('Informe um valor válido maior que zero para devolução.');
    }

    const foundPedido = await findDocById<Pedido>('pedidos', pedidoId);
    if (!foundPedido) {
      throw new Error('Pedido não encontrado.');
    }
    const pedido = foundPedido.data;
    const refundElig = getPedidoRefundEligibility(pedido);
    if (!refundElig.canRefund || refundElig.refundableCents <= 0) {
      throw new Error(
        refundElig.blockedReason ||
          'Este pedido não teve pagamento concluído pelo cliente e não pode gerar devolução.'
      );
    }

    const totalPedidoCents = refundElig.refundableCents;
    const valorDevolucaoCents = Math.min(totalPedidoCents, toCents(rawValor));
    if (valorDevolucaoCents <= 0) {
      throw new Error('Valor de devolução inválido.');
    }

    const cfgs = await getConfiguracoesFirestore();
    const existing = parseCaixaMovimentacoes(cfgs);
    if (
      existing.some(
        (m) => m.tipo === 'DEVOLUCAO_CLIENTE' && Number(m.pedidoId) === pedido.id
      )
    ) {
      throw new Error(`O Pedido #${pedido.id} já foi devolvido/reembolsado.`);
    }

    const valorStr = fromCents(valorDevolucaoCents).toFixed(2);
    const [lojaFound, entFound, cliFound] = await Promise.all([
      findDocById<Loja>('lojas', pedido.lojaId),
      pedido.entregadorId
        ? findDocById<Entregador>('entregadores', pedido.entregadorId)
        : Promise.resolve(null),
      formaPagamento === 'Crédito no App' && pedido.clienteId
        ? resolveClienteDocForSaldo(pedido.clienteId)
        : Promise.resolve(null),
    ]);

    const ts = nowIso();
    const pedidoRef = doc(db, 'pedidos', foundPedido.docId);
    const lojaRef = lojaFound ? doc(db, 'lojas', lojaFound.docId) : null;
    const entRef = entFound ? doc(db, 'entregadores', entFound.docId) : null;
    const cliRef = cliFound ? doc(db, 'clientes', cliFound.docId) : null;
    const resolvedCliUid = String(
      cliFound?.data.uid || cliFound?.data.authUid || ''
    ).trim();
    const userRef = resolvedCliUid ? doc(db, 'users', resolvedCliUid) : null;
    const devolucaoLockRef = doc(db, 'transacoesSaldo', `devolucao_${pedido.id}`);

    const refundTx = await runTransaction(db, async (tx) => {
      const [lockSnap, pSnap, lSnap, eSnap, cSnap] = await Promise.all([
        tx.get(devolucaoLockRef),
        tx.get(pedidoRef),
        lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
        entRef ? tx.get(entRef) : Promise.resolve(null),
        cliRef ? tx.get(cliRef) : Promise.resolve(null),
      ]);

      if (lockSnap.exists()) {
        throw new Error(`O Pedido #${pedido.id} já foi devolvido/reembolsado.`);
      }
      if (!pSnap.exists()) {
        throw new Error('Pedido não encontrado.');
      }
      const freshPedido = pSnap.data() as Pedido;
      const freshRefundElig = getPedidoRefundEligibility(freshPedido, false);
      if (!freshRefundElig.canRefund || freshRefundElig.refundableCents <= 0) {
        throw new Error(
          freshRefundElig.blockedReason ||
            'Pagamento não concluído pelo cliente. Devolução bloqueada.'
        );
      }

      let txDescontoLojistaCents = 0;
      let txDescontoEntregadorCents = 0;
      const pedidoPatch: Record<string, unknown> = {
        status: freshPedido.status === 'CANCELADO' ? 'CANCELADO' : 'DEVOLVIDO',
        devolucaoStatus: 'DEVOLVIDO',
        devolucaoResolvidaEm: ts,
        devolucaoValorAjuste: valorStr,
        updatedAt: ts,
      };

      // Rateio exato do reembolso (Zero Prejuízo):
      // - Desconta da loja apenas o valor líquido que ela efetivamente recebeu (considerando taxa de espera).
      // - Desconta do entregador apenas o frete/espera recebido (NUNCA mexe na gorjeta do entregador e
      //   preserva os 75% de retorno caso o pedido já tenha sido devolvido fisicamente à loja).
      // - Mantém pagoLoja/pagoEntregador como registro histórico para auditoria exata no Caixa.
      const settledFresh = getPedidoSettledPartyDeltas(freshPedido);
      let remainingRefundCents = valorDevolucaoCents;

      const storeReversalCapCents = Math.max(
        0,
        Math.max(0, toCents(freshPedido.valorLoja)) - settledFresh.waitFeeCents
      );
      if (
        freshPedido.pagoLoja &&
        lojaRef &&
        lSnap?.exists() &&
        storeReversalCapCents > 0 &&
        remainingRefundCents > 0
      ) {
        txDescontoLojistaCents = Math.min(remainingRefundCents, storeReversalCapCents);
        remainingRefundCents = Math.max(0, remainingRefundCents - txDescontoLojistaCents);
        const lData = lSnap.data() as Loja;
        const settledStoreRev = applySignedDeltaToReceberDevedor(
          Math.max(0, toCents(lData.saldoReceber)),
          Math.max(0, toCents(lData.saldoDevedor)),
          -txDescontoLojistaCents
        );
        tx.set(
          lojaRef,
          {
            saldoReceber: fromCents(settledStoreRev.nextReceberCents).toFixed(2),
            saldoDevedor: fromCents(settledStoreRev.nextDevedorCents).toFixed(2),
            updatedAt: ts,
          },
          { merge: true }
        );
      }

      const isAlreadyPhysicalReturn = freshPedido.status === 'DEVOLVIDO';
      const driverReversalCapCents =
        freshPedido.pagoEntregador && !isAlreadyPhysicalReturn
          ? Math.max(0, toCents(freshPedido.valorEntregador)) +
            (freshPedido.entregadorOrigem !== 'PROPRIO' ? settledFresh.waitFeeCents : 0)
          : 0;
      if (
        freshPedido.entregadorId &&
        entRef &&
        eSnap?.exists() &&
        driverReversalCapCents > 0 &&
        remainingRefundCents > 0
      ) {
        const eData = eSnap.data() as Entregador;
        txDescontoEntregadorCents = Math.min(remainingRefundCents, driverReversalCapCents);
        remainingRefundCents = Math.max(0, remainingRefundCents - txDescontoEntregadorCents);
        const settledEntRev = applySignedDeltaToReceberDevedor(
          Math.max(0, toCents(eData.saldoReceber)),
          Math.max(0, toCents(eData.saldoDevedor)),
          -txDescontoEntregadorCents
        );
        tx.set(
          entRef,
          {
            saldoReceber: fromCents(settledEntRev.nextReceberCents).toFixed(2),
            saldoDevedor: fromCents(settledEntRev.nextDevedorCents).toFixed(2),
            updatedAt: ts,
          },
          { merge: true }
        );
      }

      // Se devolução for em Crédito no App, credita atomicamente em clientes + users + extrato
      let saldoAntesNum = 0;
      let saldoDepoisNum = 0;
      if (formaPagamento === 'Crédito no App' && cliRef && cSnap?.exists()) {
        const curCredCents = readSaldoCentsFromClienteDoc(
          cSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
        );
        const nextCredCents = curCredCents + valorDevolucaoCents;
        saldoAntesNum = fromCents(curCredCents);
        saldoDepoisNum = fromCents(nextCredCents);
        const nextCredStr = saldoDepoisNum.toFixed(2);
        tx.set(
          cliRef,
          {
            saldoCreditos: nextCredStr,
            saldoBTM: saldoDepoisNum,
            updatedAt: ts,
          },
          { merge: true }
        );
        if (userRef) {
          tx.set(
            userRef,
            {
              saldoCreditos: nextCredStr,
              saldoBTM: saldoDepoisNum,
              updatedAt: ts,
            },
            { merge: true }
          );
        }
      }

      const valorBr = valorStr.replace('.', ',');
      const saldoDepoisBr = saldoDepoisNum.toFixed(2).replace('.', ',');
      const ledgerPayload = {
        id: `devolucao_${pedido.id}`,
        tipo: 'devolucao_cliente',
        clienteId: cliFound?.data.id ?? pedido.clienteId ?? null,
        clienteDocId: cliFound?.docId ?? null,
        userId: resolvedCliUid || null,
        pedidoId: pedido.id,
        valorCreditado: formaPagamento === 'Crédito no App' ? fromCents(valorDevolucaoCents) : 0,
        valorDevolvido: fromCents(valorDevolucaoCents),
        formaDevolucao: formaPagamento,
        saldoAntes: saldoAntesNum,
        saldoDepois: saldoDepoisNum,
        descricao:
          formaPagamento === 'Crédito no App'
            ? `Reembolso - Pedido #${pedido.id} - +R$ ${valorBr} - Saldo atual R$ ${saldoDepoisBr}`
            : `Devolução (${formaPagamento}) - Pedido #${pedido.id} - R$ ${valorBr}`,
        data: ts,
        createdAt: ts,
      };
      tx.set(devolucaoLockRef, ledgerPayload);
      if (formaPagamento === 'Crédito no App' && resolvedCliUid) {
        const userExtratoRef = doc(
          db,
          'users',
          resolvedCliUid,
          'extratoSaldo',
          `devolucao_${pedido.id}`
        );
        tx.set(userExtratoRef, ledgerPayload);
      }

      tx.set(pedidoRef, pedidoPatch, { merge: true });

      return {
        descontoLojistaCents: txDescontoLojistaCents,
        descontoEntregadorCents: txDescontoEntregadorCents,
      };
    });

    const descontoLojistaCents = refundTx.descontoLojistaCents;
    const descontoEntregadorCents = refundTx.descontoEntregadorCents;

    const mov: CaixaMovimentacao = {
      id: `cx-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`,
      tipo: 'DEVOLUCAO_CLIENTE',
      direcao: 'DEVOLUCAO',
      valor: valorStr,
      dataHora: nowIso(),
      quemFez: admNome,
      paraQuem: pedido.clienteNome || `Cliente #${pedido.clienteId ?? ''}`,
      motivo,
      formaPagamento,
      status: 'DEVOLVIDO',
      alvoId: pedido.clienteId ?? null,
      alvoTipo: 'CLIENTE',
      pedidoId: pedido.id,
      lojaId: pedido.lojaId,
      lojaNome: lojaFound?.data.nome || `Loja #${pedido.lojaId}`,
      cidade: lojaFound?.data.cidade || '',
      clienteNome: pedido.clienteNome || `Cliente #${pedido.clienteId ?? ''}`,
      valorClientePago: fromCents(totalPedidoCents).toFixed(2),
      descontoLojista: fromCents(descontoLojistaCents).toFixed(2),
      descontoEntregador: fromCents(descontoEntregadorCents).toFixed(2),
    };

    const freshCfgsAfterRefund = await getConfiguracoesFirestore();
    const freshExistingRefund = parseCaixaMovimentacoes(freshCfgsAfterRefund);
    const nextList = [mov, ...freshExistingRefund].slice(0, 1500);
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
    ]);

    await appendRegistro(
      'CAIXA_DEVOLUCAO_CLIENTE',
      `${admNome} devolveu R$ ${valorStr} ao cliente ${mov.paraQuem} (Pedido #${pedido.id}) via ${formaPagamento}. Desconto no lojista: R$ ${mov.descontoLojista}${
        descontoEntregadorCents > 0
          ? ` · Desconto no entregador: R$ ${mov.descontoEntregador}`
          : ''
      }. Motivo: ${motivo}`,
      valorStr
    );
    return { ok: true, movimentacao: mov } as T;
  }

  if (pathname === '/api/adm/caixa/estornar-devolucao-indevida' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem estornar devolução indevida no Caixa.');
    const pinValid = await verifyCaixaPinFirestore(body.pin);
    if (!pinValid) {
      throw new Error('PIN de pagamento (4 dígitos) incorreto.');
    }

    const movId = String(body.movId ?? '').trim();
    const targetPedidoId = Number(body.pedidoId ?? 0);
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();

    const cfgs = await getConfiguracoesFirestore();
    const existing = parseCaixaMovimentacoes(cfgs);
    const targetMov = existing.find(
      (m) =>
        m.tipo === 'DEVOLUCAO_CLIENTE' &&
        ((movId && m.id === movId) ||
          (targetPedidoId > 0 && Number(m.pedidoId) === targetPedidoId))
    );
    if (!targetMov) {
      throw new Error('Lançamento de devolução não encontrado no Caixa.');
    }

    const resolvedPedidoId = Number(targetMov.pedidoId ?? targetPedidoId ?? 0);
    const valCents = Math.max(0, toCents(targetMov.valor));
    const descLojaCents = Math.max(0, toCents(targetMov.descontoLojista));
    const descEntCents = Math.max(0, toCents(targetMov.descontoEntregador));

    const foundPedido =
      resolvedPedidoId > 0 ? await findDocById<Pedido>('pedidos', resolvedPedidoId) : null;
    const [lojaFound, entFound, cliFound] = await Promise.all([
      foundPedido?.data.lojaId
        ? findDocById<Loja>('lojas', foundPedido.data.lojaId)
        : targetMov.lojaId
        ? findDocById<Loja>('lojas', Number(targetMov.lojaId))
        : Promise.resolve(null),
      foundPedido?.data.entregadorId
        ? findDocById<Entregador>('entregadores', foundPedido.data.entregadorId)
        : Promise.resolve(null),
      targetMov.formaPagamento === 'Crédito no App' &&
      (foundPedido?.data.clienteId || targetMov.alvoId)
        ? resolveClienteDocForSaldo(
            Number(foundPedido?.data.clienteId || targetMov.alvoId)
          )
        : Promise.resolve(null),
    ]);

    const ts = nowIso();
    const pedidoRef = foundPedido ? doc(db, 'pedidos', foundPedido.docId) : null;
    const lojaRef = lojaFound ? doc(db, 'lojas', lojaFound.docId) : null;
    const entRef = entFound ? doc(db, 'entregadores', entFound.docId) : null;
    const cliRef = cliFound ? doc(db, 'clientes', cliFound.docId) : null;
    const resolvedCliUid = String(
      cliFound?.data.uid || cliFound?.data.authUid || ''
    ).trim();
    const userRef = resolvedCliUid ? doc(db, 'users', resolvedCliUid) : null;
    const devolucaoLockRef =
      resolvedPedidoId > 0 ? doc(db, 'transacoesSaldo', `devolucao_${resolvedPedidoId}`) : null;

    await runTransaction(db, async (tx) => {
      const [lockSnap, pSnap, lSnap, eSnap, cSnap] = await Promise.all([
        devolucaoLockRef ? tx.get(devolucaoLockRef) : Promise.resolve(null),
        pedidoRef ? tx.get(pedidoRef) : Promise.resolve(null),
        lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
        entRef ? tx.get(entRef) : Promise.resolve(null),
        cliRef ? tx.get(cliRef) : Promise.resolve(null),
      ]);

      if (devolucaoLockRef && lockSnap?.exists()) {
        tx.delete(devolucaoLockRef);
      }

      if (
        targetMov.formaPagamento === 'Crédito no App' &&
        valCents > 0 &&
        cliRef &&
        cSnap?.exists()
      ) {
        const curCredCents = readSaldoCentsFromClienteDoc(
          cSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
        );
        const nextCredCents = Math.max(0, curCredCents - valCents);
        const nextCredNum = fromCents(nextCredCents);
        const nextCredStr = nextCredNum.toFixed(2);
        tx.set(
          cliRef,
          {
            saldoCreditos: nextCredStr,
            saldoBTM: nextCredNum,
            updatedAt: ts,
          },
          { merge: true }
        );
        if (userRef) {
          tx.set(
            userRef,
            {
              saldoCreditos: nextCredStr,
              saldoBTM: nextCredNum,
              updatedAt: ts,
            },
            { merge: true }
          );
        }
        if (resolvedCliUid && resolvedPedidoId > 0) {
          tx.delete(
            doc(db, 'users', resolvedCliUid, 'extratoSaldo', `devolucao_${resolvedPedidoId}`)
          );
        }
      }

      if (descLojaCents > 0 && lojaRef && lSnap?.exists()) {
        const lData = lSnap.data() as Loja;
        const restoredLoja = applySignedDeltaToReceberDevedor(
          Math.max(0, toCents(lData.saldoReceber)),
          Math.max(0, toCents(lData.saldoDevedor)),
          descLojaCents
        );
        tx.set(
          lojaRef,
          {
            saldoReceber: fromCents(restoredLoja.nextReceberCents).toFixed(2),
            saldoDevedor: fromCents(restoredLoja.nextDevedorCents).toFixed(2),
            updatedAt: ts,
          },
          { merge: true }
        );
      }

      if (descEntCents > 0 && entRef && eSnap?.exists()) {
        const eData = eSnap.data() as Entregador;
        const restoredEnt = applySignedDeltaToReceberDevedor(
          Math.max(0, toCents(eData.saldoReceber)),
          Math.max(0, toCents(eData.saldoDevedor)),
          descEntCents
        );
        tx.set(
          entRef,
          {
            saldoReceber: fromCents(restoredEnt.nextReceberCents).toFixed(2),
            saldoDevedor: fromCents(restoredEnt.nextDevedorCents).toFixed(2),
            updatedAt: ts,
          },
          { merge: true }
        );
      }

      if (pedidoRef && pSnap?.exists()) {
        const freshP = pSnap.data() as Pedido;
        const elig = getPedidoRefundEligibility(freshP);
        tx.set(
          pedidoRef,
          {
            status:
              freshP.status === 'DEVOLVIDO' && !elig.wasPaid ? 'CANCELADO' : freshP.status,
            devolucaoStatus: '',
            devolucaoResolvidaEm: null,
            devolucaoValorAjuste: '0.00',
            updatedAt: ts,
          },
          { merge: true }
        );
      }
    });

    const nextList = existing.filter((m) => m.id !== targetMov.id);
    await upsertConfiguracoesFirestore([
      { chave: CAIXA_MOVIMENTACOES_CONFIG_KEY, valor: JSON.stringify(nextList) },
    ]);

    const valorStr = fromCents(valCents).toFixed(2);
    await appendRegistro(
      'CAIXA_ESTORNO_DEVOLUCAO_INDEVIDA',
      `${admNome} removeu devolução indevida de R$ ${valorStr} (${targetMov.formaPagamento}) do Pedido #${resolvedPedidoId} (${targetMov.paraQuem}) sem pagamento confirmado pelo cliente, restaurando o saldo do Caixa.`,
      valorStr
    );

    return { ok: true, removedMovId: targetMov.id, valorRestaurado: valorStr } as T;
  }

  const saldoEntMatch = pathname.match(/^\/api\/adm\/entregadores\/(\d+)\/saldo$/);
  if (saldoEntMatch && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem ajustar saldo de entregador.');
    const admPassword = String(body.admPassword ?? '');
    const ok = await verifyAdmMasterPassword(admPassword);
    if (!ok) throw new Error('Senha ADM incorreta.');
    const entId = Number(saldoEntMatch[1]);
    const found = await findDocById<Entregador>('entregadores', entId);
    if (!found) throw new Error('Entregador não encontrado.');
    const antesCents = Math.max(0, toCents(found.data.saldoReceber));
    const depoisCents = Math.max(0, toCents(Number(body.saldoReceber ?? 0)));
    const deltaCents = depoisCents - antesCents;
    const saldoReceber = fromCents(depoisCents).toFixed(2);
    const totalPago = toFixedMoney(Number(body.liberadoReceber ?? 0));
    const tsSaldo = nowIso();
    const quemMexeu = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();
    await putDoc('entregadores', found.docId, { saldoReceber, totalPago, updatedAt: tsSaldo });
    if (deltaCents !== 0) {
      const cfgsSaldo = await getConfiguracoesFirestore();
      const existingAtd = parseAtendimentoSaldoMovs(cfgsSaldo);
      const existingCaixa = parseCaixaMovimentacoes(cfgsSaldo);
      const movId = `atd-ent-saldo-${entId}-${Date.now()}`;
      const absStr = fromCents(Math.abs(deltaCents)).toFixed(2);
      const antesStr = fromCents(antesCents).toFixed(2);
      const isIncrease = deltaCents > 0;
      const atdMov: AtendimentoSaldoMov = {
        id: movId,
        alvoTipo: 'ENTREGADOR',
        alvoId: entId,
        alvoNome: found.data.nome,
        operacao: isIncrease ? 'DAR' : 'EDITAR',
        valorDelta: fromCents(deltaCents).toFixed(2),
        saldoAntes: antesStr,
        saldoDepois: saldoReceber,
        motivo: String(body.motivo ?? '').trim() || 'Ajuste manual de saldo pelo ADM',
        quemMexeu,
        dataHora: tsSaldo,
      };
      const caixaMov: CaixaMovimentacao = {
        id: `cx-${movId}`,
        tipo: isIncrease ? 'BONUS_SALDO_ENTREGADOR' : 'AJUSTE_SALDO_ENTREGADOR',
        direcao: isIncrease ? 'SAIDA' : 'ENTRADA',
        valor: absStr,
        dataHora: tsSaldo,
        quemFez: quemMexeu,
        paraQuem: isIncrease
          ? `${found.data.nome} (Entregador)`
          : `Caixa BTMFood (${found.data.nome})`,
        motivo: `${
          isIncrease
            ? 'Saída - Saldo adicionado ao Entregador'
            : 'Estorno - Redução de saldo do Entregador'
        } ${found.data.nome} · Antes: R$ ${antesStr.replace('.', ',')} → Agora: R$ ${saldoReceber.replace('.', ',')}${
          atdMov.motivo ? ` · Motivo: ${atdMov.motivo}` : ''
        }`,
        formaPagamento: 'Crédito no App',
        status: isIncrease ? 'PAGO' : 'RECEBIDO',
        alvoTipo: 'ENTREGADOR',
        alvoId: entId,
        ...(found.data.cidade ? { cidade: found.data.cidade } : {}),
      };
      await upsertConfiguracoesFirestore([
        {
          chave: ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
          valor: JSON.stringify([atdMov, ...existingAtd].slice(0, 600)),
        },
        {
          chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
          valor: JSON.stringify([caixaMov, ...existingCaixa].slice(0, 1500)),
        },
      ]);
    }
    await appendRegistro(
      'AJUSTE_SALDO_ENTREGADOR',
      `Saldo ajustado de ${found.data.nome}: a receber R$ ${saldoReceber} / liberado R$ ${totalPago}.`,
      saldoReceber
    );
    return { ok: true, saldoReceber, totalPago } as T;
  }

  // Central de Atendimentos: Editar / Dar / Zerar saldo com registro de quem mexeu + data e hora + lançamento no Caixa
  if (pathname === '/api/adm/atendimentos/saldo' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem alterar saldos pelo painel.');
    const alvoTipo = String(body.alvoTipo ?? '').trim().toUpperCase();
    const alvoId = Number(body.alvoId);
    const operacao = String(body.operacao ?? '').trim().toUpperCase();
    const valorNum = Number(body.valor ?? 0);
    const motivoInput = String(body.motivo ?? '').trim().slice(0, 220);
    const quemMexeu = String(
      body.admNome ||
        auth.currentUser?.displayName ||
        auth.currentUser?.email ||
        'ADM'
    )
      .trim()
      .slice(0, 120);

    if (
      alvoTipo !== 'CLIENTE' &&
      alvoTipo !== 'LOJA' &&
      alvoTipo !== 'ENTREGADOR'
    ) {
      throw new Error('Tipo de cadastro inválido.');
    }
    if (!Number.isInteger(alvoId) || alvoId <= 0) {
      throw new Error('Cadastro inválido.');
    }
    if (operacao !== 'EDITAR' && operacao !== 'DAR' && operacao !== 'ZERAR') {
      throw new Error('Operação de saldo inválida.');
    }

    const valorCents = Math.max(0, toCents(valorNum));
    if (operacao === 'DAR' && valorCents <= 0) {
      throw new Error('Informe um valor maior que R$ 0,00 para dar saldo.');
    }
    if (operacao === 'EDITAR' && (!Number.isFinite(valorNum) || valorNum < 0)) {
      throw new Error('Informe um valor válido (R$ 0,00 ou maior).');
    }

    const ts = nowIso();
    const movId = `atd-saldo-${alvoTipo.toLowerCase()}-${alvoId}-${Date.now()}`;
    let alvoNome = '';
    let alvoCidade = '';
    let saldoAntesCents = 0;
    let saldoDepoisCents = 0;
    let deltaCents = 0;

    if (alvoTipo === 'CLIENTE') {
      const found = await resolveClienteDocForSaldo(String(alvoId));
      if (!found) throw new Error('Cliente não encontrado.');
      alvoNome = found.data.nome || `Cliente #${alvoId}`;
      const clienteRef = doc(db, 'clientes', found.docId);
      const resolvedUserUid = String(
        found.data.uid || found.data.authUid || ''
      ).trim();
      const userRef = resolvedUserUid ? doc(db, 'users', resolvedUserUid) : null;
      const ledgerRef = doc(db, 'transacoesSaldo', movId);

      const txRes = await runTransaction(db, async (tx) => {
        const snap = await tx.get(clienteRef);
        if (!snap.exists()) throw new Error('Cliente não encontrado.');
        const curCents = readSaldoCentsFromClienteDoc(
          snap.data() as Partial<Cliente & { saldoBTM?: number | string }>
        );
        const nextCents =
          operacao === 'DAR'
            ? curCents + valorCents
            : operacao === 'ZERAR'
            ? 0
            : valorCents;
        const dCents = nextCents - curCents;
        const nextNum = fromCents(nextCents);
        const nextStr = nextNum.toFixed(2);
        const deltaNum = fromCents(dCents);

        tx.set(
          clienteRef,
          {
            saldoCreditos: nextStr,
            saldoBTM: nextNum,
            updatedAt: ts,
          },
          { merge: true }
        );
        if (userRef) {
          tx.set(
            userRef,
            {
              saldoCreditos: nextStr,
              saldoBTM: nextNum,
              updatedAt: ts,
            },
            { merge: true }
          );
        }

        const opLabel =
          operacao === 'DAR'
            ? 'Crédito dado pelo ADM'
            : operacao === 'ZERAR'
            ? 'Saldo zerado pelo ADM'
            : 'Saldo editado pelo ADM';
        const desc = `${opLabel} (${quemMexeu})${
          motivoInput ? ` · ${motivoInput}` : ''
        } — Antes: R$ ${fromCents(curCents).toFixed(2).replace('.', ',')} → Agora: R$ ${nextStr.replace('.', ',')}`;

        const ledgerPayload = {
          id: movId,
          tipo:
            operacao === 'DAR'
              ? 'credito_manual_adm'
              : operacao === 'ZERAR'
              ? 'zerar_saldo_adm'
              : 'ajuste_saldo_adm',
          clienteId: found.data.id ?? alvoId,
          clienteDocId: found.docId,
          userId: resolvedUserUid || null,
          valorDelta: deltaNum,
          saldoAntes: fromCents(curCents),
          saldoDepois: nextNum,
          quemMexeu,
          motivo: motivoInput || opLabel,
          descricao: desc,
          data: ts,
          createdAt: ts,
        };
        tx.set(ledgerRef, ledgerPayload);
        if (resolvedUserUid) {
          tx.set(
            doc(db, 'users', resolvedUserUid, 'extratoSaldo', movId),
            ledgerPayload
          );
        }
        return { curCents, nextCents, dCents };
      });
      saldoAntesCents = txRes.curCents;
      saldoDepoisCents = txRes.nextCents;
      deltaCents = txRes.dCents;
    } else {
      const colName = alvoTipo === 'LOJA' ? 'lojas' : 'entregadores';
      const found = await findDocById<{
        id: number;
        nome: string;
        cidade?: string;
        saldoReceber?: string;
      }>(colName, alvoId);
      if (!found) {
        throw new Error(
          alvoTipo === 'LOJA' ? 'Loja não encontrada.' : 'Entregador não encontrado.'
        );
      }
      alvoNome = found.data.nome || `${alvoTipo} #${alvoId}`;
      alvoCidade = String(found.data.cidade || '').trim();
      const targetRef = doc(db, colName, found.docId);

      const txRes = await runTransaction(db, async (tx) => {
        const snap = await tx.get(targetRef);
        if (!snap.exists()) {
          throw new Error(
            alvoTipo === 'LOJA' ? 'Loja não encontrada.' : 'Entregador não encontrado.'
          );
        }
        const curCents = Math.max(
          0,
          toCents((snap.data() as { saldoReceber?: string }).saldoReceber)
        );
        const nextCents =
          operacao === 'DAR'
            ? curCents + valorCents
            : operacao === 'ZERAR'
            ? 0
            : valorCents;
        const dCents = nextCents - curCents;
        tx.set(
          targetRef,
          {
            saldoReceber: fromCents(nextCents).toFixed(2),
            updatedAt: ts,
          },
          { merge: true }
        );
        return { curCents, nextCents, dCents };
      });
      saldoAntesCents = txRes.curCents;
      saldoDepoisCents = txRes.nextCents;
      deltaCents = txRes.dCents;
    }

    const opText =
      operacao === 'DAR'
        ? `Adicionou R$ ${fromCents(valorCents).toFixed(2).replace('.', ',')}`
        : operacao === 'ZERAR'
        ? 'Zerou saldo'
        : `Editou saldo para R$ ${fromCents(saldoDepoisCents).toFixed(2).replace('.', ',')}`;

    const mov: AtendimentoSaldoMov = {
      id: movId,
      alvoTipo: alvoTipo as AtendimentoSaldoMov['alvoTipo'],
      alvoId,
      alvoNome,
      operacao: operacao as AtendimentoSaldoMov['operacao'],
      valorDelta: fromCents(deltaCents).toFixed(2),
      saldoAntes: fromCents(saldoAntesCents).toFixed(2),
      saldoDepois: fromCents(saldoDepoisCents).toFixed(2),
      motivo: motivoInput || opText,
      quemMexeu,
      dataHora: ts,
    };

    const cfgs = await getConfiguracoesFirestore();
    const existingMovs = parseAtendimentoSaldoMovs(cfgs);
    const configUpdates: Array<{ chave: string; valor: string }> = [
      {
        chave: ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
        valor: JSON.stringify([mov, ...existingMovs].slice(0, 600)),
      },
    ];

    // Contabiliza automaticamente no Caixa e no Extrato do Caixa sempre que houver variação real de saldo
    if (deltaCents !== 0) {
      const existingCaixaMovs = parseCaixaMovimentacoes(cfgs);
      const isIncrease = deltaCents > 0;
      const absValorStr = fromCents(Math.abs(deltaCents)).toFixed(2);
      const alvoLabel =
        alvoTipo === 'LOJA'
          ? 'Loja'
          : alvoTipo === 'ENTREGADOR'
          ? 'Entregador'
          : 'Cliente';
      const caixaTipo: CaixaMovimentacao['tipo'] = isIncrease
        ? alvoTipo === 'LOJA'
          ? 'BONUS_SALDO_LOJA'
          : alvoTipo === 'ENTREGADOR'
          ? 'BONUS_SALDO_ENTREGADOR'
          : 'BONUS_SALDO_CLIENTE'
        : alvoTipo === 'LOJA'
        ? 'AJUSTE_SALDO_LOJA'
        : alvoTipo === 'ENTREGADOR'
        ? 'AJUSTE_SALDO_ENTREGADOR'
        : 'AJUSTE_SALDO_CLIENTE';

      const acaoDescricao = isIncrease
        ? operacao === 'DAR'
          ? `Saída - Saldo dado (${alvoLabel})`
          : `Saída - Saldo adicionado (${alvoLabel})`
        : operacao === 'ZERAR'
        ? `Estorno - Saldo zerado (${alvoLabel})`
        : `Estorno - Redução de saldo (${alvoLabel})`;

      const caixaMov: CaixaMovimentacao = {
        id: `cx-${movId}`,
        tipo: caixaTipo,
        direcao: isIncrease ? 'SAIDA' : 'ENTRADA',
        valor: absValorStr,
        dataHora: ts,
        quemFez: quemMexeu,
        paraQuem: isIncrease
          ? `${alvoNome} (${alvoLabel})`
          : `Caixa BTMFood (${alvoNome})`,
        motivo: `${acaoDescricao} ${alvoNome} · Antes: R$ ${mov.saldoAntes.replace('.', ',')} → Agora: R$ ${mov.saldoDepois.replace('.', ',')}${
          motivoInput ? ` · Motivo: ${motivoInput}` : ''
        }`,
        formaPagamento: 'Crédito no App',
        status: isIncrease ? 'PAGO' : 'RECEBIDO',
        alvoTipo: alvoTipo as 'LOJA' | 'ENTREGADOR' | 'CLIENTE',
        alvoId,
        ...(alvoTipo === 'LOJA' ? { lojaId: alvoId, lojaNome: alvoNome } : {}),
        ...(alvoTipo === 'CLIENTE' ? { clienteNome: alvoNome } : {}),
        ...(alvoCidade ? { cidade: alvoCidade } : {}),
      };
      configUpdates.push({
        chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
        valor: JSON.stringify([caixaMov, ...existingCaixaMovs].slice(0, 1500)),
      });
    }

    await upsertConfiguracoesFirestore(configUpdates);
    await appendRegistro(
      `ATENDIMENTO_SALDO_${alvoTipo}`,
      `[${quemMexeu}] ${opText} de ${alvoNome} (${alvoTipo} #${alvoId}) — Antes: R$ ${mov.saldoAntes.replace('.', ',')} → Agora: R$ ${mov.saldoDepois.replace('.', ',')}${
        motivoInput ? ` · Motivo: ${motivoInput}` : ''
      }`,
      mov.saldoDepois
    );

    return {
      ok: true,
      movimentacao: mov,
      saldoAntes: mov.saldoAntes,
      saldoDepois: mov.saldoDepois,
    } as T;
  }

  const cliExtratoMatch = pathname.match(
    /^\/api\/adm\/atendimentos\/extrato-cliente\/(\d+)$/
  );
  if (cliExtratoMatch && method === 'GET') {
    const cliId = Number(cliExtratoMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedClienteIds.has(cliId))) {
      throw new Error('Acesso negado: você só pode consultar o seu próprio extrato.');
    }
    const found = await resolveClienteDocForSaldo(String(cliId));
    const resolvedUid = String(found?.data.uid || found?.data.authUid || '').trim();
    const entriesMap = new Map<
      string,
      {
        id: string;
        tipo: string;
        valorDelta: number;
        saldoAntes?: number;
        saldoDepois?: number;
        descricao: string;
        quemMexeu?: string;
        dataHora: string;
        pedidoId?: number | null;
      }
    >();

    try {
      const txQuery = caller.isAdm
        ? query(collection(db, 'transacoesSaldo'), limit(DEFAULT_READ_LIMIT))
        : query(
            collection(db, 'transacoesSaldo'),
            where('userId', '==', resolvedUid || caller.uid),
            limit(DEFAULT_READ_LIMIT)
          );
      const snap = await getDocs(txQuery);
      for (const d of snap.docs) {
        const raw = d.data() as Record<string, unknown>;
        const matchesCli =
          Number(raw.clienteId) === cliId ||
          (found?.docId && String(raw.clienteDocId ?? '') === found.docId) ||
          (resolvedUid && String(raw.userId ?? '') === resolvedUid);
        if (!matchesCli) continue;
        const ts = String(raw.data || raw.createdAt || '');
        const rawDelta =
          raw.valorDelta !== undefined
            ? Number(raw.valorDelta)
            : raw.valor !== undefined
            ? Number(raw.valor)
            : 0;
        entriesMap.set(d.id, {
          id: d.id,
          tipo: String(raw.tipo || 'movimentacao'),
          valorDelta: Number.isFinite(rawDelta) ? rawDelta : 0,
          saldoAntes:
            raw.saldoAntes !== undefined ? Number(raw.saldoAntes) : undefined,
          saldoDepois:
            raw.saldoDepois !== undefined ? Number(raw.saldoDepois) : undefined,
          descricao: String(raw.descricao || raw.motivo || 'Movimentação de saldo'),
          quemMexeu: raw.quemMexeu ? String(raw.quemMexeu) : undefined,
          dataHora: ts,
          pedidoId: raw.pedidoId ? Number(raw.pedidoId) : null,
        });
      }
    } catch {
      // fallback seguro se coleção ainda não estiver populada
    }

    if (resolvedUid) {
      try {
        const subSnap = await getDocs(
          query(collection(db, 'users', resolvedUid, 'extratoSaldo'), limit(200))
        );
        for (const d of subSnap.docs) {
          if (entriesMap.has(d.id)) continue;
          const raw = d.data() as Record<string, unknown>;
          const ts = String(raw.data || raw.createdAt || '');
          const rawDelta =
            raw.valorDelta !== undefined
              ? Number(raw.valorDelta)
              : raw.valor !== undefined
              ? Number(raw.valor)
              : 0;
          entriesMap.set(d.id, {
            id: d.id,
            tipo: String(raw.tipo || 'movimentacao'),
            valorDelta: Number.isFinite(rawDelta) ? rawDelta : 0,
            saldoAntes:
              raw.saldoAntes !== undefined ? Number(raw.saldoAntes) : undefined,
            saldoDepois:
              raw.saldoDepois !== undefined ? Number(raw.saldoDepois) : undefined,
            descricao: String(raw.descricao || raw.motivo || 'Movimentação de saldo'),
            quemMexeu: raw.quemMexeu ? String(raw.quemMexeu) : undefined,
            dataHora: ts,
            pedidoId: raw.pedidoId ? Number(raw.pedidoId) : null,
          });
        }
      } catch {
        // subcoleção opcional
      }
    }

    const items = Array.from(entriesMap.values()).sort(
      (a, b) => Date.parse(b.dataHora || '') - Date.parse(a.dataHora || '')
    );
    return { items } as T;
  }

  if (pathname === '/api/adm/backup-lojas' && method === 'GET') {
    const lojas = await listCollection<Loja>('lojas');
    const headers = [
      'ID',
      'Nome',
      'Categoria',
      'Documento',
      'Email',
      'Endereco',
      'Cidade',
      'Estado',
      'ComissaoPct',
      'SaldoReceber',
      'TotalPago',
      'Ativa',
      'CriadoEm',
    ];
    const rows = lojas.map((l) =>
      [
        l.id,
        l.nome,
        l.categoria,
        l.documento,
        l.email,
        l.endereco,
        l.cidade ?? '',
        l.estado ?? '',
        l.comissaoPct,
        l.saldoReceber,
        l.totalPago,
        l.ativa ? 'SIM' : 'NAO',
        l.createdAt,
      ]
        .map(csvEscape)
        .join(';')
    );
    const csv = `\uFEFF${headers.join(';')}\n${rows.join('\n')}`;
    const generatedAt = nowIso();
    return {
      filename: `btmfood-backup-lojas-${generatedAt.slice(0, 10)}.csv`,
      csv,
      totalLojas: lojas.length,
      ambiente: 'PRODUÇÃO',
      generatedAt,
    } as T;
  }

  if (pathname === '/api/adm/sync-lojas-geo' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem sincronizar coordenadas das lojas.');
    const lojas = await listCollection<Loja>('lojas');
    return { ok: true, updated: 0, total: lojas.length } as T;
  }

  if (pathname === '/api/adm/limpar-usuarios-e-cpfs' && method === 'POST') {
    throw new Error(
      'Limpeza em massa de usuários foi removida por segurança para proteger os dados. Exclua um cadastro por vez na aba Atendimentos.'
    );
  }

  // ------------------------------------------
  // 4. CARTÕES PRESENTE BTM
  // ------------------------------------------
  if (pathname === '/api/cartoes-presente' && method === 'GET') {
    await requireAdmCaller('Apenas administradores podem consultar cartões-presente.');
    const cfgs = await getConfiguracoesFirestore();
    return parseGiftCardsBtm(cfgs) as T;
  }

  if (pathname === '/api/cartoes-presente/gerar' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem gerar cartões-presente.');
    const valor = Math.max(1, Number(body.valor ?? 50));
    const quantidade = Math.min(50, Math.max(1, Math.floor(Number(body.quantidade ?? 1))));
    const cfgs = await getConfiguracoesFirestore();
    const existing = parseGiftCardsBtm(cfgs);
    const usedCodes = new Set(existing.map((c) => c.codigo));
    const created: GiftCardBtm[] = [];
    for (let i = 0; i < quantidade; i += 1) {
      let codigo = generateGiftCode9();
      while (usedCodes.has(codigo)) codigo = generateGiftCode9();
      usedCodes.add(codigo);
      created.push({
        id: `gc_${Date.now()}_${i}_${Math.floor(Math.random() * 999)}`,
        codigo,
        valor,
        ativo: true,
        usado: false,
        usadoPorClienteId: null,
        usadoPorNome: null,
        usadoEm: null,
        criadoEm: nowIso(),
        criadoPor: auth.currentUser?.email || 'ADM',
      });
    }
    const all = [...created, ...existing];
    await saveJsonConfigArray(GIFT_CARDS_CONFIG_KEY, all);
    await appendRegistro(
      'CARTAO_PRESENTE',
      `Gerados ${created.length} Cartões Presente de R$ ${valor.toFixed(2)}.`,
      (valor * created.length).toFixed(2)
    );
    return { created, all } as T;
  }

  const giftStatusMatch = pathname.match(/^\/api\/cartoes-presente\/([^/]+)\/status$/);
  if (giftStatusMatch && method === 'PATCH') {
    await requireAdmCaller('Apenas administradores podem alterar o status de cartões-presente.');
    const cardId = decodeURIComponent(giftStatusMatch[1]);
    const cfgs = await getConfiguracoesFirestore();
    const existing = parseGiftCardsBtm(cfgs);
    const updated = existing.map((c) =>
      c.id === cardId ? { ...c, ativo: Boolean(body.ativo) } : c
    );
    await saveJsonConfigArray(GIFT_CARDS_CONFIG_KEY, updated);
    return { ok: true, all: updated } as T;
  }

  if (pathname === '/api/cartoes-presente/resgatar' && method === 'POST') {
    const callerGift = await resolveCallerAuthContext();
    if (!callerGift.authenticated) {
      throw new Error('Faça login como cliente para resgatar o Cartão Presente.');
    }
    const codigo = String(body.codigo ?? '').trim().toUpperCase();
    const rawClienteId = body.clienteId ?? null;
    if (!codigo) {
      throw new Error('Informe o código do Cartão Presente.');
    }
    if (
      !callerGift.isAdm &&
      rawClienteId !== null &&
      Number.isFinite(Number(rawClienteId)) &&
      Number(rawClienteId) > 0 &&
      !callerGift.ownedClienteIds.has(Number(rawClienteId))
    ) {
      throw new Error('Acesso negado: você só pode resgatar cartão-presente na sua própria conta.');
    }

    const clienteFound = await resolveClienteDocForSaldo(rawClienteId);
    if (!clienteFound) {
      throw new Error('Faça login como cliente para resgatar o Cartão Presente.');
    }
    if (
      !callerGift.isAdm &&
      !callerGift.ownedClienteIds.has(Number(clienteFound.data.id))
    ) {
      throw new Error('Acesso negado: você só pode resgatar cartão-presente na sua própria conta.');
    }

    const giftCfgRef = doc(db, 'configuracoes', GIFT_CARDS_CONFIG_KEY);
    const clienteRef = doc(db, 'clientes', clienteFound.docId);
    const resolvedUserUid = String(
      clienteFound.data.uid ||
        clienteFound.data.authUid ||
        auth.currentUser?.uid ||
        ''
    ).trim();
    const userRef = resolvedUserUid ? doc(db, 'users', resolvedUserUid) : null;
    const giftLockRef = doc(
      db,
      'transacoesSaldo',
      `giftcard_${sanitizeConfigDocId(codigo)}`
    );

    const redeemResult = await runTransaction(db, async (tx) => {
      const [cfgSnap, cliSnap, lockSnap] = await Promise.all([
        tx.get(giftCfgRef),
        tx.get(clienteRef),
        tx.get(giftLockRef),
      ]);
      if (lockSnap.exists()) {
        throw new Error('Este cartão presente já foi resgatado.');
      }
      if (!cliSnap.exists()) {
        throw new Error('Conta de cliente não encontrada.');
      }
      const rawValor = cfgSnap.exists()
        ? String((cfgSnap.data() as Configuracao).valor ?? '[]')
        : '[]';
      let existing: GiftCardBtm[] = [];
      try {
        const parsed = JSON.parse(rawValor);
        existing = Array.isArray(parsed) ? parsed : [];
      } catch {
        existing = [];
      }
      const card = existing.find(
        (c) => String(c.codigo ?? '').trim().toUpperCase() === codigo
      );
      if (!card) throw new Error('Código de cartão presente inválido.');
      if (!card.ativo) throw new Error('Este cartão presente está desativado.');
      if (card.usado) throw new Error('Este cartão presente já foi resgatado.');

      const cardValorCents = Math.max(0, toCents(card.valor));
      if (cardValorCents <= 0) {
        throw new Error('Cartão presente com valor inválido.');
      }

      const cliData = cliSnap.data() as Cliente & { saldoBTM?: number | string };
      const saldoAntesCents = readSaldoCentsFromClienteDoc(cliData);
      const novoSaldoCents = saldoAntesCents + cardValorCents;
      const saldoAntesNum = fromCents(saldoAntesCents);
      const novoSaldoNum = fromCents(novoSaldoCents);
      const novoSaldoStr = novoSaldoNum.toFixed(2);
      const ts = nowIso();

      const updatedCards = existing.map((c) =>
        c.id === card.id
          ? {
              ...c,
              usado: true,
              usadoPorClienteId: cliData.id ?? clienteFound.data.id ?? null,
              usadoPorNome:
                cliData.nome || auth.currentUser?.displayName || 'Cliente',
              usadoEm: ts,
            }
          : c
      );

      tx.set(
        giftCfgRef,
        {
          chave: GIFT_CARDS_CONFIG_KEY,
          valor: JSON.stringify(updatedCards),
          updatedAt: ts,
        },
        { merge: true }
      );
      tx.set(
        clienteRef,
        {
          saldoCreditos: novoSaldoStr,
          saldoBTM: novoSaldoNum,
          updatedAt: ts,
        },
        { merge: true }
      );
      if (userRef) {
        tx.set(
          userRef,
          {
            saldoCreditos: novoSaldoStr,
            saldoBTM: novoSaldoNum,
            updatedAt: ts,
          },
          { merge: true }
        );
      }

      const valorCardNum = fromCents(cardValorCents);
      const ledgerPayload = {
        id: giftLockRef.id,
        tipo: 'cartao_presente',
        clienteId: cliData.id ?? clienteFound.data.id ?? null,
        clienteDocId: clienteFound.docId,
        userId: resolvedUserUid || null,
        codigoCartao: card.codigo,
        valorCreditado: valorCardNum,
        saldoAntes: saldoAntesNum,
        saldoDepois: novoSaldoNum,
        descricao: `Cartão Presente ${card.codigo} - +R$ ${valorCardNum
          .toFixed(2)
          .replace('.', ',')} - Saldo atual R$ ${novoSaldoStr.replace('.', ',')}`,
        data: ts,
        createdAt: ts,
      };
      tx.set(giftLockRef, ledgerPayload);
      if (resolvedUserUid) {
        tx.set(
          doc(db, 'users', resolvedUserUid, 'extratoSaldo', giftLockRef.id),
          ledgerPayload
        );
      }

      return {
        codigo: card.codigo,
        valor: valorCardNum,
        novoSaldo: novoSaldoStr,
      };
    });

    return {
      ok: true,
      codigo: redeemResult.codigo,
      valor: redeemResult.valor,
      novoSaldo: redeemResult.novoSaldo,
    } as T;
  }

  // ------------------------------------------
  // 5. CARTEIRA / RECARGAS PIX & CARTÃO
  // ------------------------------------------
  if (pathname === '/api/carteira/recargas' && method === 'POST') {
    const clienteId = Number(body.clienteId);
    const callerRec = await resolveCallerAuthContext();
    if (
      !callerRec.authenticated ||
      (!callerRec.isAdm && !callerRec.ownedClienteIds.has(clienteId))
    ) {
      throw new Error('Acesso negado: você só pode recarregar a sua própria carteira.');
    }
    const valor = Math.round(Number(body.valor ?? 0) * 100) / 100;
    if (!Number.isFinite(valor) || valor < 1 || valor > 5000) {
      throw new Error('Informe um valor válido entre R$ 1,00 e R$ 5.000,00.');
    }
    const rawMetodo = String(body.metodo ?? 'PIX').toUpperCase();
    const isCard = rawMetodo === 'CARTAO' || rawMetodo === 'CREDITO' || rawMetodo === 'DEBITO';
    const cardTokenClean = String(body.cardToken ?? '').trim();
    if (isCard && !/^[a-zA-Z0-9_-]{16,128}$/.test(cardTokenClean)) {
      throw new Error('Token do cartão inválido ou ausente para recarga via cartão.');
    }
    const rawPayMethodId = String(body.paymentMethodId ?? '').trim().toLowerCase();
    if (isCard && rawPayMethodId && !/^[a-z0-9_]{2,32}$/.test(rawPayMethodId)) {
      throw new Error('Bandeira/método do cartão inválido.');
    }
    const metodo: 'PIX' | 'CARTAO' = isCard ? 'CARTAO' : 'PIX';
    if (isCard && Number.isFinite(clienteId) && clienteId > 0) {
      throw new Error(
        'Recarga via cartão exige confirmação do gateway de pagamento no servidor. Utilize PIX ou aguarde a validação.'
      );
    }

    const cliRec = await resolveClienteDocForSaldo(clienteId);
    const recRandArr = new Uint32Array(2);
    if (typeof globalThis.crypto?.getRandomValues === 'function') {
      globalThis.crypto.getRandomValues(recRandArr);
    } else {
      recRandArr[0] = Math.floor(Math.random() * 0xffffffff);
      recRandArr[1] = Math.floor(Math.random() * 0xffffffff);
    }
    const id = `rec_${Date.now()}_${recRandArr[0].toString(16)}${recRandArr[1].toString(16)}`;
    const nomeParts = String(cliRec?.data.nome ?? 'Cliente BTMFood')
      .trim()
      .split(/\s+/);

    const mpPix = await callServerMercadoPagoApi<{
      mpPaymentId: string;
      status: string;
      statusDetail: string;
      qrCode: string;
      qrCodeBase64: string;
      ticketUrl: string;
      receiverName: string;
      dateOfExpiration: string | null;
      mode: MercadoPagoMode;
    }>(
      '/api/mercadopago/pix/create',
      {
        method: 'POST',
        body: JSON.stringify({
          amount: valor,
          description: `Recarga Carteira BTMFood #${clienteId}`,
          externalReference: `recarga_${id}`,
          payerEmail: String(cliRec?.data.email ?? auth.currentUser?.email ?? '').trim(),
          payerFirstName: nomeParts[0] || 'Cliente',
          payerLastName: nomeParts.slice(1).join(' ') || 'BTMFood',
          payerCpf: String(cliRec?.data.cpf ?? ''),
        }),
      },
      'CLIENTE'
    );

    const recarga: WalletRechargeRecord & { expiraEm?: string } = {
      id,
      clienteId,
      valor,
      metodo,
      modo: mpPix.mode,
      status: mpPix.status === 'approved' ? 'APROVADO' : 'PENDENTE',
      mpPaymentId: mpPix.mpPaymentId,
      mpStatus: mpPix.status,
      qrCode: mpPix.qrCode,
      qrCodeBase64: mpPix.qrCodeBase64,
      ticketUrl: mpPix.ticketUrl,
      receiverName: mpPix.receiverName,
      expiraEm: mpPix.dateOfExpiration || new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      criadoEm: nowIso(),
      aprovadoEm: null,
    };

    const existing = await readJsonConfigArray<WalletRechargeRecord>(WALLET_TOPUPS_CONFIG_KEY);
    await saveJsonConfigArray(WALLET_TOPUPS_CONFIG_KEY, [recarga, ...existing].slice(0, 100));

    return {
      payment: recarga,
      recarga,
      id: recarga.id,
      qrCode: mpPix.qrCode,
      status: recarga.status,
      novoSaldo: undefined,
    } as T;
  }

  const recStatusMatch = pathname.match(/^\/api\/carteira\/recargas\/([^/]+)\/status$/);
  if (recStatusMatch && method === 'GET') {
    const callerRecStatus = await resolveCallerAuthContext();
    if (!callerRecStatus.authenticated) {
      throw new Error('Acesso negado: faça login para consultar o status da recarga.');
    }
    const recId = decodeURIComponent(recStatusMatch[1]);
    const existing = await readJsonConfigArray<WalletRechargeRecord & { expiraEm?: string }>(
      WALLET_TOPUPS_CONFIG_KEY
    );
    const found = existing.find((r) => r.id === recId) ?? null;
    if (
      found &&
      !callerRecStatus.isAdm &&
      !callerRecStatus.ownedClienteIds.has(Number(found.clienteId))
    ) {
      throw new Error('Acesso negado: você só pode consultar suas próprias recargas.');
    }

    if (
      found &&
      found.status === 'PENDENTE' &&
      found.mpPaymentId &&
      /^\d{1,30}$/.test(String(found.mpPaymentId).trim())
    ) {
      try {
        const mpCheck = await callServerMercadoPagoApi<{
          mpPaymentId: string;
          status: string;
          statusDetail: string;
          approved: boolean;
          externalReference: string;
          transactionAmount: number;
          dateApproved: string | null;
        }>(
          `/api/mercadopago/pix/${encodeURIComponent(String(found.mpPaymentId).trim())}/status`,
          { method: 'GET' },
          'CLIENTE'
        );

        const refMatches =
          !mpCheck.externalReference || mpCheck.externalReference === `recarga_${found.id}`;
        const amountMatches =
          mpCheck.transactionAmount > 0
            ? mpCheck.transactionAmount >= Number(found.valor) - 0.05
            : true;

        if (mpCheck.approved && refMatches && amountMatches) {
          const cli = await resolveClienteDocForSaldo(found.clienteId);
          if (cli) {
            const topupCfgRef = doc(db, 'configuracoes', WALLET_TOPUPS_CONFIG_KEY);
            const cliRef = doc(db, 'clientes', cli.docId);
            const resolvedUid = String(cli.data.uid || cli.data.authUid || '').trim();
            const userRef = resolvedUid ? doc(db, 'users', resolvedUid) : null;
            const ledgerRef = doc(db, 'transacoesSaldo', `recarga_${recId}`);

            const credited = await runTransaction(db, async (tx) => {
              const [cfgSnap, cliSnap, lockSnap] = await Promise.all([
                tx.get(topupCfgRef),
                tx.get(cliRef),
                tx.get(ledgerRef),
              ]);
              const rawVal = cfgSnap.exists()
                ? String((cfgSnap.data() as Configuracao).valor ?? '[]')
                : '[]';
              let list: WalletRechargeRecord[] = [];
              try {
                const parsed = JSON.parse(rawVal);
                list = Array.isArray(parsed) ? parsed : [];
              } catch {
                list = [];
              }
              const target = list.find((r) => r.id === recId) ?? found;
              const curSaldoCents = cliSnap.exists()
                ? readSaldoCentsFromClienteDoc(
                    cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
                  )
                : 0;
              if (target.status === 'APROVADO' || lockSnap.exists()) {
                return {
                  payment: { ...target, status: 'APROVADO' as const, mpStatus: 'approved' },
                  novoSaldo: fromCents(curSaldoCents).toFixed(2),
                  creditedNow: false,
                };
              }
              const tsRec = mpCheck.dateApproved || nowIso();
              const nextSaldoCents = curSaldoCents + toCents(target.valor);
              const nextSaldoNum = fromCents(nextSaldoCents);
              const nextSaldo = nextSaldoNum.toFixed(2);
              const approvedPayment: WalletRechargeRecord = {
                ...target,
                status: 'APROVADO',
                mpStatus: 'approved',
                aprovadoEm: tsRec,
              };
              const updatedList = list.map((r) => (r.id === recId ? approvedPayment : r));
              tx.set(
                topupCfgRef,
                {
                  chave: WALLET_TOPUPS_CONFIG_KEY,
                  valor: JSON.stringify(updatedList),
                  updatedAt: tsRec,
                },
                { merge: true }
              );
              tx.set(
                cliRef,
                { saldoCreditos: nextSaldo, saldoBTM: nextSaldoNum, updatedAt: tsRec },
                { merge: true }
              );
              if (userRef) {
                tx.set(
                  userRef,
                  { saldoCreditos: nextSaldo, saldoBTM: nextSaldoNum, updatedAt: tsRec },
                  { merge: true }
                );
              }
              const ledgerPayload = {
                id: `recarga_${recId}`,
                tipo: 'recarga_pix',
                clienteId: cli.data.id ?? target.clienteId,
                clienteDocId: cli.docId,
                userId: resolvedUid || null,
                valorCreditado: target.valor,
                saldoAntes: fromCents(curSaldoCents),
                saldoDepois: nextSaldoNum,
                descricao: `Recarga Carteira (Pix MP #${mpCheck.mpPaymentId}) - +R$ ${Number(target.valor).toFixed(2).replace('.', ',')} - Saldo atual R$ ${nextSaldo.replace('.', ',')}`,
                data: tsRec,
                createdAt: tsRec,
              };
              tx.set(ledgerRef, ledgerPayload);
              if (resolvedUid) {
                tx.set(
                  doc(db, 'users', resolvedUid, 'extratoSaldo', `recarga_${recId}`),
                  ledgerPayload
                );
              }
              return { payment: approvedPayment, novoSaldo: nextSaldo, creditedNow: true };
            });

            return {
              payment: credited.payment,
              recarga: credited.payment,
              status: 'APROVADO',
              novoSaldo: credited.novoSaldo,
              creditedNow: credited.creditedNow,
            } as T;
          }
        } else if (
          mpCheck.status === 'cancelled' ||
          mpCheck.status === 'rejected' ||
          mpCheck.status === 'refunded'
        ) {
          const nextStatus = mpCheck.status === 'rejected' ? 'RECUSADO' : 'CANCELADO';
          found.status = nextStatus;
          found.mpStatus = mpCheck.status;
          await saveJsonConfigArray(
            WALLET_TOPUPS_CONFIG_KEY,
            existing.map((r) =>
              r.id === recId ? { ...r, status: nextStatus, mpStatus: mpCheck.status } : r
            )
          );
        }
      } catch {
        // Mantém estado atual caso haja instabilidade momentânea na consulta ao Mercado Pago
      }
    }

    if (
      found &&
      found.status === 'PENDENTE' &&
      found.expiraEm &&
      Number.isFinite(Date.parse(found.expiraEm)) &&
      Date.now() > Date.parse(found.expiraEm)
    ) {
      found.status = 'CANCELADO';
      await saveJsonConfigArray(
        WALLET_TOPUPS_CONFIG_KEY,
        existing.map((r) => (r.id === recId ? { ...r, status: 'CANCELADO' } : r))
      );
    }
    return {
      payment: found,
      recarga: found,
      status: found?.status ?? 'PENDENTE',
      creditedNow: false,
    } as T;
  }

  const recConfirmMatch = pathname.match(/^\/api\/carteira\/recargas\/([^/]+)\/confirmar-pix$/);
  if (recConfirmMatch && method === 'POST') {
    await requireAdmCaller('Apenas o ADM pode confirmar manualmente uma recarga PIX.');
    const recId = decodeURIComponent(recConfirmMatch[1]);
    const topupCfgRef = doc(db, 'configuracoes', WALLET_TOPUPS_CONFIG_KEY);
    const existingPre = await readJsonConfigArray<WalletRechargeRecord>(WALLET_TOPUPS_CONFIG_KEY);
    const targetPre = existingPre.find((r) => r.id === recId);
    if (!targetPre) throw new Error('Recarga não encontrada.');
    const cli = await resolveClienteDocForSaldo(targetPre.clienteId);
    if (!cli) throw new Error('Cliente não encontrado para creditar a recarga.');
    const cliRef = doc(db, 'clientes', cli.docId);
    const resolvedUid = String(cli.data.uid || cli.data.authUid || '').trim();
    const userRef = resolvedUid ? doc(db, 'users', resolvedUid) : null;
    const ledgerRef = doc(db, 'transacoesSaldo', `recarga_${recId}`);

    const confirmRes = await runTransaction(db, async (tx) => {
      const [cfgSnap, cliSnap, lockSnap] = await Promise.all([
        tx.get(topupCfgRef),
        tx.get(cliRef),
        tx.get(ledgerRef),
      ]);
      const rawVal = cfgSnap.exists()
        ? String((cfgSnap.data() as Configuracao).valor ?? '[]')
        : '[]';
      let list: WalletRechargeRecord[] = [];
      try {
        const parsed = JSON.parse(rawVal);
        list = Array.isArray(parsed) ? parsed : [];
      } catch {
        list = [];
      }
      const target = list.find((r) => r.id === recId);
      if (!target) throw new Error('Recarga não encontrada.');
      const curSaldoCents = cliSnap.exists()
        ? readSaldoCentsFromClienteDoc(
            cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
          )
        : 0;
      if (target.status === 'APROVADO' || lockSnap.exists()) {
        return {
          payment: target,
          novoSaldo: fromCents(curSaldoCents).toFixed(2),
        };
      }
      if (target.status === 'CANCELADO') {
        throw new Error('Este PIX de recarga expirou. Gere um novo código PIX.');
      }
      const tsRec = nowIso();
      const nextSaldoCents = curSaldoCents + toCents(target.valor);
      const nextSaldoNum = fromCents(nextSaldoCents);
      const nextSaldo = nextSaldoNum.toFixed(2);
      const approvedPayment: WalletRechargeRecord = {
        ...target,
        status: 'APROVADO',
        aprovadoEm: tsRec,
      };
      const updated = list.map((r) => (r.id === recId ? approvedPayment : r));
      tx.set(
        topupCfgRef,
        {
          chave: WALLET_TOPUPS_CONFIG_KEY,
          valor: JSON.stringify(updated),
          updatedAt: tsRec,
        },
        { merge: true }
      );
      tx.set(
        cliRef,
        { saldoCreditos: nextSaldo, saldoBTM: nextSaldoNum, updatedAt: tsRec },
        { merge: true }
      );
      if (userRef) {
        tx.set(
          userRef,
          { saldoCreditos: nextSaldo, saldoBTM: nextSaldoNum, updatedAt: tsRec },
          { merge: true }
        );
      }
      const ledgerPayload = {
        id: `recarga_${recId}`,
        tipo: 'recarga_pix',
        clienteId: cli.data.id ?? target.clienteId,
        clienteDocId: cli.docId,
        userId: resolvedUid || null,
        valorCreditado: target.valor,
        saldoAntes: fromCents(curSaldoCents),
        saldoDepois: nextSaldoNum,
        descricao: `Recarga Carteira (Pix) - +R$ ${Number(target.valor).toFixed(2).replace('.', ',')} - Saldo atual R$ ${nextSaldo.replace('.', ',')}`,
        data: tsRec,
        createdAt: tsRec,
      };
      tx.set(ledgerRef, ledgerPayload);
      if (resolvedUid) {
        tx.set(
          doc(db, 'users', resolvedUid, 'extratoSaldo', `recarga_${recId}`),
          ledgerPayload
        );
      }
      return { payment: approvedPayment, novoSaldo: nextSaldo };
    });

    return {
      ok: true,
      status: 'APROVADO',
      payment: confirmRes.payment,
      novoSaldo: confirmRes.novoSaldo,
    } as T;
  }

  // ------------------------------------------
  // 6. SÓCIOS
  // ------------------------------------------
  if (pathname === '/api/socios' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem cadastrar sócios.');
    const id = generateNumericId();
    const socio: Socio = {
      id,
      nome: String(body.nome ?? '').trim(),
      cpfCnpj: String(body.cpfCnpj ?? '').trim(),
      email: String(body.email ?? '').trim().toLowerCase(),
      telefone: String(body.telefone ?? '').trim(),
      participacaoPct: String(body.participacaoPct ?? '0'),
      cidadeTravada: String(body.cidadeTravada ?? '').trim(),
      permissoes: Array.isArray(body.permissoes) ? (body.permissoes as string[]) : [],
      cidadesRegras: Array.isArray(body.cidadesRegras)
        ? (body.cidadesRegras as Socio['cidadesRegras'])
        : [],
      chavePix: String(body.chavePix ?? '').trim(),
      saldoReceber: '0.00',
      totalPago: '0.00',
      ativo: body.ativo !== false,
      createdAt: nowIso(),
    };
    await putDoc('socios', String(id), socio as unknown as Record<string, unknown>);
    await appendRegistro('SOCIO_CRIADO', `Sócio ${socio.nome} cadastrado.`);
    return socio as T;
  }

  const socioMatch = pathname.match(/^\/api\/socios\/(\d+)$/);
  if (socioMatch && method === 'PATCH') {
    await requireAdmCaller('Apenas administradores podem editar sócios.');
    const id = Number(socioMatch[1]);
    const found = await findDocById<Socio>('socios', id);
    if (!found) throw new Error('Sócio não encontrado.');
    const patch = stripUndefined({ ...body });
    delete patch.admPassword;
    await putDoc('socios', found.docId, patch);
    return { ...found.data, ...patch } as T;
  }

  if (socioMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas administradores podem excluir sócios.');
    const id = Number(socioMatch[1]);
    if (body.admPassword) {
      const ok = await verifyAdmMasterPassword(String(body.admPassword));
      if (!ok) throw new Error('Senha ADM incorreta.');
    }
    const found = await findDocById<Socio>('socios', id);
    if (found) {
      await removeDoc('socios', found.docId);
      await appendRegistro('SOCIO_EXCLUIDO', `Sócio ${found.data.nome} excluído.`);
    }
    return { ok: true } as T;
  }

  const socioPayMatch = pathname.match(/^\/api\/socios\/(\d+)\/pagar$/);
  if (socioPayMatch && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem realizar repasse a sócios.');
    const id = Number(socioPayMatch[1]);
    if (body.admPassword) {
      const ok = await verifyAdmMasterPassword(String(body.admPassword));
      if (!ok) throw new Error('Senha ADM incorreta.');
    }
    const [found, cfgsSocio, allPedidosSocio, lojasSocio, entsSocio] = await Promise.all([
      findDocById<Socio>('socios', id),
      getConfiguracoesFirestore(),
      listCollection<Pedido>('pedidos', 1000),
      listCollection<Loja>('lojas', 500),
      listCollection<Entregador>('entregadores', 500),
    ]);
    if (!found) throw new Error('Sócio não encontrado.');
    const existingMovs = parseCaixaMovimentacoes(cfgsSocio);
    const snapSocio = computeCaixaFinancialSnapshot({
      pedidos: allPedidosSocio,
      lojas: lojasSocio,
      entregadores: entsSocio,
      movimentacoes: existingMovs,
      resetAtMs: parseCaixaResetAtMs(cfgsSocio),
    });

    const requestedSocioCents =
      body.valor !== undefined && Number(body.valor) > 0
        ? toCents(Number(body.valor))
        : null;
    const tsSocio = nowIso();
    const socioRef = doc(db, 'socios', found.docId);
    const paidSocioCents = await runTransaction(db, async (tx) => {
      const sSnap = await tx.get(socioRef);
      if (!sSnap.exists()) throw new Error('Sócio não encontrado.');
      const freshSocio = sSnap.data() as Socio;
      const freshReceberCents = Math.max(0, toCents(freshSocio.saldoReceber));
      const freshTotalPagoCents = Math.max(0, toCents(freshSocio.totalPago));
      const payCents =
        requestedSocioCents !== null
          ? Math.min(freshReceberCents, requestedSocioCents)
          : freshReceberCents;
      if (payCents <= 0) {
        throw new Error('Não há saldo a pagar para este sócio.');
      }
      if (snapSocio.saldoLiquidoLivreCaixaCents < payCents) {
        throw new Error(
          `Repasse bloqueado: saldo livre do App no Caixa insuficiente (disponível livre: R$ ${fromCents(
            Math.max(0, snapSocio.saldoLiquidoLivreCaixaCents)
          )
            .toFixed(2)
            .replace('.', ',')}). O repasse a sócios nunca pode usar valores de lojistas, entregadores ou devoluções pendentes.`
        );
      }
      tx.set(
        socioRef,
        {
          saldoReceber: fromCents(Math.max(0, freshReceberCents - payCents)).toFixed(2),
          totalPago: fromCents(freshTotalPagoCents + payCents).toFixed(2),
          updatedAt: tsSocio,
        },
        { merge: true }
      );
      return payCents;
    });

    if (paidSocioCents > 0) {
      const valStr = fromCents(paidSocioCents).toFixed(2);
      const movSocio: CaixaMovimentacao = {
        id: `cx-socio-${id}-${Date.now()}`,
        tipo: 'PAGAMENTO_SOCIO',
        direcao: 'SAIDA',
        valor: valStr,
        dataHora: tsSocio,
        quemFez: String(
          body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
        ).trim(),
        paraQuem: `${found.data.nome} (Sócio)`,
        motivo: `Saída - Repasse Sócio ${found.data.nome} - R$ ${valStr.replace('.', ',')}`,
        formaPagamento: 'Pix',
        status: 'PAGO',
        alvoId: id,
        ...(found.data.cidadeTravada ? { cidade: found.data.cidadeTravada } : {}),
      };
      await upsertConfiguracoesFirestore([
        {
          chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
          valor: JSON.stringify([movSocio, ...existingMovs].slice(0, 1500)),
        },
      ]);
    }
    await appendRegistro(
      'REPASSE_SOCIO',
      `Repasse pago ao sócio ${found.data.nome}.`,
      fromCents(paidSocioCents).toFixed(2)
    );
    return { ok: true, pago: fromCents(paidSocioCents).toFixed(2) } as T;
  }

  // ------------------------------------------
  // 7. COLABORADORES
  // ------------------------------------------
  if (pathname === '/api/colaboradores' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem cadastrar colaboradores.');
    const id = generateNumericId();
    const colab: Colaborador = {
      id,
      nome: String(body.nome ?? '').trim(),
      cargo: String(body.cargo ?? 'Colaborador').trim(),
      username: String(body.username ?? '').trim(),
      cpf: String(body.cpf ?? '').trim(),
      endereco: String(body.endereco ?? '').trim(),
      email: String(body.email ?? '').trim().toLowerCase(),
      emailVerificado: true,
      isAdmin: Boolean(body.isAdmin),
      permissoes: Array.isArray(body.permissoes) ? (body.permissoes as string[]) : [],
      telefone: String(body.telefone ?? '').trim(),
      ativo: body.ativo !== false,
      createdAt: nowIso(),
    };
    await putDoc('colaboradores', String(id), colab as unknown as Record<string, unknown>);
    await appendRegistro('COLABORADOR_CRIADO', `Colaborador ${colab.nome} cadastrado.`);
    return colab as T;
  }

  const colabMatch = pathname.match(/^\/api\/colaboradores\/(\d+)$/);
  if (colabMatch && method === 'PATCH') {
    await requireAdmCaller('Apenas administradores podem editar colaboradores.');
    const id = Number(colabMatch[1]);
    const found = await findDocById<Colaborador>('colaboradores', id);
    if (!found) throw new Error('Colaborador não encontrado.');
    const patch = stripUndefined({ ...body });
    delete patch.senha;
    await putDoc('colaboradores', found.docId, patch);
    return { ...found.data, ...patch } as T;
  }

  if (colabMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas administradores podem excluir colaboradores.');
    const id = Number(colabMatch[1]);
    const found = await findDocById<Colaborador>('colaboradores', id);
    if (found) await removeDoc('colaboradores', found.docId);
    return { ok: true } as T;
  }

  // ------------------------------------------
  // 8. LOJAS
  // ------------------------------------------
  if (pathname === '/api/lojas' && method === 'POST') {
    const callerLojaCreate = await resolveCallerAuthContext(true);
    if (!callerLojaCreate.authenticated) {
      throw new Error('Faça login antes de cadastrar uma loja.');
    }
    const emailNorm = String(body.email || auth.currentUser?.email || '')
      .trim()
      .toLowerCase();
    if (!callerLojaCreate.isAdm) {
      const scopedLojaEmail = buildPortalScopedAuthEmail(emailNorm, 'LOJA').toLowerCase();
      if (
        emailNorm !== callerLojaCreate.email &&
        scopedLojaEmail !== callerLojaCreate.email
      ) {
        throw new Error('Acesso negado: o e-mail da loja deve pertencer à conta autenticada.');
      }
    }
    const uid = callerLojaCreate.isAdm
      ? String(body.uid || auth.currentUser?.uid || '').trim()
      : callerLojaCreate.uid;
    const isAdditionalBranch = Boolean(body.isAdditionalBranch);
    const idDono = callerLojaCreate.isAdm
      ? String(body.id_dono || uid || emailNorm).trim()
      : String(callerLojaCreate.uid || callerLojaCreate.email).trim();
    const cidadeClean = String(body.cidade ?? '').trim();
    const nomeClean = String(body.nome ?? '').trim();
    const enderecoClean = String(body.endereco ?? '').trim();

    if (!nomeClean) {
      throw new Error('Informe o nome da loja.');
    }
    if (isAdditionalBranch && (!cidadeClean || !enderecoClean)) {
      throw new Error(
        'Informe a cidade e o endereço completo da nova loja.'
      );
    }

    const estadoClean = String(body.estado ?? '').trim().toUpperCase();
    let resolvedLat = isValidRouteCoord(body.lat, body.lng) ? Number(body.lat) : NaN;
    let resolvedLng = isValidRouteCoord(body.lat, body.lng) ? Number(body.lng) : NaN;

    if (!isValidRouteCoord(resolvedLat, resolvedLng) && (enderecoClean || cidadeClean)) {
      try {
        const qs = new URLSearchParams();
        if (enderecoClean) qs.set('endereco', enderecoClean);
        if (cidadeClean) qs.set('cidade', cidadeClean);
        if (estadoClean) qs.set('estado', estadoClean);
        const geoResp = await fetch(`/api/geocode?${qs.toString()}`, {
          headers: { Accept: 'application/json' },
        });
        const ct = geoResp.headers.get('content-type') || '';
        if (geoResp.ok && ct.includes('application/json')) {
          const geoJson = (await geoResp.json()) as { lat?: unknown; lng?: unknown };
          if (isValidRouteCoord(geoJson.lat, geoJson.lng)) {
            resolvedLat = Number(geoJson.lat);
            resolvedLng = Number(geoJson.lng);
          }
        }
      } catch {
        // tenta Nominatim abaixo
      }

      if (!isValidRouteCoord(resolvedLat, resolvedLng)) {
        try {
          const qStr = [enderecoClean, cidadeClean, estadoClean, 'Brasil']
            .filter(Boolean)
            .join(', ');
          if (qStr) {
            const nomResp = await fetch(
              `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(qStr)}`
            );
            if (nomResp.ok) {
              const nomArr = (await nomResp.json()) as Array<{ lat?: string; lon?: string }>;
              if (isValidRouteCoord(nomArr?.[0]?.lat, nomArr?.[0]?.lon)) {
                resolvedLat = Number(nomArr[0].lat);
                resolvedLng = Number(nomArr[0].lon);
              }
            }
          }
        } catch {
          // fallback abaixo
        }
      }
    }

    if (!isValidRouteCoord(resolvedLat, resolvedLng)) {
      if (isAdditionalBranch) {
        throw new Error(
          'Não foi possível identificar as coordenadas exatas desta loja. Marque o alfinete no mapa antes de cadastrar.'
        );
      }
      resolvedLat = ALEGRE_ES_CENTER.lat;
      resolvedLng = ALEGRE_ES_CENTER.lng;
    }

    const id = generateNumericId();
    const hasSubmittedDocs = Boolean(
      String(body.termoAssinadoDataUrl ?? '').trim() ||
        String(body.rgIdentidadeDataUrl ?? '').trim()
    );
    const isAdmManualCreate = callerLojaCreate.isAdm && !hasSubmittedDocs;
    const aprovadoInicial = isAdmManualCreate ? body.aprovadoAdm !== false : false;
    const logoFinal = String(body.imagemUrl || body.logoDataUrl || '').trim();
    const proprietarioClean = String(body.proprietarioNome ?? '').trim();
    const createdAtIso = nowIso();
    const createLojaCfgs = await getConfiguracoesFirestore();
    const activeCreateLojaTaxaPct = parseGfoodPlatformRules(createLojaCfgs).taxaLojaAppPct;
    const loja: Loja = {
      id,
      id_dono: idDono,
      nome: nomeClean,
      proprietarioNome: proprietarioClean || undefined,
      categoria: String(body.categoria ?? 'Delivery').trim(),
      categoriaOutro: String(body.categoriaOutro ?? '').trim(),
      aprovadoAdm: aprovadoInicial,
      imagemUrl: logoFinal,
      endereco: enderecoClean,
      cidade: cidadeClean,
      estado: estadoClean,
      telefone: String(body.telefone ?? '').trim(),
      lat: resolvedLat,
      lng: resolvedLng,
      tempoEntrega: String(body.tempoEntrega ?? '30-45 min'),
      taxaEntrega: toFixedMoney(Number(body.taxaEntrega ?? 5)),
      comissaoPct: String(body.comissaoPct ?? activeCreateLojaTaxaPct),
      saldoReceber: '0.00',
      saldoDevedor: '0.00',
      totalPago: '0.00',
      ativa: false,
      onlineHeartbeatMs: null,
      usaEntregadorProprio: false,
      limitePesoKg: body.limitePesoKg ? Number(body.limitePesoKg) : null,
      planoMensalista: Boolean(body.planoMensalista),
      documento: String(body.documento ?? '').trim(),
      email: emailNorm,
      emailVerificado: true,
      chavePix: String(body.chavePix ?? '').trim(),
      cardapio: Array.isArray(body.cardapio) ? (body.cardapio as Loja['cardapio']) : [],
      createdAt: createdAtIso,
    };
    const authEmailNorm = String(
      body.authEmail || auth.currentUser?.email || emailNorm
    )
      .trim()
      .toLowerCase();
    await putDoc('lojas', String(id), {
      ...(loja as unknown as Record<string, unknown>),
      id_loja: id,
      id_dono: idDono,
      uid,
      authEmail: authEmailNorm,
      authUid: uid,
    });
    if (!aprovadoInicial || hasSubmittedDocs) {
      const reviewRecord: SignatureReviewRecord = {
        portal: 'LOJA',
        targetId: id,
        uid,
        status: aprovadoInicial ? 'APROVADO' : 'EM_ANALISE',
        motivoPendencia: '',
        nome: loja.nome,
        proprietarioNome: proprietarioClean || undefined,
        email: emailNorm,
        authEmail: authEmailNorm,
        documento: loja.documento,
        telefone: loja.telefone || '',
        cidade: cidadeClean || undefined,
        estado: estadoClean || undefined,
        endereco: enderecoClean || undefined,
        termoAssinadoDataUrl: String(body.termoAssinadoDataUrl ?? '').trim() || undefined,
        termoAssinadoNome: String(body.termoAssinadoNome ?? '').trim() || undefined,
        rgIdentidadeDataUrl: String(body.rgIdentidadeDataUrl ?? '').trim() || undefined,
        rgIdentidadeNome: String(body.rgIdentidadeNome ?? '').trim() || undefined,
        submittedAt: createdAtIso,
        updatedAt: createdAtIso,
      };
      await putDoc(
        'signatureReviews',
        `LOJA_${id}`,
        reviewRecord as unknown as Record<string, unknown>
      );
      if (!aprovadoInicial) {
        await createSystemNotificacao({
          portal: 'ADM',
          cidade: cidadeClean || undefined,
          titulo: 'Novo cadastro de loja na fila de aprovação',
          mensagem: `A loja ${loja.nome}${cidadeClean ? ` (${cidadeClean})` : ''} enviou os documentos assinados e aguarda conferência na aba Cadastros.`,
        });
      }
    }
    if (uid && !isAdditionalBranch) {
      await putDoc('users', uid, {
        uid,
        email: emailNorm,
        authEmail: authEmailNorm,
        nome: loja.nome,
        portal: 'LOJA',
        targetId: id,
        portals: { LOJA: id },
        updatedAt: nowIso(),
      }).catch(() => {});
    }
    cachedCallerAuth = null;
    await appendRegistro(
      'LOJA_CRIADA',
      `Loja ${loja.nome}${cidadeClean ? ` (${cidadeClean})` : ''} cadastrada${aprovadoInicial ? '.' : ' e enviada para a fila de aprovação.'}`
    ).catch(() => {});
    return loja as T;
  }

  const lojaMatch = pathname.match(/^\/api\/lojas\/(\d+)$/);
  if (lojaMatch && method === 'PATCH') {
    const id = Number(lojaMatch[1]);
    const caller = await resolveCallerAuthContext();
    const isOwnerOrAdm = caller.isAdm || caller.ownedLojaIds.has(id);
    const isActiveColabForLoja = caller.colaboradorLojaId === id;
    if (!caller.authenticated || (!isOwnerOrAdm && !isActiveColabForLoja)) {
      if (caller.colaboradorLojaId !== null && caller.colaboradorLojaId !== id) {
        throw new Error('Você não tem permissão para alterar outra loja.');
      }
      throw new Error('Você não tem permissão para alterar os dados desta loja.');
    }
    const found = await findDocById<Loja>('lojas', id);
    if (!found) throw new Error('Loja não encontrada.');
    const patch: Record<string, unknown> = stripUndefined({ ...body });
    if (!isOwnerOrAdm && isActiveColabForLoja) {
      const allowedColabKeys = new Set([
        'ativa',
        'abertaEm',
        'abertaForaDoHorario',
        'climaDeclarado',
        'climaDeclaradoEm',
        'online',
        'onlineHeartbeatMs',
        'inatividadeMinutos',
        'inatividadeAteMs',
        'pausadaEm',
        'pausaMotivo',
        'cardapio',
        'produtos',
        'horariosSemana',
        'categoriasCardapio',
        'updatedAt',
      ]);
      const incomingKeys = Object.keys(patch);
      let removedDisallowed = false;
      for (const k of incomingKeys) {
        if (!allowedColabKeys.has(k)) {
          removedDisallowed = true;
          delete patch[k];
        }
      }
      if (removedDisallowed && Object.keys(patch).length === 0) {
        throw new Error(
          'Você não tem permissão para alterar os dados cadastrais ou financeiros da loja.'
        );
      }
    }
    delete patch.senha;
    delete patch.pin;
    delete patch.id;
    delete patch.createdAt;
    delete patch.ownerPinHash;
    delete patch.ownerPinSalt;
    // Campos financeiros, de aprovação e cobertura só podem ser modificados pelo ADM
    if (!caller.isAdm) {
      delete patch.email;
      delete patch.saldoReceber;
      delete patch.saldoDevedor;
      delete patch.totalPago;
      delete patch.comissaoPct;
      delete patch.aprovadoAdm;
      delete patch.categoriaOutroStatus;
      delete patch.planoMensalista;
      delete patch.bloqueado;
      delete patch.bloqueadaAdm;
      delete patch.emailVerificado;
      delete patch.raioEntregadorKm;
      delete patch.coberturaEntregaKm;
    } else if ('bloqueadaAdm' in patch || 'bloqueado' in patch) {
      const nextBlocked = Boolean(
        'bloqueadaAdm' in patch ? patch.bloqueadaAdm : patch.bloqueado
      );
      patch.bloqueadaAdm = nextBlocked;
      patch.bloqueado = nextBlocked;
      if (nextBlocked) {
        patch.ativa = false;
      }
    }
    delete patch.ultimaTrocaEntregaEm;
    delete patch.proximaTrocaEntregaEm;
    delete patch.proximaTrocaEntregaMs;
    delete patch.proximaTrocaEntregaTexto;
    delete patch.podeTrocarEntregaHoje;
    delete patch.resetTrocaEntregaTrava;
    delete patch.admBypassDeliveryLock;
    if (patch.imagemUrl !== undefined) {
      const nextLogo = typeof patch.imagemUrl === 'string' ? patch.imagemUrl.trim() : '';
      if (nextLogo) {
        const isSafeDataImg = /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(nextLogo);
        const isSafeHttpsImg = /^https:\/\//i.test(nextLogo);
        if (!isSafeDataImg && !isSafeHttpsImg) {
          throw new Error(
            'Formato de logomarca inválido. Envie apenas uma imagem PNG, JPG ou WEBP.'
          );
        }
        if (nextLogo.length > 5_500_000) {
          throw new Error('A imagem da logomarca é muito grande. Use um arquivo menor.');
        }
      }
      patch.imagemUrl = nextLogo;
    }
    // Entrega própria foi desativada: todas as lojas usam entregadores do app.
    if ('usaEntregadorProprio' in patch) {
      patch.usaEntregadorProprio = false;
    }
    const editingStoreCoverage =
      caller.isAdm &&
      ('raioEntregadorKm' in patch || 'coberturaEntregaKm' in patch);
    if (editingStoreCoverage) {
      const pinValid = await verifyCaixaPinFirestore(body.pin);
      if (!pinValid) {
        throw new Error(
          'PIN ADM de 4 dígitos incorreto ou não informado para salvar a cobertura desta loja.'
        );
      }
      if ('raioEntregadorKm' in patch) {
        const raw = patch.raioEntregadorKm;
        if (raw === null || raw === '') {
          patch.raioEntregadorKm = null;
        } else {
          const parsed = normalizeOptionalCoverageKm(raw);
          if (parsed === null) {
            throw new Error(
              'Informe uma cobertura do entregador válida entre 1 e 100 km.'
            );
          }
          patch.raioEntregadorKm = parsed;
        }
      }
      if ('coberturaEntregaKm' in patch) {
        const raw = patch.coberturaEntregaKm;
        if (raw === null || raw === '') {
          patch.coberturaEntregaKm = null;
        } else {
          const parsed = normalizeOptionalCoverageKm(raw);
          if (parsed === null) {
            throw new Error(
              'Informe um raio de cobertura da loja válido entre 1 e 100 km.'
            );
          }
          patch.coberturaEntregaKm = parsed;
        }
      }
    }
    if (patch.comissaoPct !== undefined) {
      patch.comissaoPct = String(patch.comissaoPct);
    }
    if (patch.taxaEntrega !== undefined) {
      patch.taxaEntrega = toFixedMoney(Number(patch.taxaEntrega));
    }
    if (patch.valor_inicial !== undefined) {
      const vIni = Math.max(0, Math.round(Number(patch.valor_inicial) * 100) / 100);
      if (Number.isFinite(vIni)) {
        patch.valor_inicial = vIni;
        patch.taxaEntregaModo = 'FIXO';
        patch.taxaEntregaValor = vIni;
      }
    }
    if (patch.valor_por_km !== undefined) {
      const vKm = Math.max(0, Math.round(Number(patch.valor_por_km) * 100) / 100);
      if (Number.isFinite(vKm)) {
        patch.valor_por_km = vKm;
      }
    }
    if (patch.lat !== undefined || patch.lng !== undefined) {
      if (isValidRouteCoord(patch.lat, patch.lng)) {
        patch.lat = Number(patch.lat);
        patch.lng = Number(patch.lng);
      } else {
        delete patch.lat;
        delete patch.lng;
      }
    } else {
      const nextEnd =
        typeof patch.endereco === 'string' && patch.endereco.trim()
          ? patch.endereco.trim()
          : found.data.endereco;
      const nextCid =
        typeof patch.cidade === 'string' ? patch.cidade.trim() : found.data.cidade;
      const nextEst =
        typeof patch.estado === 'string'
          ? patch.estado.trim().toUpperCase()
          : found.data.estado;
      const addressChanged =
        (typeof patch.endereco === 'string' && nextEnd !== found.data.endereco) ||
        (typeof patch.cidade === 'string' && nextCid !== found.data.cidade) ||
        (typeof patch.estado === 'string' && nextEst !== found.data.estado);
      if (addressChanged && (nextEnd || nextCid)) {
        try {
          const qs = new URLSearchParams();
          if (nextEnd) qs.set('endereco', nextEnd);
          if (nextCid) qs.set('cidade', nextCid);
          if (nextEst) qs.set('estado', nextEst);
          const geoResp = await fetch(`/api/geocode?${qs.toString()}`, {
            headers: { Accept: 'application/json' },
          });
          const ct = geoResp.headers.get('content-type') || '';
          if (geoResp.ok && ct.includes('application/json')) {
            const geoJson = (await geoResp.json()) as { lat?: unknown; lng?: unknown };
            if (isValidRouteCoord(geoJson.lat, geoJson.lng)) {
              patch.lat = Number(geoJson.lat);
              patch.lng = Number(geoJson.lng);
            }
          }
        } catch {
          // mantém coordenadas existentes se geocoding offline
        }
      }
    }
    if (patch.climaDeclarado !== undefined) {
      patch.climaDeclaradoEm = nowIso();
    }
    if ('horariosSemana' in patch) {
      if (patch.horariosSemana === null) {
        patch.horariosSemana = null;
      } else {
        const sanitizedSchedule = sanitizeLojaHorariosSemana(patch.horariosSemana);
        if (!sanitizedSchedule) {
          throw new Error('Horário semanal inválido. Verifique os horários informados.');
        }
        patch.horariosSemana = sanitizedSchedule;
      }
    }
    if ('inatividadeMinutos' in patch) {
      patch.inatividadeMinutos = clampLojaInactivityMinutes(patch.inatividadeMinutos);
    }
    if ('inatividadeAteMs' in patch) {
      const rawDeadline = Number(patch.inatividadeAteMs);
      patch.inatividadeAteMs =
        patch.inatividadeAteMs === null
          ? null
          : Number.isFinite(rawDeadline) && rawDeadline > 0
          ? Math.round(rawDeadline)
          : null;
    }
    if (patch.ativa === true) {
      const foundLojaWithBlock = found.data as Loja & { bloqueado?: boolean };
      if (!caller.isAdm && (foundLojaWithBlock.bloqueadaAdm || foundLojaWithBlock.bloqueado)) {
        throw new Error(
          'Sua loja está bloqueada pelo administrador e não pode ser aberta no momento.'
        );
      }
      if (!caller.isAdm && found.data.aprovadoAdm === false) {
        throw new Error(
          'Sua loja ainda aguarda aprovação do ADM. Assim que os documentos forem conferidos, você poderá abrir.'
        );
      }
      const nowOpenMs = Date.now();
      const configuredMin = clampLojaInactivityMinutes(
        patch.inatividadeMinutos ?? found.data.inatividadeMinutos
      );
      patch.onlineHeartbeatMs = nowOpenMs;
      patch.inatividadeMinutos = configuredMin;
      const requestedDeadline =
        typeof patch.inatividadeAteMs === 'number' &&
        Number.isFinite(patch.inatividadeAteMs) &&
        patch.inatividadeAteMs > nowOpenMs
          ? Math.round(patch.inatividadeAteMs)
          : nowOpenMs + configuredMin * 60 * 1000;
      patch.inatividadeAteMs = requestedDeadline;
      patch.abertaEm = nowIso();
      patch.pausaMotivo = null;
      patch.pausadaEm = null;
      if (body.abertaForaDoHorario !== undefined) {
        patch.abertaForaDoHorario = Boolean(body.abertaForaDoHorario);
      } else if (!found.data.ativa) {
        patch.abertaForaDoHorario = false;
      }
    } else if (patch.ativa === false) {
      patch.onlineHeartbeatMs = null;
      patch.inatividadeAteMs = null;
      patch.abertaForaDoHorario = false;
      patch.pausadaEm = nowIso();
      const rawMotivo =
        typeof body.pausaMotivo === 'string' ? body.pausaMotivo.trim() : '';
      patch.pausaMotivo = rawMotivo
        ? rawMotivo.slice(0, 180)
        : 'Loja pausada manualmente';
    } else if (body.abertaForaDoHorario !== undefined) {
      patch.abertaForaDoHorario = Boolean(body.abertaForaDoHorario);
    }
    if (!isOwnerOrAdm && isActiveColabForLoja) {
      const colabPerms = normalizeLojaColaboradorPermissoes(
        caller.colaboradorPermissoes
      );
      const touchesProdutos =
        'cardapio' in patch ||
        'produtos' in patch ||
        'categoriasCardapio' in patch;
      const touchesHorarios = 'horariosSemana' in patch;
      const touchesClima =
        'climaDeclarado' in patch || 'climaDeclaradoEm' in patch;
      const touchesStatus = 'ativa' in patch;
      const touchesHeartbeatOnly =
        !touchesProdutos &&
        !touchesHorarios &&
        !touchesClima &&
        !touchesStatus &&
        Object.keys(patch).every((k) =>
          [
            'abertaForaDoHorario',
            'online',
            'onlineHeartbeatMs',
            'inatividadeMinutos',
            'inatividadeAteMs',
            'updatedAt',
          ].includes(k)
        );

      if (touchesProdutos && !colabPerms.pausarProdutos) {
        throw new Error(
          'Você não tem permissão para pausar ou despausar produtos do cardápio.'
        );
      }
      if (touchesHorarios && !colabPerms.abrirFecharLoja) {
        throw new Error(
          'Você não tem permissão para alterar o horário da loja.'
        );
      }
      if (touchesClima && !touchesStatus && !colabPerms.abrirFecharLoja) {
        throw new Error(
          'Você não tem permissão para abrir ou fechar a loja.'
        );
      }
      if (touchesStatus) {
        const nextAtiva = patch.ativa;
        const existingMotivo = String(found.data.pausaMotivo ?? '');
        const existingPausedManual = /pausad/i.test(existingMotivo);
        if (nextAtiva === false) {
          const rawMotivo =
            typeof body.pausaMotivo === 'string' ? body.pausaMotivo.trim() : '';
          const isPauseReason = !rawMotivo || /pausad/i.test(rawMotivo);
          if (isPauseReason && !colabPerms.pausarLoja) {
            throw new Error(
              'Você não tem permissão para pausar ou despausar a loja.'
            );
          }
          if (!isPauseReason && !colabPerms.abrirFecharLoja) {
            throw new Error(
              'Você não tem permissão para abrir ou fechar a loja.'
            );
          }
        } else if (nextAtiva === true) {
          if (existingPausedManual && !colabPerms.pausarLoja) {
            throw new Error(
              'Você não tem permissão para pausar ou despausar a loja.'
            );
          }
          if (!existingPausedManual && !colabPerms.abrirFecharLoja) {
            throw new Error(
              'Você não tem permissão para abrir ou fechar a loja.'
            );
          }
        }
      } else if (
        touchesHeartbeatOnly &&
        !colabPerms.abrirFecharLoja &&
        !colabPerms.pausarLoja
      ) {
        throw new Error(
          'Você não tem permissão para alterar o status da loja.'
        );
      }
    }

    try {
      await putDoc('lojas', found.docId, patch);
    } catch (err) {
      if (!isOwnerOrAdm && isActiveColabForLoja) {
        const existingRecord = found.data as unknown as Record<string, unknown>;
        const affectedKeys = Object.keys(patch).filter((k) => {
          try {
            return JSON.stringify(existingRecord[k]) !== JSON.stringify(patch[k]);
          } catch {
            return true;
          }
        });
        console.error(
          'Diagnóstico PATCH /api/lojas (colaborador):',
          JSON.stringify({
            lojaDocId: found.docId,
            existingIdType: typeof found.data.id,
            existingId: found.data.id,
            callerColabLojaId: caller.colaboradorLojaId,
            patchKeys: Object.keys(patch),
            affectedKeys,
            existingKeysCount: Object.keys(existingRecord).length,
            cardapioLen: Array.isArray(found.data.cardapio)
              ? found.data.cardapio.length
              : null,
            produtosLen: Array.isArray(existingRecord.produtos)
              ? existingRecord.produtos.length
              : null,
            aprovadoAdm: found.data.aprovadoAdm ?? null,
            existingAtiva: found.data.ativa,
            existingPausaMotivo: found.data.pausaMotivo ?? null,
            existingAbertaForaDoHorario: found.data.abertaForaDoHorario ?? null,
            existingClimaDeclarado: found.data.climaDeclarado ?? null,
            incomingAtiva: 'ativa' in patch ? patch.ativa : undefined,
            incomingPausaMotivo:
              'pausaMotivo' in patch ? patch.pausaMotivo : undefined,
            incomingAbertaForaDoHorario:
              'abertaForaDoHorario' in patch
                ? patch.abertaForaDoHorario
                : undefined,
            incomingClimaDeclarado:
              'climaDeclarado' in patch ? patch.climaDeclarado : undefined,
            blocked: Boolean(
              (found.data as { bloqueado?: boolean }).bloqueado ||
                found.data.bloqueadaAdm
            ),
            colabPermissoes: caller.colaboradorPermissoes,
          })
        );
      }
      throw err;
    }
    if (editingStoreCoverage) {
      const entDesc =
        patch.raioEntregadorKm === null
          ? 'padrão global'
          : patch.raioEntregadorKm !== undefined
          ? `${patch.raioEntregadorKm} km`
          : found.data.raioEntregadorKm
          ? `${found.data.raioEntregadorKm} km`
          : 'padrão global';
      const cobDesc =
        patch.coberturaEntregaKm === null
          ? 'padrão global'
          : patch.coberturaEntregaKm !== undefined
          ? `${patch.coberturaEntregaKm} km`
          : found.data.coberturaEntregaKm
          ? `${found.data.coberturaEntregaKm} km`
          : 'padrão global';
      await appendRegistro(
        'COBERTURA_LOJA_ATUALIZADA',
        `Cobertura da loja ${found.data.nome} atualizada com PIN ADM (Entregador: ${entDesc} · Radar/Entrega: ${cobDesc}).`
      );
    }
    return { ...found.data, ...patch } as T;
  }

  if (lojaMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas administradores podem excluir lojas.');
    const id = Number(lojaMatch[1]);
    if (body.admPassword) {
      const ok = await verifyAdmMasterPassword(String(body.admPassword));
      if (!ok) throw new Error('Senha ADM incorreta.');
    }
    const found = await findDocById<Loja>('lojas', id);
    if (found) {
      await removeDoc('lojas', found.docId);
      await appendRegistro('LOJA_EXCLUIDA', `Loja ${found.data.nome} excluída individualmente.`);
    }
    return { ok: true } as T;
  }

  const lojaApproveMatch = pathname.match(/^\/api\/lojas\/(\d+)\/aprovar-outro$/);
  if (lojaApproveMatch && method === 'POST') {
    const admCaller = await requireAdmCaller('Apenas administradores podem aprovar lojas.');
    const id = Number(lojaApproveMatch[1]);
    const found = await findDocById<Loja>('lojas', id);
    if (!found) throw new Error('Loja não encontrada.');
    const aprovar =
      body.approved !== undefined ? Boolean(body.approved) : body.aprovar !== false;
    await putDoc('lojas', found.docId, {
      aprovadoAdm: aprovar,
      ativa: false,
      onlineHeartbeatMs: null,
    });
    const revRef = doc(db, 'signatureReviews', `LOJA_${id}`);
    const revSnap = await getDoc(revRef).catch(() => null);
    if (revSnap?.exists()) {
      await putDoc('signatureReviews', `LOJA_${id}`, {
        status: aprovar ? 'APROVADO' : 'EM_ANALISE',
        motivoPendencia: '',
        reviewedAt: nowIso(),
        reviewedBy: admCaller.email || 'ADM',
        updatedAt: nowIso(),
      });
    }
    return { ok: true } as T;
  }

  if (pathname === '/api/lojas/pagar-todas' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem pagar repasses em lote.');
    const [lojas, cfgs, allPedidosLote] = await Promise.all([
      listCollection<Loja>('lojas'),
      getConfiguracoesFirestore(),
      listCollection<Pedido>('pedidos', 1000),
    ]);
    const existingMovs = parseCaixaMovimentacoes(cfgs);
    const balanceLote = computeConfirmedCaixaBalanceCents(
      allPedidosLote,
      existingMovs,
      parseCaixaResetAtMs(cfgs)
    );
    let totalCents = 0;
    const paidMovs: CaixaMovimentacao[] = [];
    const batch = writeBatch(db);
    const tsBatch = nowIso();
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();
    for (const l of lojas) {
      const rec = Math.max(0, toCents(l.saldoReceber));
      const dev = Math.max(0, toCents(l.saldoDevedor));
      const offset = Math.min(rec, dev);
      const netPay = rec - offset;
      if (netPay > 0 || offset > 0) {
        totalCents += netPay;
        batch.set(
          doc(db, 'lojas', String(l.id)),
          {
            saldoReceber: '0.00',
            saldoDevedor: fromCents(Math.max(0, dev - offset)).toFixed(2),
            totalPago: fromCents(toCents(l.totalPago) + netPay).toFixed(2),
          },
          { merge: true }
        );
        if (netPay > 0) {
          const valStr = fromCents(netPay).toFixed(2);
          paidMovs.push({
            id: `cx-lote-loja-${l.id}-${Date.now()}`,
            tipo: 'PAGAMENTO_LOJA',
            direcao: 'SAIDA',
            valor: valStr,
            dataHora: tsBatch,
            quemFez: admNome,
            paraQuem: l.nome,
            motivo: `Saída - Repasse Lojista em Lote - R$ ${valStr.replace('.', ',')}`,
            formaPagamento: 'Pix',
            status: 'PAGO',
            alvoTipo: 'LOJA',
            alvoId: l.id,
            lojaId: l.id,
            lojaNome: l.nome,
            ...(l.cidade ? { cidade: l.cidade } : {}),
          });
        }
      }
    }
    if (totalCents > balanceLote.saldoCents) {
      throw new Error(
        `Repasse em lote bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(
          balanceLote.saldoCents
        )
          .toFixed(2)
          .replace('.', ',')}, necessário: R$ ${fromCents(totalCents)
          .toFixed(2)
          .replace('.', ',')}).`
      );
    }
    if (totalCents > 0 || paidMovs.length > 0) {
      await batch.commit();
      if (paidMovs.length > 0) {
        await saveJsonConfigArray(
          CAIXA_MOVIMENTACOES_CONFIG_KEY,
          [...paidMovs, ...existingMovs].slice(0, 1500)
        );
      }
      await appendRegistro(
        'REPASSE_LOJAS_LOTE',
        'Repasse liquidado para todas as lojas.',
        fromCents(totalCents).toFixed(2)
      );
    }
    return { ok: true } as T;
  }

  const lojaPayMatch = pathname.match(/^\/api\/lojas\/(\d+)\/pagar$/);
  if (lojaPayMatch && method === 'POST') {
    const id = Number(lojaPayMatch[1]);
    return executeFirestoreApi<T>('/api/adm/finance/settle', {
      method: 'POST',
      body: JSON.stringify({
        tipo: 'LOJA',
        id,
        action: 'PAGAR',
        pin: body.pin,
        admNome: body.admNome,
      }),
    });
  }

  // ------------------------------------------
  // 9. ENTREGADORES & GPS & SEGURANÇA
  // ------------------------------------------
  if (
    (pathname === '/api/entregadores' || pathname === '/api/entregadores/self-register') &&
    method === 'POST'
  ) {
    const callerEntCreate = await resolveCallerAuthContext(true);
    if (!callerEntCreate.authenticated) {
      throw new Error('Faça login antes de cadastrar o entregador.');
    }
    const emailNorm = String(body.email || auth.currentUser?.email || '')
      .trim()
      .toLowerCase();
    const cpfRaw = String(body.cpf ?? '').trim();
    const uid = callerEntCreate.isAdm
      ? String(body.uid || '').trim()
      : callerEntCreate.uid;

    const id = generateNumericId();
    const hasSubmittedDocs = Boolean(
      String(body.termoAssinadoDataUrl ?? '').trim() ||
        String(body.cnhArquivoDataUrl ?? '').trim() ||
        String(body.crlvArquivoDataUrl ?? '').trim()
    );
    const isAdmManualCreate = callerEntCreate.isAdm && !hasSubmittedDocs;
    const aprovadoInicial = isAdmManualCreate ? body.aprovadoAdm !== false : false;
    const tipoVeiculo = normalizeDriverVehicleType(
      String(body.tipoVeiculo || body.veiculo || 'MOTO')
    );
    const deviceId = String(body.deviceId ?? '').trim();
    const createdAtIso = nowIso();
    const cidadeEntClean = String(body.cidade ?? '').trim();
    const estadoEntClean = String(body.estado ?? '').trim().toUpperCase();
    const enderecoEntClean = String(body.endereco ?? '').trim();
    const fotoRostoClean = String(body.fotoRosto ?? '').trim();
    const entregador: Entregador = {
      id,
      nome: String(body.nome ?? '').trim(),
      telefone: String(body.telefone ?? '').trim(),
      email: emailNorm,
      emailVerificado: true,
      cpf: cpfRaw,
      cnh: String(body.cnh ?? '').trim(),
      crlv: String(body.crlv ?? '').trim(),
      pix: String(body.pix ?? body.chavePix ?? '').trim(),
      endereco: enderecoEntClean,
      cidade: cidadeEntClean,
      estado: estadoEntClean,
      veiculo: getDriverVehicleDisplayLabel(tipoVeiculo, String(body.veiculo ?? '')),
      tipoVeiculo,
      distanciaMaxKm: Number(body.distanciaMaxKm ?? 7),
      fotoRosto: fotoRostoClean,
      fotoVerificacaoLogin: fotoRostoClean || undefined,
      verificacaoFacialFeita: Boolean(fotoRostoClean),
      dataVerificacaoFacial: fotoRostoClean ? createdAtIso : null,
      dispensaReconhecimentoFacial: false,
      dispositivosConfiaveis: deviceId ? [deviceId] : [],
      tentativasFalhasSenha: 0,
      aprovadoAdm: aprovadoInicial,
      bloqueadoAte: null,
      ultimoLoginEm: createdAtIso,
      ultimoDispositivo: deviceId,
      ultimoLoginLat: null,
      ultimoLoginLng: null,
      nivel: 1,
      recusasSeguidas: 0,
      aceitesSeguidos: 0,
      status: aprovadoInicial
        ? ((body.status as Entregador['status']) || 'OFFLINE')
        : 'OFFLINE',
      gpsAtivo: false,
      lat: null,
      lng: null,
      gpsUpdatedAt: null,
      saldoReceber: '0.00',
      saldoDevedor: '0.00',
      totalPago: '0.00',
      createdAt: createdAtIso,
    };
    const authEmailNorm = String(
      body.authEmail || (callerEntCreate.isAdm ? emailNorm : auth.currentUser?.email || emailNorm)
    )
      .trim()
      .toLowerCase();
    await putDoc('entregadores', String(id), {
      ...(entregador as unknown as Record<string, unknown>),
      uid: uid || undefined,
      authEmail: authEmailNorm,
      authUid: uid || undefined,
    });
    if (!aprovadoInicial || hasSubmittedDocs) {
      const reviewRecord: SignatureReviewRecord = {
        portal: 'ENTREGADOR',
        targetId: id,
        uid,
        status: aprovadoInicial ? 'APROVADO' : 'EM_ANALISE',
        motivoPendencia: '',
        nome: entregador.nome,
        email: emailNorm,
        authEmail: authEmailNorm,
        documento: cpfRaw,
        telefone: entregador.telefone,
        cidade: cidadeEntClean || undefined,
        estado: estadoEntClean || undefined,
        endereco: enderecoEntClean || undefined,
        tipoVeiculo,
        termoAssinadoDataUrl: String(body.termoAssinadoDataUrl ?? '').trim() || undefined,
        termoAssinadoNome: String(body.termoAssinadoNome ?? '').trim() || undefined,
        cnhArquivoDataUrl: String(body.cnhArquivoDataUrl ?? '').trim() || undefined,
        cnhArquivoNome: String(body.cnhArquivoNome ?? '').trim() || undefined,
        crlvArquivoDataUrl: String(body.crlvArquivoDataUrl ?? '').trim() || undefined,
        crlvArquivoNome: String(body.crlvArquivoNome ?? '').trim() || undefined,
        submittedAt: createdAtIso,
        updatedAt: createdAtIso,
      };
      await putDoc(
        'signatureReviews',
        `ENTREGADOR_${id}`,
        reviewRecord as unknown as Record<string, unknown>
      );
      if (!aprovadoInicial) {
        await createSystemNotificacao({
          portal: 'ADM',
          cidade: cidadeEntClean || undefined,
          titulo: 'Novo cadastro de entregador na fila de aprovação',
          mensagem: `O entregador ${entregador.nome}${cidadeEntClean ? ` (${cidadeEntClean})` : ''} enviou os documentos assinados e aguarda conferência na aba Cadastros.`,
        });
      }
    }
    if (uid) {
      await putDoc('users', uid, {
        uid,
        email: emailNorm,
        authEmail: authEmailNorm,
        nome: entregador.nome,
        portal: 'ENTREGADOR',
        targetId: id,
        portals: { ENTREGADOR: id },
        updatedAt: nowIso(),
      }).catch(() => {});
    }
    cachedCallerAuth = null;
    await appendRegistro(
      'ENTREGADOR_CRIADO',
      `Entregador ${entregador.nome} cadastrado${aprovadoInicial ? '.' : ' e enviado para a fila de aprovação.'}`
    ).catch(() => {});
    if (pathname === '/api/entregadores/self-register') {
      return { verified: true, entregador } as T;
    }
    return entregador as T;
  }

  const entMatch = pathname.match(/^\/api\/entregadores\/(\d+)$/);
  if (entMatch && method === 'PATCH') {
    const id = Number(entMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedEntregadorIds.has(id))) {
      throw new Error('Acesso negado: você só pode editar seu próprio cadastro de entregador.');
    }
    const found = await findDocById<Entregador>('entregadores', id);
    if (!found) throw new Error('Entregador não encontrado.');
    const patch: Record<string, unknown> = stripUndefined({ ...body });
    delete patch.senha;
    delete patch.id;
    delete patch.createdAt;
    if (!caller.isAdm) {
      delete patch.email;
      delete patch.saldoReceber;
      delete patch.saldoDevedor;
      delete patch.totalPago;
      delete patch.aprovadoAdm;
      delete patch.bloqueado;
      delete patch.bloqueadoAte;
      delete patch.dispensaReconhecimentoFacial;
      delete patch.emailVerificado;
      delete patch.tipoVeiculo;
      delete patch.veiculo;
      delete patch.distanciaMaxKm;
      delete patch.nivel;
      delete patch.nivelAtualizadoEm;
      delete patch.recusasSeguidas;
      delete patch.suspensoAte;
      delete patch.inativoAte;
      delete patch.motivoSuspensao;
      delete patch.naoDevolucoesCount;
      if (patch.status === 'RESERVA' || found.data.status === 'RESERVA') {
        delete patch.status;
      }
      const driverBlockedNow =
        Boolean(found.data.bloqueado) ||
        Boolean(
          found.data.bloqueadoAte &&
            Number.isFinite(Date.parse(found.data.bloqueadoAte)) &&
            Date.parse(found.data.bloqueadoAte) > Date.now()
        );
      if (
        (found.data.aprovadoAdm === false || driverBlockedNow) &&
        (patch.status === 'ONLINE' || patch.status === 'EM_ROTA')
      ) {
        delete patch.status;
      }
    }
    if (patch.tipoVeiculo) {
      patch.veiculo = getDriverVehicleDisplayLabel(String(patch.tipoVeiculo));
    }
    if (patch.climaDeclarado !== undefined) {
      patch.climaDeclaradoEm = nowIso();
    }
    await putDoc('entregadores', found.docId, patch);
    return { ...found.data, ...patch } as T;
  }

  if (entMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas administradores podem excluir entregadores.');
    const id = Number(entMatch[1]);
    if (body.admPassword) {
      const ok = await verifyAdmMasterPassword(String(body.admPassword));
      if (!ok) throw new Error('Senha ADM incorreta.');
    }
    const found = await findDocById<Entregador>('entregadores', id);
    if (found) {
      await removeDoc('entregadores', found.docId);
      await appendRegistro(
        'ENTREGADOR_EXCLUIDO',
        `Entregador ${found.data.nome} excluído individualmente.`
      );
    }
    return { ok: true } as T;
  }

  const entStatusMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/status$/);
  if (entStatusMatch && method === 'PATCH') {
    const id = Number(entStatusMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedEntregadorIds.has(id))) {
      throw new Error('Acesso negado: você só pode alterar seu próprio status.');
    }
    const found = await findDocById<Entregador>('entregadores', id);
    if (!found) throw new Error('Entregador não encontrado.');
    const nextStatus = String(body.status || 'OFFLINE');
    if (!caller.isAdm && (nextStatus === 'RESERVA' || found.data.status === 'RESERVA')) {
      throw new Error('Apenas administradores podem alterar o status de reserva.');
    }
    const isNowOnline = nextStatus === 'ONLINE' || nextStatus === 'EM_ROTA';
    const isDriverBlockedNow =
      Boolean(found.data.bloqueado) ||
      Boolean(
        found.data.bloqueadoAte &&
          Number.isFinite(Date.parse(found.data.bloqueadoAte)) &&
          Date.parse(found.data.bloqueadoAte) > Date.now()
      );
    if (!caller.isAdm && isNowOnline && isDriverBlockedNow) {
      throw new Error(
        'Sua conta de entregador está bloqueada pelo administrador e não pode ficar online.'
      );
    }
    if (!caller.isAdm && isNowOnline && found.data.aprovadoAdm === false) {
      throw new Error(
        'Seu cadastro ainda aguarda aprovação do ADM antes de ficar online.'
      );
    }
    const stamp = nowIso();
    await putDoc('entregadores', found.docId, {
      status: nextStatus,
      gpsAtivo: isNowOnline,
      ...(isNowOnline ? { gpsUpdatedAt: stamp } : {}),
      ultimaAtividadeEm: stamp,
    });
    void syncDriverGpsToFirestore({
      entregadorId: id,
      online: isNowOnline,
      lat: found.data.lat ?? null,
      lng: found.data.lng ?? null,
      nome: found.data.nome,
    });
    return { ok: true, status: nextStatus } as T;
  }

  const entGpsMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/gps$/);
  if (entGpsMatch && method === 'POST') {
    const id = Number(entGpsMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedEntregadorIds.has(id))) {
      throw new Error('Acesso negado: apenas o entregador titular pode atualizar seu GPS.');
    }
    const [found, allPedidosGps] = await Promise.all([
      findDocById<Entregador>('entregadores', id),
      listPedidosScoped('entregadorId', id, 150),
    ]);
    const gpsAtivo = Boolean(body.gpsAtivo);
    const isDriverBlockedGps =
      Boolean(found?.data.bloqueado) ||
      Boolean(
        found?.data.bloqueadoAte &&
          Number.isFinite(Date.parse(found.data.bloqueadoAte)) &&
          Date.parse(found.data.bloqueadoAte) > Date.now()
      );
    const hasActiveRun = getDriverActiveBatchOrders(id, allPedidosGps).length > 0;
    if (!caller.isAdm && gpsAtivo && !hasActiveRun && isDriverBlockedGps) {
      throw new Error(
        'Sua conta de entregador está bloqueada pelo administrador e não pode ativar o GPS online.'
      );
    }
    if (!caller.isAdm && gpsAtivo && !hasActiveRun && found?.data.aprovadoAdm === false) {
      throw new Error(
        'Seu cadastro ainda aguarda aprovação do ADM antes de ficar online.'
      );
    }
    const rawLat = Number(body.lat);
    const rawLng = Number(body.lng);
    const hasIncomingCoords =
      body.lat !== undefined &&
      body.lat !== null &&
      body.lng !== undefined &&
      body.lng !== null &&
      isValidNonZeroCoords(rawLat, rawLng);
    const lat = hasIncomingCoords ? rawLat : found?.data.lat ?? null;
    const lng = hasIncomingCoords ? rawLng : found?.data.lng ?? null;
    const stamp = nowIso();
    const nextStatus =
      found?.data.status === 'RESERVA'
        ? 'RESERVA'
        : hasActiveRun
        ? 'EM_ROTA'
        : gpsAtivo
        ? 'ONLINE'
        : 'OFFLINE';

    const updatePatch: Record<string, unknown> = {
      gpsAtivo: hasActiveRun ? true : gpsAtivo,
      status: nextStatus,
      lat,
      lng,
      ultimaAtividadeEm: stamp,
      updatedAt: stamp,
      ...(gpsAtivo || hasActiveRun ? { gpsUpdatedAt: stamp } : {}),
      ...(body.climaDeclarado !== undefined
        ? { climaDeclarado: body.climaDeclarado, climaDeclaradoEm: stamp }
        : {}),
    };

    if (found) {
      await putDoc('entregadores', found.docId, updatePatch);
    }
    void syncDriverGpsToFirestore({
      entregadorId: id,
      online: Boolean(updatePatch.gpsAtivo),
      lat,
      lng,
      nome: found?.data.nome,
    });
    return {
      ok: true,
      entregador: found ? { ...found.data, ...updatePatch } : null,
    } as T;
  }

  const entVehReqMatch = pathname.match(
    /^\/api\/entregadores\/(\d+)\/solicitar-troca-veiculo-cadastro$/
  );
  if (entVehReqMatch && method === 'POST') {
    const id = Number(entVehReqMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedEntregadorIds.has(id))) {
      throw new Error('Acesso negado: apenas o entregador titular pode solicitar troca de veículo.');
    }
    const found = await findDocById<Entregador>('entregadores', id);
    if (!found) throw new Error('Entregador não encontrado.');
    const cfgs = await getConfiguracoesFirestore();
    const list = parseDriverVehicleChangeRequests(cfgs);
    const atualTipo = normalizeDriverVehicleType(
      found.data.tipoVeiculo || found.data.veiculo
    );
    const solicTipo = normalizeDriverVehicleType(String(body.tipoVeiculo ?? 'MOTO'));
    const req: DriverVehicleChangeRequest = {
      id: `veh_${Date.now()}`,
      entregadorId: id,
      entregadorNome: found.data.nome,
      cidade: found.data.cidade || '',
      veiculoAtualTipo: atualTipo,
      veiculoAtualLabel: getDriverVehicleDisplayLabel(atualTipo),
      veiculoSolicitadoTipo: solicTipo,
      veiculoSolicitadoLabel: getDriverVehicleDisplayLabel(solicTipo),
      motivo: String(body.motivo ?? '').trim(),
      status: 'PENDENTE',
      solicitadoEm: nowIso(),
    };
    await saveJsonConfigArray(DRIVER_VEHICLE_REQUESTS_CONFIG_KEY, [req, ...list]);
    return { ok: true, request: req } as T;
  }

  const entVehDecideMatch = pathname.match(
    /^\/api\/entregadores\/troca-veiculo-pedidos\/([^/]+)\/decidir$/
  );
  if (entVehDecideMatch && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem aprovar troca de veículo.');
    const requestId = decodeURIComponent(entVehDecideMatch[1]);
    const decision = String(body.decisao ?? body.status ?? 'NEGADO').toUpperCase();
    const approved = decision === 'APROVADO' || decision === 'APROVAR';
    const cfgs = await getConfiguracoesFirestore();
    const list = parseDriverVehicleChangeRequests(cfgs);
    const target = list.find((r) => r.id === requestId);
    if (target && approved) {
      const ent = await findDocById<Entregador>('entregadores', target.entregadorId);
      if (ent) {
        await putDoc('entregadores', ent.docId, {
          tipoVeiculo: target.veiculoSolicitadoTipo,
          veiculo: target.veiculoSolicitadoLabel,
        });
      }
    }
    const updated = list.map((r) =>
      r.id === requestId
        ? {
            ...r,
            status: approved ? ('APROVADO' as const) : ('NEGADO' as const),
            decididoEm: nowIso(),
            decididoPor: auth.currentUser?.email || 'ADM',
            observacaoAdmin: String(body.observacaoAdmin ?? ''),
          }
        : r
    );
    await saveJsonConfigArray(DRIVER_VEHICLE_REQUESTS_CONFIG_KEY, updated);
    return { ok: true } as T;
  }

  if (pathname === '/api/entregadores/pagar-todos' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem pagar entregadores em lote.');
    const [ents, cfgs, allPedidosLoteEnt] = await Promise.all([
      listCollection<Entregador>('entregadores'),
      getConfiguracoesFirestore(),
      listCollection<Pedido>('pedidos', 1000),
    ]);
    const existingMovs = parseCaixaMovimentacoes(cfgs);
    const balanceLoteEnt = computeConfirmedCaixaBalanceCents(
      allPedidosLoteEnt,
      existingMovs,
      parseCaixaResetAtMs(cfgs)
    );
    let totalCents = 0;
    const paidMovs: CaixaMovimentacao[] = [];
    const batch = writeBatch(db);
    const tsBatch = nowIso();
    const admNome = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();
    for (const e of ents) {
      const rec = Math.max(0, toCents(e.saldoReceber));
      const dev = Math.max(0, toCents(e.saldoDevedor));
      const offset = Math.min(rec, dev);
      const netPay = rec - offset;
      if (netPay > 0 || offset > 0) {
        totalCents += netPay;
        batch.set(
          doc(db, 'entregadores', String(e.id)),
          {
            saldoReceber: '0.00',
            saldoDevedor: fromCents(Math.max(0, dev - offset)).toFixed(2),
            totalPago: fromCents(toCents(e.totalPago) + netPay).toFixed(2),
          },
          { merge: true }
        );
        if (netPay > 0) {
          const valStr = fromCents(netPay).toFixed(2);
          paidMovs.push({
            id: `cx-lote-ent-${e.id}-${Date.now()}`,
            tipo: 'PAGAMENTO_ENTREGADOR',
            direcao: 'SAIDA',
            valor: valStr,
            dataHora: tsBatch,
            quemFez: admNome,
            paraQuem: e.nome,
            motivo: `Saída - Repasse Entregador em Lote - R$ ${valStr.replace('.', ',')}`,
            formaPagamento: 'Pix',
            status: 'PAGO',
            alvoTipo: 'ENTREGADOR',
            alvoId: e.id,
            ...(e.cidade ? { cidade: e.cidade } : {}),
          });
        }
      }
    }
    if (totalCents > balanceLoteEnt.saldoCents) {
      throw new Error(
        `Repasse em lote bloqueado: saldo confirmado em Caixa insuficiente (disponível: R$ ${fromCents(
          balanceLoteEnt.saldoCents
        )
          .toFixed(2)
          .replace('.', ',')}, necessário: R$ ${fromCents(totalCents)
          .toFixed(2)
          .replace('.', ',')}).`
      );
    }
    if (totalCents > 0 || paidMovs.length > 0) {
      await batch.commit();
      if (paidMovs.length > 0) {
        await saveJsonConfigArray(
          CAIXA_MOVIMENTACOES_CONFIG_KEY,
          [...paidMovs, ...existingMovs].slice(0, 1500)
        );
      }
      await appendRegistro(
        'REPASSE_ENTREGADORES_LOTE',
        'Repasse liquidado para todos os entregadores.',
        fromCents(totalCents).toFixed(2)
      );
    }
    return { ok: true } as T;
  }

  const entPayMatch = pathname.match(/^\/api\/entregadores\/(\d+)\/pagar$/);
  if (entPayMatch && method === 'POST') {
    return executeFirestoreApi<T>('/api/adm/finance/settle', {
      method: 'POST',
      body: JSON.stringify({
        tipo: 'ENTREGADOR',
        id: Number(entPayMatch[1]),
        action: 'PAGAR',
      }),
    });
  }

  if (pathname === '/api/entregador/security/session-status' && method === 'GET') {
    const deviceId = parsedUrl.searchParams.get('deviceId') || '';
    const requestedEntId = Number(parsedUrl.searchParams.get('entregadorId') || 0);
    const ents = await listCollection<
      Entregador & { uid?: string; authUid?: string; authEmail?: string }
    >('entregadores');
    const curUid = (auth.currentUser?.uid || '').trim();
    const emailNorm = (auth.currentUser?.email || '').trim().toLowerCase();
    const matched =
      (requestedEntId ? ents.find((e) => Number(e.id) === requestedEntId) : undefined) ||
      (curUid
        ? ents.find(
            (e) =>
              String(e.id) === curUid ||
              String(e.uid || '').trim() === curUid ||
              String(e.authUid || '').trim() === curUid
          )
        : undefined) ||
      (emailNorm
        ? ents.find(
            (e) =>
              normAuthEmail(e.email) === emailNorm ||
              normAuthEmail(e.authEmail) === emailNorm
          )
        : undefined) ||
      null;
    const trusted = Boolean(
      matched &&
        deviceId &&
        Array.isArray(matched.dispositivosConfiaveis) &&
        matched.dispositivosConfiaveis.includes(deviceId)
    );
    const registeredFoto = String(matched?.fotoRosto ?? '').trim();
    return {
      hasEntregador: Boolean(matched),
      entregadorId: matched?.id ?? null,
      entregadorNome: matched?.nome ?? '',
      entregadorEmail: matched?.email ?? emailNorm,
      entregadorTelefone: matched?.telefone ?? '',
      hasOfficialFace: Boolean(registeredFoto),
      hasFotoRosto: Boolean(registeredFoto),
      fotoRosto: registeredFoto,
      dispensaReconhecimentoFacial: Boolean(matched?.dispensaReconhecimentoFacial),
      deviceAlreadyConfirmed: trusted || Boolean(matched?.dispensaReconhecimentoFacial),
      needsDeviceVerification: Boolean(matched && !trusted && !matched.dispensaReconhecimentoFacial),
      entregadoresDisponiveis: ents.map((e) => ({ id: e.id, nome: e.nome })),
    } as T;
  }

  if (
    pathname === '/api/entregador/security/send-device-code' ||
    pathname === '/api/entregador/security/verify-device-code'
  ) {
    const entId = Number(body.entregadorId);
    const deviceId = String(body.deviceId ?? '').trim();
    if (
      pathname.endsWith('/verify-device-code') &&
      Number.isFinite(entId) &&
      deviceId
    ) {
      const found = await findDocById<Entregador>('entregadores', entId);
      if (found) {
        const list = Array.from(
          new Set([...(found.data.dispositivosConfiaveis || []), deviceId])
        ).slice(-20);
        await putDoc('entregadores', found.docId, { dispositivosConfiaveis: list });
      }
    }
    return { ok: true, verified: true } as T;
  }

  if (pathname === '/api/entregador/security/save-official-face' && method === 'POST') {
    const entId = Number(body.entregadorId);
    let callerFace = await resolveCallerAuthContext();
    if (
      !callerFace.authenticated ||
      (!callerFace.isAdm && !callerFace.ownedEntregadorIds.has(entId))
    ) {
      callerFace = await resolveCallerAuthContext(true);
    }
    const found = await findDocById<
      Entregador & { uid?: string; authUid?: string; authEmail?: string }
    >('entregadores', entId);
    if (!found) throw new Error('Entregador não encontrado.');
    const curUid = callerFace.uid || (auth.currentUser?.uid || '').trim();
    const curEmail = callerFace.email || normAuthEmail(auth.currentUser?.email);
    const isOwner =
      callerFace.isAdm ||
      callerFace.ownedEntregadorIds.has(entId) ||
      (curUid !== '' && found.docId === curUid) ||
      matchesCallerIdentity(found.data, curUid, curEmail);
    if (!callerFace.authenticated || !isOwner) {
      throw new Error(
        'Acesso negado: você só pode cadastrar a selfie oficial da sua própria conta.'
      );
    }
    const fotoRosto = String(body.fotoRosto ?? '').trim();
    if (!fotoRosto || !fotoRosto.startsWith('data:image/')) {
      throw new Error('Selfie facial inválida. Tire a foto pela câmera frontal novamente.');
    }
    const deviceId = String(body.deviceId ?? '').trim();
    const devices = (
      deviceId
        ? Array.from(new Set([...(found.data.dispositivosConfiaveis || []), deviceId]))
        : found.data.dispositivosConfiaveis || []
    ).slice(-20);
    const tsFace = nowIso();
    const updatedEnt: Entregador = {
      ...found.data,
      fotoRosto,
      fotoVerificacaoLogin: fotoRosto,
      verificacaoFacialFeita: true,
      dataVerificacaoFacial: tsFace,
      dispositivosConfiaveis: devices,
      ultimoLoginEm: tsFace,
      ultimoDispositivo: String(body.deviceInfo ?? deviceId),
    };
    await putDoc('entregadores', found.docId, {
      fotoRosto,
      fotoVerificacaoLogin: fotoRosto,
      verificacaoFacialFeita: true,
      dataVerificacaoFacial: tsFace,
      dispositivosConfiaveis: devices,
      ultimoLoginEm: tsFace,
      ultimoDispositivo: updatedEnt.ultimoDispositivo,
      ...(curUid && !callerFace.isAdm ? { uid: curUid, authUid: curUid } : {}),
    });
    if (curUid && !callerFace.isAdm) {
      void putDoc('users', curUid, {
        uid: curUid,
        email: found.data.email || curEmail,
        authEmail: curEmail || found.data.authEmail || found.data.email,
        nome: found.data.nome,
        portal: 'ENTREGADOR',
        targetId: found.data.id,
        portals: { ENTREGADOR: found.data.id },
        updatedAt: tsFace,
      }).catch(() => {});
    }
    const loginId = generateNumericId();
    await putDoc('entregadorLogins', String(loginId), {
      id: loginId,
      entregadorId: found.data.id,
      email: found.data.email,
      nome: found.data.nome,
      deviceId,
      deviceInfo: updatedEnt.ultimoDispositivo,
      ipAddress: '',
      lat: null,
      lng: null,
      localizacaoTexto: 'Cadastro oficial de rosto',
      novoDispositivo: false,
      rostoReconhecido: true,
      sucesso: true,
      motivo: 'Selfie oficial registrada pelo entregador',
      createdAt: tsFace,
    }).catch(() => {});
    cachedCallerAuth = null;
    return { ok: true, entregador: updatedEnt } as T;
  }

  if (pathname === '/api/entregador/security/verify-face' && method === 'POST') {
    const entId = Number(body.entregadorId);
    let callerVerify = await resolveCallerAuthContext();
    if (
      !callerVerify.authenticated ||
      (!callerVerify.isAdm && !callerVerify.ownedEntregadorIds.has(entId))
    ) {
      callerVerify = await resolveCallerAuthContext(true);
    }
    const found = await findDocById<
      Entregador & { uid?: string; authUid?: string; authEmail?: string }
    >('entregadores', entId);
    if (!found) throw new Error('Entregador não encontrado.');
    const curUid = callerVerify.uid || (auth.currentUser?.uid || '').trim();
    const curEmail = callerVerify.email || normAuthEmail(auth.currentUser?.email);
    const isOwner =
      callerVerify.isAdm ||
      callerVerify.ownedEntregadorIds.has(entId) ||
      (curUid !== '' && found.docId === curUid) ||
      matchesCallerIdentity(found.data, curUid, curEmail);
    if (!callerVerify.authenticated || !isOwner) {
      throw new Error(
        'Acesso negado: você só pode verificar o rosto da sua própria conta de entregador.'
      );
    }
    const matched = body.matched !== false;
    const deviceId = String(body.deviceId ?? '').trim();
    const deviceInfo = String(body.deviceInfo ?? deviceId);
    const parsedLat = Number.isFinite(Number(body.lat)) ? Number(body.lat) : null;
    const parsedLng = Number.isFinite(Number(body.lng)) ? Number(body.lng) : null;
    const loginPhoto = String(body.fotoRosto ?? '').trim();
    const tsVerify = nowIso();

    if (!matched) {
      const loginId = generateNumericId();
      await putDoc('entregadorLogins', String(loginId), {
        id: loginId,
        entregadorId: found.data.id,
        email: found.data.email,
        nome: found.data.nome,
        deviceId,
        deviceInfo,
        ipAddress: '',
        lat: parsedLat,
        lng: parsedLng,
        localizacaoTexto:
          parsedLat !== null && parsedLng !== null
            ? `${parsedLat.toFixed(4)}, ${parsedLng.toFixed(4)}`
            : 'GPS não informado',
        novoDispositivo: Boolean(
          deviceId && !(found.data.dispositivosConfiaveis || []).includes(deviceId)
        ),
        rostoReconhecido: false,
        sucesso: false,
        motivo: String(body.reason || 'Foto não confere, tente de novo'),
        createdAt: tsVerify,
      }).catch(() => {});
      return { verified: false } as T;
    }

    const devices = (
      deviceId
        ? Array.from(new Set([...(found.data.dispositivosConfiaveis || []), deviceId]))
        : found.data.dispositivosConfiaveis || []
    ).slice(-20);
    const validLoginPhoto =
      loginPhoto && loginPhoto.startsWith('data:image/') && loginPhoto.length <= 850000
        ? loginPhoto
        : undefined;
    const updatedEnt: Entregador = {
      ...found.data,
      ...(validLoginPhoto ? { fotoVerificacaoLogin: validLoginPhoto } : {}),
      verificacaoFacialFeita: true,
      dataVerificacaoFacial: tsVerify,
      dispositivosConfiaveis: devices,
      ultimoLoginEm: tsVerify,
      ultimoDispositivo: deviceInfo,
      ultimoLoginLat: parsedLat,
      ultimoLoginLng: parsedLng,
    };
    await putDoc('entregadores', found.docId, {
      ...(validLoginPhoto ? { fotoVerificacaoLogin: validLoginPhoto } : {}),
      verificacaoFacialFeita: true,
      dataVerificacaoFacial: tsVerify,
      dispositivosConfiaveis: devices,
      ultimoLoginEm: updatedEnt.ultimoLoginEm,
      ultimoDispositivo: updatedEnt.ultimoDispositivo,
      ultimoLoginLat: updatedEnt.ultimoLoginLat,
      ultimoLoginLng: updatedEnt.ultimoLoginLng,
      ...(curUid && !callerVerify.isAdm ? { uid: curUid, authUid: curUid } : {}),
    });
    if (curUid && !callerVerify.isAdm) {
      void putDoc('users', curUid, {
        uid: curUid,
        email: found.data.email || curEmail,
        authEmail: curEmail || found.data.authEmail || found.data.email,
        nome: found.data.nome,
        portal: 'ENTREGADOR',
        targetId: found.data.id,
        portals: { ENTREGADOR: found.data.id },
        updatedAt: tsVerify,
      }).catch(() => {});
    }
    const loginId = generateNumericId();
    await putDoc('entregadorLogins', String(loginId), {
      id: loginId,
      entregadorId: found.data.id,
      email: found.data.email,
      nome: found.data.nome,
      deviceId,
      deviceInfo: updatedEnt.ultimoDispositivo,
      ipAddress: '',
      lat: updatedEnt.ultimoLoginLat,
      lng: updatedEnt.ultimoLoginLng,
      localizacaoTexto:
        updatedEnt.ultimoLoginLat !== null && updatedEnt.ultimoLoginLng !== null
          ? `${updatedEnt.ultimoLoginLat.toFixed(4)}, ${updatedEnt.ultimoLoginLng.toFixed(4)}`
          : 'GPS não informado',
      novoDispositivo: false,
      rostoReconhecido: true,
      sucesso: true,
      motivo: 'Verificado pelo app',
      createdAt: tsVerify,
    }).catch(() => {});
    cachedCallerAuth = null;
    return { verified: true, entregador: updatedEnt } as T;
  }

  const entSecReqMatch = pathname.match(
    /^\/api\/entregadores\/(\d+)\/security\/(request-change|confirm-change)$/
  );
  if (entSecReqMatch && method === 'POST') {
    const entId = Number(entSecReqMatch[1]);
    const kind = entSecReqMatch[2];
    const callerSecChg = await resolveCallerAuthContext();
    if (
      !callerSecChg.authenticated ||
      (!callerSecChg.isAdm && !callerSecChg.ownedEntregadorIds.has(entId))
    ) {
      throw new Error(
        'Acesso negado: você só pode alterar dados sensíveis da sua própria conta.'
      );
    }
    const found = await findDocById<
      Entregador & {
        pendingSecurityChangeField?: string;
        pendingSecurityChangeValue?: string;
        pendingSecurityChangeHash?: string;
        pendingSecurityChangeExpiresAt?: string;
      }
    >('entregadores', entId);
    if (!found) {
      throw new Error('Entregador não encontrado.');
    }
    if (kind === 'request-change') {
      const campo = String(body.campo ?? '').toUpperCase();
      const novoValor = String(body.novoValor ?? '').trim();
      if ((campo !== 'CPF' && campo !== 'FOTO_ROSTO') || !novoValor) {
        throw new Error('Dados inválidos para solicitação de alteração.');
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      const codeHash = await hashPasswordForHistory(
        `sec-change:${found.data.id}:${campo}`,
        code
      );
      await putDoc('entregadores', found.docId, {
        pendingSecurityChangeField: campo,
        pendingSecurityChangeValue: novoValor,
        pendingSecurityChangeHash: codeHash,
        pendingSecurityChangeExpiresAt: new Date(
          Date.now() + 15 * 60 * 1000
        ).toISOString(),
      });
      return {
        pending: true,
        email: found.data.email,
        campo: campo as 'CPF' | 'FOTO_ROSTO',
      } as T;
    }
    const campo = String(body.campo ?? '').toUpperCase();
    const code = String(body.code ?? '').trim();
    const storedHash = String(found.data.pendingSecurityChangeHash ?? '').trim();
    const storedField = String(found.data.pendingSecurityChangeField ?? '').trim();
    const storedValue = String(found.data.pendingSecurityChangeValue ?? '').trim();
    const expiresAtMs = found.data.pendingSecurityChangeExpiresAt
      ? Date.parse(found.data.pendingSecurityChangeExpiresAt)
      : 0;
    const candidateHash = code
      ? await hashPasswordForHistory(`sec-change:${found.data.id}:${campo}`, code)
      : '';
    if (
      !storedHash ||
      storedField !== campo ||
      !storedValue ||
      !expiresAtMs ||
      Date.now() > expiresAtMs ||
      candidateHash !== storedHash
    ) {
      throw new Error('Código de confirmação inválido ou expirado.');
    }
    const patch = stripUndefined({
      cpf: campo === 'CPF' ? storedValue : undefined,
      fotoRosto: campo === 'FOTO_ROSTO' ? storedValue : undefined,
      pendingSecurityChangeField: '',
      pendingSecurityChangeValue: '',
      pendingSecurityChangeHash: '',
      pendingSecurityChangeExpiresAt: '',
    });
    await putDoc('entregadores', found.docId, patch);
    return { ...found.data, ...patch } as T;
  }

  // ------------------------------------------
  // 10. CLIENTES
  // ------------------------------------------
  if (pathname === '/api/clientes' && method === 'POST') {
    const callerCliCreate = await resolveCallerAuthContext(true);
    if (!callerCliCreate.authenticated) {
      throw new Error('Faça login antes de criar o cadastro de cliente.');
    }
    const emailNorm = String(body.email || auth.currentUser?.email || '')
      .trim()
      .toLowerCase();
    const cpfRaw = String(body.cpf ?? '').trim();
    const uid = callerCliCreate.isAdm
      ? String(body.uid || auth.currentUser?.uid || '').trim()
      : callerCliCreate.uid;

    const id = generateNumericId();
    const rawFotoUrl = typeof body.fotoUrl === 'string' ? body.fotoUrl.trim() : '';
    const validInitFotoUrl =
      rawFotoUrl &&
      rawFotoUrl.length <= 290000 &&
      (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(rawFotoUrl) ||
        /^https:\/\//i.test(rawFotoUrl))
        ? rawFotoUrl
        : undefined;
    const cliente: Cliente = {
      id,
      nome: String(body.nome ?? '').trim(),
      ...(validInitFotoUrl ? { fotoUrl: validInitFotoUrl } : {}),
      telefone: String(body.telefone ?? '').trim(),
      cpf: cpfRaw,
      email: emailNorm,
      emailVerificado: true,
      enderecoPadrao: String(body.enderecoPadrao ?? body.endereco ?? '').trim(),
      cidade: String(body.cidade ?? '').trim(),
      estado: String(body.estado ?? '').trim().toUpperCase(),
      bloqueado: false,
      estradaDeChao: Boolean(body.estradaDeChao),
      cidadeCapital: Boolean(body.cidadeCapital),
      lat: Number.isFinite(Number(body.lat)) ? Number(body.lat) : ALEGRE_ES_CENTER.lat,
      lng: Number.isFinite(Number(body.lng)) ? Number(body.lng) : ALEGRE_ES_CENTER.lng,
      saldoCreditos: '0.00',
      createdAt: nowIso(),
    };
    const authEmailNorm = String(
      body.authEmail || auth.currentUser?.email || emailNorm
    )
      .trim()
      .toLowerCase();
    await putDoc('clientes', String(id), {
      ...(cliente as unknown as Record<string, unknown>),
      uid,
      authEmail: authEmailNorm,
      authUid: uid,
    });
    if (uid) {
      await putDoc('users', uid, {
        uid,
        email: emailNorm,
        authEmail: authEmailNorm,
        nome: cliente.nome,
        portal: 'CLIENTE',
        targetId: id,
        portals: { CLIENTE: id },
        updatedAt: nowIso(),
      }).catch(() => {});
    }
    cachedCallerAuth = null;
    return cliente as T;
  }

  const cliPrepMigrationMatch = pathname.match(
    /^\/api\/clientes\/(\d+)\/prepare-email-migration$/
  );
  if (cliPrepMigrationMatch && method === 'POST') {
    const id = Number(cliPrepMigrationMatch[1]);
    cachedCallerAuth = null;
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedClienteIds.has(id))) {
      throw new Error('Acesso negado: você só pode preparar a troca do seu próprio e-mail.');
    }
    const newUid = String(body.newUid ?? '').trim();
    if (!newUid || newUid.length > 128) {
      throw new Error('Nova credencial de autenticação inválida.');
    }
    const found = await findDocById<Cliente>('clientes', id);
    if (!found) throw new Error('Cliente não encontrado.');
    await putDoc('clientes', found.docId, { authUid: newUid });
    cachedCallerAuth = null;
    return { ok: true, id, authUid: newUid } as T;
  }

  const cliSyncEmailMatch = pathname.match(/^\/api\/clientes\/(\d+)\/sync-verified-email$/);
  if (cliSyncEmailMatch && method === 'POST') {
    const id = Number(cliSyncEmailMatch[1]);
    cachedCallerAuth = null;
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedClienteIds.has(id))) {
      throw new Error('Acesso negado: você só pode atualizar o seu próprio e-mail.');
    }
    const newEmail = String(body.email ?? '').trim().toLowerCase();
    const authEmailNow = String(auth.currentUser?.email ?? '').trim().toLowerCase();
    const expectedScoped = buildPortalScopedAuthEmail(newEmail, 'CLIENTE').toLowerCase();
    const matchesCurrentSession =
      Boolean(newEmail) &&
      Boolean(authEmailNow) &&
      (authEmailNow === newEmail || authEmailNow === expectedScoped);
    if (!matchesCurrentSession) {
      throw new Error('E-mail verificado não confere com a sessão atual.');
    }
    const found = await findDocById<Cliente>('clientes', id);
    if (!found) throw new Error('Cliente não encontrado.');
    const curUid = auth.currentUser?.uid?.trim() || '';
    const patch: Record<string, unknown> = {
      email: newEmail,
      authEmail: authEmailNow,
      emailVerificado: true,
    };
    if (curUid) {
      patch.uid = curUid;
      patch.authUid = curUid;
    }
    await putDoc('clientes', found.docId, patch);
    if (curUid) {
      await putDoc('users', curUid, {
        uid: curUid,
        email: newEmail,
        authEmail: authEmailNow,
        nome: found.data.nome || undefined,
        portal: 'CLIENTE',
        targetId: id,
        portals: { CLIENTE: id },
        updatedAt: nowIso(),
      }).catch(() => {});
    }
    cachedCallerAuth = null;
    return { ...found.data, ...patch } as T;
  }

  const cliMatch = pathname.match(/^\/api\/clientes\/(\d+)$/);
  if (cliMatch && method === 'PATCH') {
    const id = Number(cliMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedClienteIds.has(id))) {
      throw new Error('Acesso negado: você só pode editar o seu próprio cadastro.');
    }
    const found = await findDocById<Cliente>('clientes', id);
    if (!found) throw new Error('Cliente não encontrado.');
    const patch = stripUndefined({ ...body });
    delete patch.senha;
    delete patch.id;
    delete patch.createdAt;
    if (!caller.isAdm) {
      delete patch.nome;
      delete patch.cpf;
      delete patch.email;
      delete patch.authEmail;
      delete patch.uid;
      delete patch.authUid;
      delete patch.saldoCreditos;
      delete patch.saldoBTM;
      delete patch.saldoCarteira;
      delete patch.saldoAtual;
      delete patch.bloqueado;
      delete patch.estradaDeChaoTravada;
      delete patch.emailVerificado;
    }
    if ('fotoUrl' in patch) {
      const rawFoto = typeof patch.fotoUrl === 'string' ? patch.fotoUrl.trim() : '';
      if (rawFoto === '') {
        patch.fotoUrl = '';
      } else if (
        rawFoto.length <= 290000 &&
        (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(rawFoto) ||
          /^https:\/\//i.test(rawFoto))
      ) {
        patch.fotoUrl = rawFoto;
      } else {
        throw new Error('Foto de perfil inválida ou acima do tamanho permitido.');
      }
    }
    await putDoc('clientes', found.docId, patch);
    return { ...found.data, ...patch } as T;
  }

  if (cliMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas administradores podem excluir clientes.');
    const id = Number(cliMatch[1]);
    if (body.admPassword) {
      const ok = await verifyAdmMasterPassword(String(body.admPassword));
      if (!ok) throw new Error('Senha ADM incorreta.');
    }
    const found = await findDocById<Cliente>('clientes', id);
    if (found) {
      await removeDoc('clientes', found.docId);
      await appendRegistro('CLIENTE_EXCLUIDO', `Cliente ${found.data.nome} excluído.`);
    }
    return { ok: true } as T;
  }

  const cliFlagsMatch = pathname.match(/^\/api\/clientes\/(\d+)\/flags$/);
  if (cliFlagsMatch && method === 'PATCH') {
    const id = Number(cliFlagsMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedClienteIds.has(id))) {
      throw new Error('Acesso negado: você só pode alterar seu próprio endereço.');
    }
    const found = await findDocById<Cliente>('clientes', id);
    if (found) {
      if (caller.isAdm) {
        await putDoc('clientes', found.docId, stripUndefined({ ...body }));
      } else {
        const safePatch: Record<string, unknown> = {};
        if (typeof body.enderecoPadrao === 'string') {
          safePatch.enderecoPadrao = body.enderecoPadrao.trim();
        }
        if (Array.isArray(body.enderecosSalvos)) {
          safePatch.enderecosSalvos = body.enderecosSalvos;
        }
        if (typeof body.lat === 'number' && Number.isFinite(body.lat)) {
          safePatch.lat = body.lat;
        }
        if (typeof body.lng === 'number' && Number.isFinite(body.lng)) {
          safePatch.lng = body.lng;
        }
        if (body.estradaDeChao !== undefined) {
          safePatch.estradaDeChao = found.data.estradaDeChaoTravada
            ? true
            : Boolean(body.estradaDeChao);
        }
        if (body.cidadeCapital !== undefined) {
          safePatch.cidadeCapital = Boolean(body.cidadeCapital);
        }
        if (typeof body.cidade === 'string') {
          safePatch.cidade = body.cidade.trim();
        }
        if (typeof body.estado === 'string') {
          safePatch.estado = body.estado.trim().toUpperCase();
        }
        await putDoc('clientes', found.docId, safePatch);
      }
    }
    return { ok: true } as T;
  }

  const cliBlockMatch = pathname.match(/^\/api\/clientes\/(\d+)\/bloquear$/);
  if (cliBlockMatch && method === 'PATCH') {
    await requireAdmCaller('Apenas administradores podem bloquear ou desbloquear clientes.');
    const id = Number(cliBlockMatch[1]);
    const found = await findDocById<Cliente>('clientes', id);
    if (!found) throw new Error('Cliente não encontrado.');
    await putDoc('clientes', found.docId, { bloqueado: Boolean(body.bloqueado) });
    return { ok: true } as T;
  }

  const cliFixRoadMatch = pathname.match(
    /^\/api\/clientes\/(\d+)\/corrigir-estrada-chao$/
  );
  if (cliFixRoadMatch && method === 'POST') {
    const id = Number(cliFixRoadMatch[1]);
    const caller = await resolveCallerAuthContext();
    if (!caller.authenticated || (!caller.isAdm && !caller.ownedClienteIds.has(id))) {
      throw new Error('Acesso negado.');
    }
    const found = await findDocById<Cliente>('clientes', id);
    if (found) {
      await putDoc('clientes', found.docId, {
        estradaDeChao: Boolean(body.estradaDeChao),
        estradaDeChaoTravada: false,
        estradaDeChaoTravadaEm: null,
        estradaDeChaoTravadaMotivo: '',
      });
    }
    return { ok: true } as T;
  }

  const cliSaldoMatch = pathname.match(/^\/api\/clientes\/([^/]+)\/saldo$/);
  if (cliSaldoMatch && method === 'GET') {
    const rawKey = decodeURIComponent(cliSaldoMatch[1]);
    const caller = await resolveCallerAuthContext();
    const numericKey = Number(rawKey);
    const ownsNumeric = Number.isInteger(numericKey) && caller.ownedClienteIds.has(numericKey);
    const ownsUid = Boolean(caller.uid && rawKey === caller.uid);
    const ownsEmail = Boolean(caller.email && normAuthEmail(rawKey) === caller.email);
    if (!caller.authenticated || (!caller.isAdm && !ownsNumeric && !ownsUid && !ownsEmail)) {
      throw new Error('Acesso negado: você só pode consultar seu próprio saldo.');
    }
    const fresh = await fetchFreshClienteSaldoFromFirestore(rawKey);
    return fresh as T;
  }

  const cliCreditsMatch = pathname.match(/^\/api\/clientes\/([^/]+)\/creditos$/);
  if (cliCreditsMatch && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem ajustar créditos de cliente.');
    const rawId = decodeURIComponent(cliCreditsMatch[1]);
    const found = await resolveClienteDocForSaldo(rawId);
    if (!found) throw new Error('Cliente não encontrado.');
    const deltaCents = toCents(Number(body.valor ?? 0));
    if (!Number.isFinite(deltaCents) || deltaCents === 0) {
      throw new Error('Informe um valor válido diferente de zero.');
    }

    const clienteRef = doc(db, 'clientes', found.docId);
    const resolvedUserUid = String(
      found.data.uid || found.data.authUid || ''
    ).trim();
    const userRef = resolvedUserUid ? doc(db, 'users', resolvedUserUid) : null;
    const adjKey = `ajuste_credito_${found.data.id ?? found.docId}_${Date.now()}`;
    const ledgerRef = doc(db, 'transacoesSaldo', adjKey);
    const quemMexeu = String(
      body.admNome || auth.currentUser?.displayName || auth.currentUser?.email || 'ADM'
    ).trim();
    const motivoCli = String(body.motivo ?? '').trim().slice(0, 220);

    const txOut = await runTransaction(db, async (tx) => {
      const snap = await tx.get(clienteRef);
      if (!snap.exists()) throw new Error('Cliente não encontrado.');
      const curCents = readSaldoCentsFromClienteDoc(
        snap.data() as Partial<Cliente & { saldoBTM?: number | string }>
      );
      const nextCents = Math.max(0, curCents + deltaCents);
      const actualDeltaCents = nextCents - curCents;
      const nextNum = fromCents(nextCents);
      const nextStr = nextNum.toFixed(2);
      const ts = nowIso();

      tx.set(
        clienteRef,
        {
          saldoCreditos: nextStr,
          saldoBTM: nextNum,
          updatedAt: ts,
        },
        { merge: true }
      );
      if (userRef) {
        tx.set(
          userRef,
          {
            saldoCreditos: nextStr,
            saldoBTM: nextNum,
            updatedAt: ts,
          },
          { merge: true }
        );
      }
      const deltaNum = fromCents(actualDeltaCents);
      const ledgerPayload = {
        id: adjKey,
        tipo: actualDeltaCents > 0 ? 'credito_manual' : 'debito_manual',
        clienteId: found.data.id ?? null,
        clienteDocId: found.docId,
        userId: resolvedUserUid || null,
        valorDelta: deltaNum,
        saldoAntes: fromCents(curCents),
        saldoDepois: nextNum,
        quemMexeu,
        motivo: motivoCli || (actualDeltaCents > 0 ? 'Crédito manual pelo ADM' : 'Ajuste manual pelo ADM'),
        descricao: `Ajuste de saldo (${actualDeltaCents > 0 ? '+' : '-'}R$ ${Math.abs(deltaNum)
          .toFixed(2)
          .replace('.', ',')}) - Saldo atual R$ ${nextStr.replace('.', ',')}`,
        data: ts,
        createdAt: ts,
      };
      tx.set(ledgerRef, ledgerPayload);
      if (resolvedUserUid) {
        tx.set(
          doc(db, 'users', resolvedUserUid, 'extratoSaldo', adjKey),
          ledgerPayload
        );
      }
      return {
        saldoCreditos: nextStr,
        saldoBTM: nextNum,
        curCents,
        nextCents,
        actualDeltaCents,
        ts,
      };
    });

    if (txOut.actualDeltaCents !== 0) {
      try {
        const cfgsCli = await getConfiguracoesFirestore();
        const existingCaixa = parseCaixaMovimentacoes(cfgsCli);
        const existingAtd = parseAtendimentoSaldoMovs(cfgsCli);
        const isIncrease = txOut.actualDeltaCents > 0;
        const absStr = fromCents(Math.abs(txOut.actualDeltaCents)).toFixed(2);
        const antesStr = fromCents(txOut.curCents).toFixed(2);
        const clienteNome = found.data.nome || `Cliente #${found.data.id ?? rawId}`;
        const caixaMov: CaixaMovimentacao = {
          id: `cx-${adjKey}`,
          tipo: isIncrease ? 'BONUS_SALDO_CLIENTE' : 'AJUSTE_SALDO_CLIENTE',
          direcao: isIncrease ? 'SAIDA' : 'ENTRADA',
          valor: absStr,
          dataHora: txOut.ts,
          quemFez: quemMexeu,
          paraQuem: isIncrease ? `${clienteNome} (Cliente)` : `Caixa BTMFood (${clienteNome})`,
          motivo: `${
            isIncrease ? 'Saída - Saldo dado ao Cliente' : 'Estorno - Redução de saldo do Cliente'
          } ${clienteNome} · Antes: R$ ${antesStr.replace('.', ',')} → Agora: R$ ${txOut.saldoCreditos.replace('.', ',')}${
            motivoCli ? ` · Motivo: ${motivoCli}` : ''
          }`,
          formaPagamento: 'Crédito no App',
          status: isIncrease ? 'PAGO' : 'RECEBIDO',
          alvoTipo: 'CLIENTE',
          alvoId: found.data.id ?? null,
          clienteNome,
        };
        const atdMov: AtendimentoSaldoMov = {
          id: adjKey,
          alvoTipo: 'CLIENTE',
          alvoId: Number(found.data.id ?? 0),
          alvoNome: clienteNome,
          operacao: isIncrease ? 'DAR' : 'EDITAR',
          valorDelta: fromCents(txOut.actualDeltaCents).toFixed(2),
          saldoAntes: antesStr,
          saldoDepois: txOut.saldoCreditos,
          motivo: motivoCli || (isIncrease ? 'Crédito manual pelo ADM' : 'Ajuste manual pelo ADM'),
          quemMexeu,
          dataHora: txOut.ts,
        };
        await upsertConfiguracoesFirestore([
          {
            chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
            valor: JSON.stringify([caixaMov, ...existingCaixa].slice(0, 1500)),
          },
          {
            chave: ATENDIMENTO_SALDO_MOVS_CONFIG_KEY,
            valor: JSON.stringify([atdMov, ...existingAtd].slice(0, 600)),
          },
        ]);
      } catch {
        // Não bloqueia resposta já confirmada
      }
    }

    return { ok: true, saldoCreditos: txOut.saldoCreditos, saldoBTM: txOut.saldoBTM } as T;
  }

  // Auditoria e correção retroativa de pedidos que usaram Saldo BTM sem baixar no banco
  if (pathname === '/api/adm/clientes/auditar-saldo-retroativo' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem auditar saldos retroativos.');
    const dryRun = body.dryRun !== false;
    const zerarAbusadores = Boolean(body.zerarAbusadores);
    const [allPedidos, allClientes, allTransacoesSnap] = await Promise.all([
      listCollection<Pedido>('pedidos', DEFAULT_READ_LIMIT),
      listCollection<Cliente>('clientes', DEFAULT_READ_LIMIT),
      getDocs(query(collection(db, 'transacoesSaldo'), limit(DEFAULT_READ_LIMIT))).catch(
        () => null
      ),
    ]);

    const recordedPedidoIds = new Set<number>();
    if (allTransacoesSnap) {
      for (const d of allTransacoesSnap.docs) {
        const raw = d.data();
        if (isSentinelData(d.id, raw)) continue;
        const tipo = String(raw.tipo ?? '');
        const pid = Number(raw.pedidoId ?? 0);
        if (
          pid > 0 &&
          (tipo === 'uso_saldo' || tipo === 'ajuste_retroativo_saldo')
        ) {
          recordedPedidoIds.add(pid);
        }
      }
    }

    const missingByCliente = new Map<
      string,
      {
        clienteId: number | string;
        pedidos: Array<{ pedidoId: number; valorCents: number; createdAt: string }>;
        totalMissingCents: number;
      }
    >();

    for (const p of allPedidos) {
      if (p.status === 'CANCELADO' || p.status === 'DEVOLVIDO') continue;
      const credCents = Math.max(0, toCents(p.creditoUsado));
      if (credCents <= 0) continue;
      if (recordedPedidoIds.has(Number(p.id))) continue;
      if (!p.clienteId) continue;

      const key = String(p.clienteId);
      const cur = missingByCliente.get(key) ?? {
        clienteId: p.clienteId,
        pedidos: [],
        totalMissingCents: 0,
      };
      cur.pedidos.push({
        pedidoId: Number(p.id),
        valorCents: credCents,
        createdAt: p.createdAt || '',
      });
      cur.totalMissingCents += credCents;
      missingByCliente.set(key, cur);
    }

    const clientesById = new Map<string, Cliente>();
    for (const c of allClientes) {
      clientesById.set(String(c.id), c);
    }

    const detalhes: Array<{
      clienteId: number | string;
      clienteNome: string;
      saldoAntes: number;
      totalNaoDescontado: number;
      saldoDepois: number;
      valorDescontadoAgora: number;
      pedidosAfetados: number[];
    }> = [];

    let totalValorCorrigidoCents = 0;
    let totalPedidosSemBaixa = 0;

    for (const [key, group] of missingByCliente.entries()) {
      const cliSummary = clientesById.get(key);
      const foundCli = await resolveClienteDocForSaldo(group.clienteId);
      if (!foundCli) continue;

      const saldoAtualCents = readSaldoCentsFromClienteDoc(foundCli.data);
      const targetDeductionCents = zerarAbusadores
        ? saldoAtualCents
        : Math.min(saldoAtualCents, group.totalMissingCents);
      const saldoDepoisCents = Math.max(0, saldoAtualCents - targetDeductionCents);
      totalPedidosSemBaixa += group.pedidos.length;

      if (!dryRun) {
        const cliRef = doc(db, 'clientes', foundCli.docId);
        const ts = nowIso();
        const txRes = await runTransaction(db, async (tx) => {
          const cliSnap = await tx.get(cliRef);
          if (!cliSnap.exists()) {
            return { appliedCents: 0, beforeCents: 0, afterCents: 0 };
          }
          const lockRefs = group.pedidos.map((item) => ({
            item,
            ref: doc(db, 'transacoesSaldo', `pedido_${item.pedidoId}`),
          }));
          const lockSnaps = await Promise.all(lockRefs.map((x) => tx.get(x.ref)));
          const pendingItems = lockRefs.filter((_, idx) => !lockSnaps[idx].exists());
          if (pendingItems.length === 0) {
            const curCents = readSaldoCentsFromClienteDoc(
              cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
            );
            return { appliedCents: 0, beforeCents: curCents, afterCents: curCents };
          }

          const freshSaldoCents = readSaldoCentsFromClienteDoc(
            cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
          );
          const pendingTotalCents = pendingItems.reduce(
            (sum, x) => sum + x.item.valorCents,
            0
          );
          const appliedCents = zerarAbusadores
            ? freshSaldoCents
            : Math.min(freshSaldoCents, pendingTotalCents);
          const afterCents = Math.max(0, freshSaldoCents - appliedCents);
          const afterStr = fromCents(afterCents).toFixed(2);

          tx.set(
            cliRef,
            {
              saldoCreditos: afterStr,
              saldoBTM: fromCents(afterCents),
              updatedAt: ts,
            },
            { merge: true }
          );

          let runningBeforeCents = freshSaldoCents;
          for (const { item, ref } of pendingItems) {
            const stepDeduct = zerarAbusadores
              ? Math.min(runningBeforeCents, item.valorCents)
              : Math.min(runningBeforeCents, item.valorCents);
            const runningAfterCents = Math.max(0, runningBeforeCents - stepDeduct);
            tx.set(ref, {
              id: `pedido_${item.pedidoId}`,
              tipo: 'ajuste_retroativo_saldo',
              clienteId: foundCli.data.id ?? group.clienteId,
              clienteDocId: foundCli.docId,
              pedidoId: item.pedidoId,
              valorUsado: fromCents(stepDeduct),
              saldoAntes: fromCents(runningBeforeCents),
              saldoDepois: fromCents(runningAfterCents),
              motivo: zerarAbusadores
                ? 'Ajuste retroativo com zeragem de saldo por pedidos sem baixa'
                : 'Desconto retroativo automático de pedido pago com saldo sem baixa',
              data: ts,
              createdAt: ts,
            });
            runningBeforeCents = runningAfterCents;
          }

          return {
            appliedCents,
            beforeCents: freshSaldoCents,
            afterCents,
          };
        });

        totalValorCorrigidoCents += txRes.appliedCents;
        detalhes.push({
          clienteId: foundCli.data.id ?? group.clienteId,
          clienteNome: foundCli.data.nome || cliSummary?.nome || `Cliente #${key}`,
          saldoAntes: fromCents(txRes.beforeCents),
          totalNaoDescontado: fromCents(group.totalMissingCents),
          saldoDepois: fromCents(txRes.afterCents),
          valorDescontadoAgora: fromCents(txRes.appliedCents),
          pedidosAfetados: group.pedidos.map((x) => x.pedidoId),
        });
      } else {
        totalValorCorrigidoCents += targetDeductionCents;
        detalhes.push({
          clienteId: foundCli.data.id ?? group.clienteId,
          clienteNome: foundCli.data.nome || cliSummary?.nome || `Cliente #${key}`,
          saldoAntes: fromCents(saldoAtualCents),
          totalNaoDescontado: fromCents(group.totalMissingCents),
          saldoDepois: fromCents(saldoDepoisCents),
          valorDescontadoAgora: fromCents(targetDeductionCents),
          pedidosAfetados: group.pedidos.map((x) => x.pedidoId),
        });
      }
    }

    if (!dryRun && detalhes.length > 0) {
      await appendRegistro(
        'AUDITORIA_SALDO_BTM',
        `Auditoria retroativa de Saldo BTM aplicada: ${detalhes.length} cliente(s), ${totalPedidosSemBaixa} pedido(s), total descontado R$ ${fromCents(totalValorCorrigidoCents).toFixed(2)}.`,
        fromCents(totalValorCorrigidoCents).toFixed(2)
      );
    }

    return {
      ok: true,
      dryRun,
      totalClientesAfetados: detalhes.length,
      totalPedidosSemBaixa,
      totalValorCorrigido: fromCents(totalValorCorrigidoCents),
      detalhes,
    } as T;
  }

  // ------------------------------------------
  // 11. CUPONS, NOTIFICAÇÕES, SUPORTE, FEEDBACKS
  // ------------------------------------------
  if (pathname === '/api/cupons' && method === 'POST') {
    await requireAdmCaller('Apenas administradores podem criar cupons.');
    const cleanCode = String(body.codigo ?? '')
      .trim()
      .toUpperCase()
      .replace(/\s+/g, '');
    if (!cleanCode || cleanCode.length < 3) {
      throw new Error('Informe um código de cupom com pelo menos 3 caracteres.');
    }

    const existingList = await listCollection<Cupom>('cupons', 300);
    if (existingList.some((c) => c.codigo.trim().toUpperCase() === cleanCode)) {
      throw new Error(`O cupom ${cleanCode} já existe. Escolha outro código.`);
    }

    const isEspecial = Boolean(body.especial);
    const id = generateNumericId();
    const cupom: Cupom = {
      id,
      codigo: cleanCode,
      tipo: (body.tipo as Cupom['tipo']) || 'FIXO',
      valor:
        (body.tipo as Cupom['tipo']) === 'FRETE_GRATIS'
          ? '0.00'
          : toFixedMoney(Math.max(0, Number(body.valor ?? 0))),
      minSubtotal: toFixedMoney(Math.max(0, Number(body.minSubtotal ?? 0))),
      lojaId: body.lojaId ? Number(body.lojaId) : null,
      lojasIds: Array.isArray(body.lojasIds) ? body.lojasIds.map(Number) : [],
      cidade: String(body.cidade ?? '').trim(),
      clienteId: body.clienteId ? Number(body.clienteId) : null,
      maxUsos: isEspecial ? 1 : body.maxUsos ? Number(body.maxUsos) : null,
      validadeAte: body.validadeAte ? String(body.validadeAte) : null,
      ativo: body.ativo !== false,
      usos: 0,
      especial: isEspecial,
      descricao: String(body.descricao ?? '').trim().slice(0, 140),
      usadoPorClienteId: null,
      usadoPorNome: null,
      usadoPorEmail: null,
      usadoEm: null,
      usadoPedidoId: null,
      createdAt: nowIso(),
    };
    await putDoc('cupons', String(id), cupom as unknown as Record<string, unknown>);
    return cupom as T;
  }

  const cupomMatch = pathname.match(/^\/api\/cupons\/(\d+)$/);
  if (cupomMatch && method === 'PATCH') {
    await requireAdmCaller('Apenas administradores podem editar cupons.');
    const id = Number(cupomMatch[1]);
    const found = await findDocById<Cupom>('cupons', id);
    if (!found) throw new Error('Cupom não encontrado.');
    if (
      found.data.especial &&
      body.ativo === true &&
      (found.data.usos >= 1 || Boolean(found.data.usadoPorNome))
    ) {
      throw new Error(
        'Este cupom especial de uso único já foi utilizado e não pode ser reativado.'
      );
    }
    await putDoc('cupons', found.docId, stripUndefined({ ...body }));
    return { ...found.data, ...body } as T;
  }

  if (cupomMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas administradores podem excluir cupons.');
    const id = Number(cupomMatch[1]);
    const found = await findDocById<Cupom>('cupons', id);
    if (found) await removeDoc('cupons', found.docId);
    return { ok: true } as T;
  }

  if (pathname === '/api/notificacoes' && method === 'POST') {
    const callerNotif = await resolveCallerAuthContext();
    if (!callerNotif.authenticated) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    const reqPortal = (body.portal as Notificacao['portal']) || 'ALL';
    const reqTargetId = body.targetId ? Number(body.targetId) : null;
    if (!callerNotif.isAdm) {
      const ownsTarget =
        reqTargetId !== null &&
        ((reqPortal === 'CLIENTE' && callerNotif.ownedClienteIds.has(reqTargetId)) ||
          (reqPortal === 'LOJA' &&
            (callerNotif.ownedLojaIds.has(reqTargetId) ||
              callerNotif.colaboradorLojaId === reqTargetId)) ||
          (reqPortal === 'ENTREGADOR' && callerNotif.ownedEntregadorIds.has(reqTargetId)));
      if (!ownsTarget) {
        throw new Error('Apenas administradores podem enviar avisos gerais.');
      }
      if (reqPortal === 'LOJA' && callerNotif.colaboradorLojaId === reqTargetId) {
        assertColabPerm(
          callerNotif,
          'verNotificacoes',
          'Você não tem permissão para acessar as notificações da loja.'
        );
      }
    }
    const id = generateNumericId();
    const notif: Notificacao = {
      id,
      portal: reqPortal,
      targetId: reqTargetId,
      cidade: String(body.cidade ?? '').trim(),
      expiresAt: body.expiresAt ? String(body.expiresAt) : null,
      titulo: String(body.titulo ?? 'Aviso BTMFood').trim(),
      mensagem: String(body.mensagem ?? '').trim(),
      lida: false,
      createdAt: nowIso(),
    };
    await putDoc('notificacoes', String(id), notif as unknown as Record<string, unknown>);
    return notif as T;
  }

  if (pathname === '/api/notificacoes/ler' && method === 'POST') {
    const callerRead = await resolveCallerAuthContext();
    if (!callerRead.authenticated) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    if (!callerRead.isAdm && callerRead.colaboradorLojaId) {
      assertColabPerm(
        callerRead,
        'verNotificacoes',
        'Você não tem permissão para acessar as notificações da loja.'
      );
    }
    const portalFilter = String(body.portal ?? '').toUpperCase();
    const targetFilter = body.targetId ? Number(body.targetId) : null;
    const targetDocs: Notificacao[] = [];
    if (callerRead.isAdm) {
      targetDocs.push(...(await listCollection<Notificacao>('notificacoes', 200)));
    } else {
      const ownedIds = new Set<number>([
        ...Array.from(callerRead.ownedClienteIds),
        ...Array.from(callerRead.ownedLojaIds),
        ...Array.from(callerRead.ownedEntregadorIds),
        ...(callerRead.colaboradorLojaId ? [callerRead.colaboradorLojaId] : []),
      ]);
      const snaps = await Promise.allSettled([
        getDocs(query(collection(db, 'notificacoes'), where('portal', '==', 'ALL'), limit(100))),
        ...Array.from(ownedIds).map((oid) =>
          getDocs(query(collection(db, 'notificacoes'), where('targetId', '==', oid), limit(100)))
        ),
      ]);
      const seenIds = new Set<number>();
      for (const s of snaps) {
        if (s.status !== 'fulfilled') continue;
        for (const d of s.value.docs) {
          if (d.id === '_init') continue;
          const n = { ...(d.data() as Notificacao), id: Number((d.data() as Notificacao).id ?? d.id) };
          if (!seenIds.has(n.id)) {
            seenIds.add(n.id);
            targetDocs.push(n);
          }
        }
      }
    }
    const batch = writeBatch(db);
    let count = 0;
    for (const n of targetDocs) {
      if (n.lida) continue;
      if (portalFilter && n.portal !== 'ALL' && n.portal !== portalFilter) continue;
      if (targetFilter && n.targetId && n.targetId !== targetFilter) continue;
      batch.set(doc(db, 'notificacoes', String(n.id)), { lida: true }, { merge: true });
      count += 1;
    }
    if (count > 0) await batch.commit();
    return { ok: true } as T;
  }

  const notifIdMatch = pathname.match(/^\/api\/notificacoes\/(\d+)$/);
  if (notifIdMatch && method === 'DELETE') {
    const callerDelNotif = await resolveCallerAuthContext();
    if (!callerDelNotif.authenticated) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    const id = Number(notifIdMatch[1]);
    const found = await findDocById<Notificacao>('notificacoes', id);
    if (found) {
      const n = found.data;
      const ownsTarget =
        n.targetId !== null &&
        n.targetId !== undefined &&
        ((n.portal === 'CLIENTE' && callerDelNotif.ownedClienteIds.has(Number(n.targetId))) ||
          (n.portal === 'LOJA' &&
            (callerDelNotif.ownedLojaIds.has(Number(n.targetId)) ||
              callerDelNotif.colaboradorLojaId === Number(n.targetId))) ||
          (n.portal === 'ENTREGADOR' && callerDelNotif.ownedEntregadorIds.has(Number(n.targetId))));
      if (callerDelNotif.isAdm || ownsTarget) {
        if (
          !callerDelNotif.isAdm &&
          n.portal === 'LOJA' &&
          callerDelNotif.colaboradorLojaId === Number(n.targetId)
        ) {
          assertColabPerm(
            callerDelNotif,
            'verNotificacoes',
            'Você não tem permissão para acessar as notificações da loja.'
          );
        }
        await removeDoc('notificacoes', found.docId);
      } else if (n.portal === 'ALL') {
        await putDoc('notificacoes', found.docId, { lida: true });
      }
    }
    return { ok: true } as T;
  }

  if (pathname === '/api/notificacoes' && method === 'DELETE') {
    const callerDelAll = await resolveCallerAuthContext();
    if (!callerDelAll.authenticated) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    if (!callerDelAll.isAdm && callerDelAll.colaboradorLojaId) {
      assertColabPerm(
        callerDelAll,
        'verNotificacoes',
        'Você não tem permissão para acessar as notificações da loja.'
      );
    }
    const portalFilter = (parsedUrl.searchParams.get('portal') || '').toUpperCase();
    const targetDocs: Notificacao[] = [];
    if (callerDelAll.isAdm) {
      targetDocs.push(...(await listCollection<Notificacao>('notificacoes', 200)));
    } else {
      const ownedIds = new Set<number>([
        ...Array.from(callerDelAll.ownedClienteIds),
        ...Array.from(callerDelAll.ownedLojaIds),
        ...Array.from(callerDelAll.ownedEntregadorIds),
        ...(callerDelAll.colaboradorLojaId ? [callerDelAll.colaboradorLojaId] : []),
      ]);
      const snaps = await Promise.allSettled(
        Array.from(ownedIds).map((oid) =>
          getDocs(query(collection(db, 'notificacoes'), where('targetId', '==', oid), limit(100)))
        )
      );
      const seenIds = new Set<number>();
      for (const s of snaps) {
        if (s.status !== 'fulfilled') continue;
        for (const d of s.value.docs) {
          if (d.id === '_init') continue;
          const n = { ...(d.data() as Notificacao), id: Number((d.data() as Notificacao).id ?? d.id) };
          if (!seenIds.has(n.id)) {
            seenIds.add(n.id);
            targetDocs.push(n);
          }
        }
      }
    }
    const batch = writeBatch(db);
    let count = 0;
    for (const n of targetDocs) {
      if (portalFilter && n.portal !== 'ALL' && n.portal !== portalFilter) continue;
      if (callerDelAll.isAdm) {
        batch.delete(doc(db, 'notificacoes', String(n.id)));
        count += 1;
      } else {
        const ownsTarget =
          n.targetId !== null &&
          n.targetId !== undefined &&
          ((n.portal === 'CLIENTE' && callerDelAll.ownedClienteIds.has(Number(n.targetId))) ||
            (n.portal === 'LOJA' &&
              (callerDelAll.ownedLojaIds.has(Number(n.targetId)) ||
                callerDelAll.colaboradorLojaId === Number(n.targetId))) ||
            (n.portal === 'ENTREGADOR' && callerDelAll.ownedEntregadorIds.has(Number(n.targetId))));
        if (ownsTarget) {
          batch.delete(doc(db, 'notificacoes', String(n.id)));
          count += 1;
        }
      }
    }
    if (count > 0) await batch.commit();
    return { ok: true } as T;
  }

  if (pathname === '/api/suporte' && method === 'POST') {
    const callerSupUid = auth.currentUser?.uid?.trim() || '';
    if (!callerSupUid) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    const id = generateNumericId();
    const assuntoClean = String(body.assunto ?? 'Suporte BTMFood').trim().slice(0, 160);
    const isRobotResolved =
      body.status === 'RESOLVIDO' && assuntoClean.startsWith('[RESOLVIDO ROBÔ');
    const chamado: ChamadoSuporte = {
      id,
      origem: (body.origem as ChamadoSuporte['origem']) || 'CLIENTE',
      uid: callerSupUid,
      remetenteNome: String(
        body.remetenteNome || auth.currentUser?.displayName || 'Usuário'
      ).trim(),
      assunto: assuntoClean,
      mensagem: String(body.mensagem ?? '').trim().slice(0, 2000),
      status: isRobotResolved ? 'RESOLVIDO' : 'ABERTO',
      respostaAdm: isRobotResolved
        ? String(
            body.respostaAdm ??
              'Atendimento concluído automaticamente pelo Robô BTMFood.'
          )
            .trim()
            .slice(0, 500)
        : '',
      createdAt: nowIso(),
    };
    await putDoc(
      'chamadosSuporte',
      String(id),
      chamado as unknown as Record<string, unknown>
    );
    return chamado as T;
  }

  const supMatch = pathname.match(/^\/api\/suporte\/(\d+)$/);
  if (supMatch && method === 'PATCH') {
    const callerSup = await requireAdmCaller(
      'Apenas administradores podem atualizar chamados de suporte.'
    );
    const id = Number(supMatch[1]);
    const found = await findDocById<ChamadoSuporte>('chamadosSuporte', id);
    if (!found) throw new Error('Chamado não encontrado.');
    const allowedPatch = stripUndefined({
      status:
        body.status === 'ABERTO' ||
        body.status === 'EM_ATENDIMENTO' ||
        body.status === 'RESOLVIDO'
          ? body.status
          : undefined,
      respostaAdm:
        typeof body.respostaAdm === 'string'
          ? body.respostaAdm.trim().slice(0, 2000)
          : undefined,
      respondidoPor:
        typeof body.respondidoPor === 'string'
          ? body.respondidoPor.trim().slice(0, 80)
          : callerSup.email || undefined,
      updatedAt: nowIso(),
    });
    await putDoc('chamadosSuporte', found.docId, allowedPatch);
    return { ...found.data, ...allowedPatch } as T;
  }

  if (pathname === '/api/feedbacks' && method === 'GET') {
    await requireAdmCaller('Apenas o administrador principal pode ver os feedbacks.');
    const callerFb = await resolveCallerAuthContext();
    if (!callerFb.isMainAdmin) {
      throw new Error('Apenas o administrador principal pode ver os feedbacks.');
    }
    const items = await listCollection<FeedbackItem>('feedbacks', 500);
    items.sort((a, b) => {
      const ta = new Date(a.createdAt || 0).getTime() || 0;
      const tb = new Date(b.createdAt || 0).getTime() || 0;
      if (tb !== ta) return tb - ta;
      return Number(b.id || 0) - Number(a.id || 0);
    });
    return items as T;
  }

  if (pathname === '/api/feedbacks' && method === 'POST') {
    const uid = auth.currentUser?.uid?.trim() || '';
    if (!uid) {
      throw new Error('Faça login para enviar feedback.');
    }
    const comentario = String(body.comentario ?? '').trim().slice(0, 1500);
    if (!comentario) {
      throw new Error('Escreva seu comentário de feedback.');
    }
    const rawPortal = String(body.portal ?? 'CLIENTE').trim().toUpperCase();
    const portal: FeedbackItem['portal'] =
      rawPortal === 'LOJA' || rawPortal === 'ENTREGADOR' ? rawPortal : 'CLIENTE';
    const rawNota = Number(body.nota ?? 5);
    const nota = Math.min(5, Math.max(1, Number.isFinite(rawNota) ? Math.round(rawNota) : 5));
    const autorNome = (
      String(body.autorNome ?? '').trim() ||
      auth.currentUser?.displayName?.trim() ||
      'Usuário BTMFood'
    ).slice(0, 140);

    let lojaId: number | undefined;
    let lojaNome: string | undefined;
    if (portal === 'LOJA') {
      const candidateLojaId = Number(body.lojaId);
      if (Number.isFinite(candidateLojaId) && candidateLojaId > 0) {
        lojaId = Math.round(candidateLojaId);
      }
      const rawLojaNome = String(body.lojaNome ?? '').trim().slice(0, 140);
      if (rawLojaNome) {
        lojaNome = rawLojaNome;
      } else if (lojaId) {
        const lojaFound = await findDocById<Loja>('lojas', lojaId).catch(() => null);
        if (lojaFound?.data?.nome) {
          lojaNome = String(lojaFound.data.nome).trim().slice(0, 140);
        }
      }
    }

    const id = generateNumericId();
    const fb: FeedbackItem = {
      id,
      portal,
      autorNome,
      nota,
      comentario,
      createdAt: nowIso(),
      uid,
      lido: false,
      ...(lojaId !== undefined ? { lojaId } : {}),
      ...(lojaNome !== undefined ? { lojaNome } : {}),
    };
    await putDoc('feedbacks', String(id), stripUndefined(fb as unknown as Record<string, unknown>));
    return fb as T;
  }

  const feedbackIdMatch = pathname.match(/^\/api\/feedbacks\/(\d+)$/);
  if (feedbackIdMatch && method === 'PATCH') {
    await requireAdmCaller('Apenas o administrador principal pode atualizar feedbacks.');
    const callerFb = await resolveCallerAuthContext();
    if (!callerFb.isMainAdmin) {
      throw new Error('Apenas o administrador principal pode atualizar feedbacks.');
    }
    const id = Number(feedbackIdMatch[1]);
    const found = await findDocById<FeedbackItem>('feedbacks', id);
    if (!found) throw new Error('Feedback não encontrado.');
    const patch = stripUndefined({
      lido: typeof body.lido === 'boolean' ? body.lido : true,
      updatedAt: nowIso(),
    });
    await putDoc('feedbacks', found.docId, patch);
    return { ...found.data, ...patch } as T;
  }

  if (feedbackIdMatch && method === 'DELETE') {
    await requireAdmCaller('Apenas o administrador principal pode apagar feedbacks.');
    const callerFb = await resolveCallerAuthContext();
    if (!callerFb.isMainAdmin) {
      throw new Error('Apenas o administrador principal pode apagar feedbacks.');
    }
    const id = Number(feedbackIdMatch[1]);
    const found = await findDocById<FeedbackItem>('feedbacks', id);
    if (!found) throw new Error('Feedback não encontrado.');
    await removeDoc('feedbacks', found.docId);
    return { ok: true, id } as T;
  }

  // ------------------------------------------
  // 12. PEDIDOS (Cálculo, Criação, Pagamento, Status, Chat)
  // ------------------------------------------
  if (pathname === '/api/pedidos/calcular' && method === 'POST') {
    const lojaId = Number(body.lojaId);
    const rawClienteId = body.clienteId ?? null;
    const itens = Array.isArray(body.itens) ? (body.itens as OrderItem[]) : [];
    const tipoEntrega = body.tipoEntrega === 'RETIRADA' ? 'RETIRADA' : 'ENTREGA';
    const cupomCodigo = String(body.cupomCodigo ?? '').trim().toUpperCase();
    const usarCredito = Boolean(body.usarCreditos ?? body.usarCredito);

    const [lojaFound, cfgs, cupons, entregadores, clienteFound] = await Promise.all([
      findDocById<Loja>('lojas', lojaId),
      getConfiguracoesFirestore(),
      listCollection<Cupom>('cupons', 200),
      listCollection<Entregador>('entregadores', 200),
      resolveClienteDocForSaldo(rawClienteId),
    ]);
    const clienteId = clienteFound?.data.id ?? (rawClienteId ? Number(rawClienteId) || null : null);

    const loja = lojaFound?.data;
    const verifiedItens = reconcileOrderItemsWithStoreMenu(itens, loja);
    const subtotalCents = verifiedItens.reduce(
      (sum, it) => sum + toCents(it.preco) * Math.max(0, Number(it.qtd) || 0),
      0
    );
    const destLat = Number(body.destinoLat ?? clienteFound?.data.lat ?? loja?.lat ?? ALEGRE_ES_CENTER.lat);
    const destLng = Number(body.destinoLng ?? clienteFound?.data.lng ?? loja?.lng ?? ALEGRE_ES_CENTER.lng);

    let distanciaKm = 0;
    let rotaFretePolyline = '';
    let rotaFreteDuracaoMin: number | null = null;
    let rotaFreteOrigem = '';
    if (tipoEntrega === 'ENTREGA' && loja) {
      if (!isValidRouteCoord(loja.lat, loja.lng)) {
        throw new Error('Esta loja ainda não possui localização válida cadastrada no mapa.');
      }
      if (!isValidRouteCoord(destLat, destLng)) {
        throw new Error('Endereço de entrega sem coordenadas válidas para calcular a rota.');
      }
      // Calcula a rota EXATA no sentido Loja -> Cliente (mesmo sentido percorrido na entrega)
      const exactRoute = await fetchExactDeliveryRoute(
        { lat: Number(loja.lat), lng: Number(loja.lng) },
        { lat: destLat, lng: destLng }
      );
      if (exactRoute) {
        distanciaKm = exactRoute.distanceKm;
        rotaFretePolyline = exactRoute.polyline6;
        rotaFreteDuracaoMin = exactRoute.durationMin;
        rotaFreteOrigem = exactRoute.source;
      } else {
        const routeInfo = await fetchSingleRouteDistanceKm(
          { lat: Number(loja.lat), lng: Number(loja.lng) },
          { lat: destLat, lng: destLng }
        );
        if (!routeInfo) {
          throw new Error(
            'Não foi possível calcular a rota rodoviária até esta loja no momento. Tente novamente.'
          );
        }
        distanciaKm = routeInfo.distanceKm;
        rotaFreteDuracaoMin = routeInfo.durationMin;
        rotaFreteOrigem = routeInfo.source;
      }
    }

    const rules = parseDeliveryPricingRules(cfgs);
    const platformRules = parseGfoodPlatformRules(cfgs);
    const weightEval = evaluateOrderWeightRules({
      loja,
      itens: verifiedItens,
      tipoEntrega,
    });

    const isOwnDriver = false;
    const basePricing = calculateOrderPricing({
      subtotal: fromCents(subtotalCents),
      distanciaKm,
      rules,
      platformRules,
      maxAllowedKm: getEffectiveLojaCoverageKm(loja, platformRules),
      tipoEntrega,
      entregadorOrigem: 'APP',
      mensalista: Boolean(loja?.planoMensalista),
      freteGratisAcima: loja?.freteGratisAcima ?? null,
    });

    let descontoCupom = 0;
    let cupomValido = false;
    let cupomMensagem = '';
    if (cupomCodigo) {
      const matched = cupons.find(
        (c) => c.codigo.trim().toUpperCase() === cupomCodigo
      );
      const isSpecialAlreadyUsed = Boolean(
        matched?.especial && ((matched.usos || 0) >= 1 || matched.usadoPorNome)
      );
      const isExpired = Boolean(
        matched?.validadeAte &&
          (() => {
            const raw = String(matched.validadeAte).trim();
            const exp = /^\d{4}-\d{2}-\d{2}$/.test(raw)
              ? new Date(`${raw}T23:59:59.999`)
              : new Date(raw);
            return !Number.isNaN(exp.getTime()) && Date.now() > exp.getTime();
          })()
      );
      const multiIds = Array.isArray(matched?.lojasIds) ? matched.lojasIds : [];
      const storeMismatch = Boolean(
        matched &&
          ((multiIds.length > 0 && !multiIds.includes(lojaId)) ||
            (multiIds.length === 0 &&
              matched.lojaId != null &&
              matched.lojaId !== lojaId))
      );
      const cityMismatch = Boolean(
        matched?.cidade &&
          matched.cidade.trim() &&
          !String(loja?.cidade ?? '')
            .trim()
            .toLowerCase()
            .includes(matched.cidade.trim().toLowerCase())
      );

      if (!matched) {
        cupomMensagem = 'Cupom inválido ou não encontrado.';
      } else if (isSpecialAlreadyUsed) {
        cupomMensagem = 'Este cupom especial de uso único já foi utilizado.';
      } else if (!matched.ativo) {
        cupomMensagem = 'Este cupom está pausado ou indisponível.';
      } else if (
        matched.clienteId != null &&
        matched.clienteId !== (clienteId ?? null)
      ) {
        cupomMensagem = `Cupom ${matched.codigo} é exclusivo para outro cliente.`;
      } else if (storeMismatch) {
        cupomMensagem = `Cupom ${matched.codigo} não é válido para esta loja.`;
      } else if (cityMismatch) {
        cupomMensagem = `Cupom ${matched.codigo} válido apenas para ${matched.cidade}.`;
      } else if (isExpired) {
        cupomMensagem = `Cupom ${matched.codigo} expirou.`;
      } else if (matched.maxUsos && (matched.usos || 0) >= matched.maxUsos) {
        cupomMensagem = 'Este cupom atingiu o limite de usos.';
      } else if (toCents(matched.minSubtotal) > subtotalCents) {
        cupomMensagem = `Pedido mínimo para este cupom: R$ ${matched.minSubtotal}.`;
      } else {
        cupomValido = true;
        if (matched.tipo === 'FRETE_GRATIS') {
          descontoCupom = basePricing.taxaEntregaCliente;
        } else if (matched.tipo === 'PERCENTUAL') {
          const pct = Number(String(matched.valor ?? '0').replace(',', '.'));
          const safePct = Number.isFinite(pct) ? Math.min(100, Math.max(0, pct)) : 0;
          descontoCupom = fromCents(Math.round((subtotalCents * safePct) / 100));
        } else {
          descontoCupom = fromCents(Math.max(0, toCents(matched.valor)));
        }
        cupomMensagem = matched.especial
          ? `Cupom Especial ${matched.codigo} aplicado (uso único)!`
          : `Cupom ${matched.codigo} aplicado!`;
      }
    }

    const finalPricing = calculateOrderPricing({
      subtotal: fromCents(subtotalCents),
      distanciaKm,
      rules,
      platformRules,
      maxAllowedKm: getEffectiveLojaCoverageKm(loja, platformRules),
      tipoEntrega,
      entregadorOrigem: 'APP',
      descontoCupom,
      mensalista: Boolean(loja?.planoMensalista),
      freteGratisAcima: loja?.freteGratisAcima ?? null,
    });

    const saldoDispCents = clienteFound
      ? readSaldoCentsFromClienteDoc(clienteFound.data)
      : 0;
    const creditoAplicadoCents = usarCredito
      ? Math.min(saldoDispCents, toCents(finalPricing.valorTotalCliente))
      : 0;
    const valorPagarFinal = fromCents(
      Math.max(0, toCents(finalPricing.valorTotalCliente) - creditoAplicadoCents)
    );

    const availableDrivers = getAvailableDriversForStore(
      loja,
      entregadores,
      [],
      platformRules,
      finalPricing.distanciaKm
    );

    const quote: ClientPricingQuote = {
      subtotal: finalPricing.subtotal,
      taxaEntrega: finalPricing.taxaEntregaCliente,
      descontoCupom: finalPricing.descontoCupom,
      cupomCodigo: cupomValido ? cupomCodigo : '',
      cupomValido,
      cupomMensagem,
      valorTotal: finalPricing.valorTotalCliente,
      creditoAplicado: fromCents(creditoAplicadoCents),
      valorPagarFinal,
      distanciaKm: finalPricing.distanciaKm,
      rotaFretePolyline: rotaFretePolyline || undefined,
      rotaFreteDuracaoMin,
      rotaFreteOrigem: rotaFreteOrigem || undefined,
      kmExtras: finalPricing.kmExtras,
      foraAreaEntrega: finalPricing.foraAreaEntrega,
      entregadoresDisponiveis: availableDrivers.length,
      tipoEntrega,
      pesoTotalKg: weightEval.pesoTotalKg,
      pesoLimiteKg: weightEval.limitePesoKg,
      pesoExcedido: weightEval.pesoExcedido,
      pesoModo: weightEval.modoPeso,
      pesoMensagem: weightEval.mensagem,
      usaEntregadorProprio: isOwnDriver,
    };
    return quote as T;
  }

  if (
    (pathname === '/api/adm/brindes/calcular' || pathname === '/api/adm/brindes') &&
    method === 'POST'
  ) {
    await requireAdmCaller('Apenas administradores podem enviar brindes.');
    const callerAdm = await resolveCallerAuthContext();
    if (!callerAdm.isMainAdmin) {
      throw new Error('Apenas o administrador principal pode enviar brindes.');
    }

    const clienteId = Number(body.clienteId);
    const lojaId = Number(body.lojaId);
    const produtoId = String(body.produtoId ?? '').trim();
    const produtoNome = String(body.produtoNome ?? '').trim();
    const quantidade = Math.min(20, Math.max(1, Math.floor(Number(body.quantidade ?? 1) || 1)));
    const observacao = String(body.observacao ?? '').trim().slice(0, 300);
    const clientRequestId = String(body.clientRequestId ?? '').trim().slice(0, 120);

    if (pathname === '/api/adm/brindes' && clientRequestId) {
      const existingAll = await listCollection<Pedido>('pedidos', 200);
      const dup = existingAll.find(
        (p) => p.isBrindeBtm && p.clientRequestId === clientRequestId
      );
      if (dup) {
        return dup as T;
      }
    }

    if (!Number.isFinite(clienteId) || clienteId <= 0) {
      throw new Error('Selecione um cliente válido.');
    }
    if (!Number.isFinite(lojaId) || lojaId <= 0) {
      throw new Error('Selecione uma loja aberta.');
    }

    const [cliFound, lojaFound, cfgs, allPedidosMonth] = await Promise.all([
      findDocById<Cliente>('clientes', clienteId),
      findDocById<Loja>('lojas', lojaId),
      getConfiguracoesFirestore(),
      listCollection<Pedido>('pedidos', 500),
    ]);

    if (!cliFound) throw new Error('Cliente não encontrado.');
    if (!lojaFound) throw new Error('Loja não encontrada.');

    const cliente = cliFound.data;
    const loja = lojaFound.data;
    const enderecoCliente = String(
      body.enderecoEntrega || cliente.enderecoPadrao || ''
    ).trim();
    if (!enderecoCliente) {
      throw new Error('Cliente sem endereço de entrega.');
    }

    const lojaAberta = isLojaOnlineAndOpen(loja);
    if (!lojaAberta) {
      throw new Error(
        loja.bloqueadaAdm || (loja as Loja & { bloqueado?: boolean }).bloqueado
          ? 'Esta loja está temporariamente indisponível para receber pedidos.'
          : 'Esta loja fechou ou está offline agora. Escolha uma loja aberta.'
      );
    }

    const storeCity = String(loja.cidade ?? '').trim();
    const customerCity = String(cliente.cidade ?? '').trim();
    if (storeCity && customerCity && !areSameCity(storeCity, customerCity)) {
      throw new Error(
        `Esta loja atende apenas a cidade de ${storeCity}. O endereço do cliente está em ${customerCity}.`
      );
    }

    const menu = Array.isArray(loja.cardapio) ? loja.cardapio : [];
    const matchedItem = menu.find((m) =>
      produtoId
        ? String(m.id) === produtoId
        : produtoNome &&
          String(m.nome || '').trim().toLowerCase() === produtoNome.toLowerCase()
    );
    if (!matchedItem || matchedItem.pausado) {
      throw new Error(
        'Este produto não está mais disponível no cardápio da loja.'
      );
    }

    const unitPrice = Math.max(0, Number(matchedItem.preco) || 0);
    if (unitPrice <= 0) {
      throw new Error('O produto selecionado está sem preço válido.');
    }

    const destLat = Number(
      body.destinoLat ?? cliente.lat ?? loja.lat ?? ALEGRE_ES_CENTER.lat
    );
    const destLng = Number(
      body.destinoLng ?? cliente.lng ?? loja.lng ?? ALEGRE_ES_CENTER.lng
    );
    const rawDistKm =
      isValidRouteCoord(loja.lat, loja.lng) && isValidRouteCoord(destLat, destLng)
        ? Math.max(0.2, haversineKm(loja.lat, loja.lng, destLat, destLng) * 1.25)
        : 1.5;

    const rules = parseDeliveryPricingRules(cfgs);
    const platformRules = parseGfoodPlatformRules(cfgs);
    const isOwnDriver = false;
    const maxAllowedKm = getEffectiveLojaCoverageKm(loja, platformRules);
    const subtotalNum = Number((unitPrice * quantidade).toFixed(2));

    const pricing = calculateOrderPricing({
      subtotal: subtotalNum,
      distanciaKm: Number(rawDistKm.toFixed(2)),
      rules,
      platformRules,
      maxAllowedKm,
      tipoEntrega: 'ENTREGA',
      entregadorOrigem: 'APP',
      descontoCupom: 0,
      mensalista: Boolean(loja.planoMensalista),
      freteGratisAcima: null,
    });

    const subtotalCents = Math.max(0, toCents(pricing.subtotal));
    const freteCents = Math.max(0, toCents(pricing.taxaEntregaCliente));
    const custoTotalCents = subtotalCents + freteCents;

    const nowDate = new Date();
    const curYear = nowDate.getFullYear();
    const curMonth = nowDate.getMonth();
    const mesAtualGastoCents = allPedidosMonth.reduce((sum, p) => {
      if (
        !p.isBrindeBtm ||
        p.status === 'CANCELADO' ||
        p.status === 'DEVOLVIDO' ||
        p.status === 'NAO_DEVOLVIDO'
      ) {
        return sum;
      }
      const d = new Date(p.createdAt || '');
      if (Number.isNaN(d.getTime())) return sum;
      if (d.getFullYear() !== curYear || d.getMonth() !== curMonth) return sum;
      const c =
        toCents(p.brindeCustoBtm) > 0
          ? toCents(p.brindeCustoBtm)
          : toCents(p.subtotal) + toCents(p.taxaEntrega);
      return sum + Math.max(0, c);
    }, 0);

    if (pathname === '/api/adm/brindes/calcular') {
      return {
        subtotal: fromCents(subtotalCents),
        taxaEntrega: fromCents(freteCents),
        custoTotalBtm: fromCents(custoTotalCents),
        distanciaKm: pricing.distanciaKm,
        foraAreaEntrega: Boolean(pricing.foraAreaEntrega),
        maxAllowedKm,
        isOwnDriver,
        lojaAberta,
        produtoDisponivel: !matchedItem.pausado,
        mesAtualGasto: fromCents(mesAtualGastoCents),
        mesAtualGastoCents,
      } as T;
    }

    if (pricing.foraAreaEntrega) {
      throw new Error(
        `O endereço do cliente está fora da área de entrega desta loja (limite de ${maxAllowedKm} km).`
      );
    }

    const id = generateNumericId();
    const ts = nowIso();
    const admSenderName = String(
      body.admNome ||
        auth.currentUser?.displayName ||
        auth.currentUser?.email ||
        'Administrador BTM Food'
    ).trim();
    const lojaWithOwners = loja as Loja & {
      uid?: string;
      authUid?: string;
      id_dono?: string;
    };
    const valorLojaCents = isOwnDriver ? custoTotalCents : subtotalCents;
    const valorEntregadorCents = isOwnDriver ? 0 : freteCents;
    const custoTotalStr = fromCents(custoTotalCents).toFixed(2);
    const custoTotalBr = custoTotalStr.replace('.', ',');

    const brindeOrder: Pedido = {
      id,
      lojaId,
      lojaUid: String(
        lojaWithOwners.uid ||
          lojaWithOwners.authUid ||
          (lojaWithOwners.id_dono && !String(lojaWithOwners.id_dono).includes('@')
            ? lojaWithOwners.id_dono
            : '') ||
          ''
      ).trim(),
      clienteId,
      clienteUid: String(
        (cliente as Cliente & { uid?: string; authUid?: string }).uid ||
          (cliente as Cliente & { uid?: string; authUid?: string }).authUid ||
          ''
      ).trim(),
      entregadorId: null,
      disponivelEntregadorApp: false,
      clienteNome: String(cliente.nome || 'Cliente').trim(),
      enderecoEntrega: enderecoCliente,
      destinoLat: destLat,
      destinoLng: destLng,
      distanciaKm: pricing.distanciaKm,
      recusadoPorIds: [],
      itens: [
        {
          nome: matchedItem.nome,
          qtd: quantidade,
          preco: unitPrice,
          ...(matchedItem.pesoKg ? { pesoKg: matchedItem.pesoKg } : {}),
        },
      ],
      subtotal: fromCents(subtotalCents).toFixed(2),
      taxaEntrega: fromCents(freteCents).toFixed(2),
      valorTotal: '0.00',
      valorLoja: fromCents(valorLojaCents).toFixed(2),
      valorEntregador: fromCents(valorEntregadorCents).toFixed(2),
      taxaLoja: '0.00',
      valorApp: '0.00',
      formaPagamento: 'PIX',
      tipoEntrega: 'ENTREGA',
      cupomCodigo: '',
      descontoCupom: '0.00',
      entregadorOrigem: isOwnDriver ? 'PROPRIO' : 'APP',
      status: 'NOVO',
      pixConfirmado: true,
      pixChaveUsada: '',
      creditoUsado: '0.00',
      valorPagoComSaldo: 0,
      statusPagamentoSaldo: 'BRINDE_PAGO_PELO_BTM',
      codigoEntrega: '',
      codigoEntregaHash: '',
      temCodigoEntrega: false,
      pagoLoja: false,
      pagoEntregador: false,
      isBrindeBtm: true,
      brindeEnviadoPor: admSenderName,
      brindeEnviadoPorUid: auth.currentUser?.uid || '',
      brindeCustoBtm: custoTotalStr,
      brindeDespesaMarketing: true,
      ...(observacao ? { brindeObservacao: observacao } : {}),
      ...(clientRequestId ? { clientRequestId } : {}),
      createdAt: ts,
      updatedAt: ts,
    };

    await putDoc('pedidos', String(id), brindeOrder as unknown as Record<string, unknown>);

    await Promise.all([
      createSystemNotificacao({
        portal: 'CLIENTE',
        targetId: clienteId,
        cidade: cliente.cidade || loja.cidade || '',
        titulo: 'Você ganhou um brinde do BTM Food 🎁',
        mensagem: `${quantidade}x ${matchedItem.nome} de ${loja.nome} — totalmente pago pelo BTM Food! Você não paga nada e não precisa informar código; o entregador confirmará a entrega com uma foto na sua porta.`,
      }),
      createSystemNotificacao({
        portal: 'LOJA',
        targetId: lojaId,
        cidade: loja.cidade || '',
        titulo: `🎁 Brinde pago pelo BTM · Pedido #${id}`,
        mensagem: `Novo pedido de brinde (${quantidade}x ${matchedItem.nome}) para ${cliente.nome}. Cliente paga R$ 0,00; a loja recebe integralmente (R$ ${fromCents(valorLojaCents).toFixed(2).replace('.', ',')}) sem descontos.`,
      }),
      appendRegistro(
        'BRINDE_ENVIADO',
        `${admSenderName} enviou brinde #${id} (${quantidade}x ${matchedItem.nome} de ${loja.nome}) para ${cliente.nome}. Despesa de marketing BTM: R$ ${custoTotalBr}.`,
        custoTotalStr
      ).catch(() => {}),
    ]);

    return brindeOrder as T;
  }

  if (pathname === '/api/pedidos' && method === 'POST') {
    const clientRequestId = String(body.clientRequestId ?? '').trim();
    if (clientRequestId && auth.currentUser?.uid) {
      const recentPedidos = (await listPedidosScoped(
        'clienteUid',
        auth.currentUser.uid,
        60
      )) as Array<Pedido & { clientRequestId?: string }>;
      const existingByReq = recentPedidos.find(
        (p) => p.clientRequestId && p.clientRequestId === clientRequestId
      );
      if (existingByReq) {
        return existingByReq as T;
      }
    }

    const quote = await executeFirestoreApi<ClientPricingQuote>('/api/pedidos/calcular', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    const rawCupomRequested = String(body.cupomCodigo ?? '').trim().toUpperCase();
    if (rawCupomRequested && !quote.cupomValido) {
      throw new Error(quote.cupomMensagem || 'Cupom inválido ou indisponível.');
    }
    const lojaId = Number(body.lojaId);
    const rawClienteId = body.clienteId ?? null;
    const usarCreditoRequested = Boolean(body.usarCreditos ?? body.usarCredito);
    const [callerPreCreate, lojaFound, cfgs, clienteRec] = await Promise.all([
      resolveCallerAuthContext(),
      findDocById<Loja>('lojas', lojaId),
      getConfiguracoesFirestore(),
      resolveClienteDocForSaldo(rawClienteId),
    ]);
    if (!callerPreCreate.isAdm && clienteRec?.data.bloqueado === true) {
      throw new Error(
        'Sua conta está bloqueada pelo administrador e não pode realizar novos pedidos.'
      );
    }
    const clienteId =
      clienteRec && typeof clienteRec.data.id === 'number' && Number.isFinite(clienteRec.data.id)
        ? clienteRec.data.id
        : Number.isFinite(Number(rawClienteId)) && Number(rawClienteId) > 0
        ? Number(rawClienteId)
        : null;
    const loja = lojaFound?.data;
    if (!loja || !isLojaOnlineAndOpen(loja)) {
      if (loja) {
        persistExpiredLojasToFirestore([loja]);
      }
      throw new Error(
        loja && (loja.bloqueadaAdm || (loja as Loja & { bloqueado?: boolean }).bloqueado)
          ? 'Esta loja está temporariamente indisponível para novos pedidos.'
          : 'Esta loja está fechada no momento (offline) e não pode receber pedidos.'
      );
    }

    // Trava obrigatória por cidade: pedido de uma cidade NUNCA pode cair na loja de outra cidade
    const storeCity = String(loja.cidade ?? '').trim();
    const customerCity = String(
      body.cidadeCliente || clienteRec?.data.cidade || ''
    ).trim();
    if (storeCity && customerCity && !areSameCity(storeCity, customerCity)) {
      throw new Error(
        `Esta loja atende apenas a cidade de ${storeCity}. Pedidos de ${customerCity} não podem ser enviados para outra cidade.`
      );
    }

    // Trava obrigatória de manutenção (cidade, estado ou geral) para impedir novos pedidos
    const maintenanceCfg = await getMaintenanceConfigFirestore();
    const customerMaint = resolveMaintenanceForLocation(maintenanceCfg, {
      city: customerCity || storeCity,
      state: String(clienteRec?.data.estado || loja.estado || ''),
      addressText: String(body.enderecoEntrega ?? ''),
    });
    if (customerMaint.inMaintenance) {
      throw new Error(customerMaint.message);
    }
    const storeMaint = resolveMaintenanceForLocation(maintenanceCfg, {
      city: loja.cidade,
      state: loja.estado,
      addressText: loja.endereco,
    });
    if (storeMaint.inMaintenance) {
      throw new Error(storeMaint.message);
    }
    const pixCfg = getPlatformPixConfig(cfgs);
    const rules = parseDeliveryPricingRules(cfgs);
    const platformRules = parseGfoodPlatformRules(cfgs);
    const isOwnDriver = false;
    const lojaEffectiveCoverageKm = getEffectiveLojaCoverageKm(loja, platformRules);
    const pricing = calculateOrderPricing({
      subtotal: quote.subtotal,
      distanciaKm: quote.distanciaKm,
      rules,
      platformRules,
      maxAllowedKm: lojaEffectiveCoverageKm,
      tipoEntrega: quote.tipoEntrega,
      entregadorOrigem: 'APP',
      descontoCupom: quote.descontoCupom,
      mensalista: Boolean(loja?.planoMensalista),
      freteGratisAcima: loja?.freteGratisAcima ?? null,
    });
    if (quote.tipoEntrega === 'ENTREGA' && pricing.foraAreaEntrega) {
      throw new Error(
        `Endereço fora da área de entrega desta loja (limite de ${lojaEffectiveCoverageKm} km). Escolha Retirada no local.`
      );
    }

    const formaPagamento = (
      String(body.formaPagamento ?? 'PIX').toUpperCase() === 'CARTAO'
        ? 'CARTAO'
        : String(body.formaPagamento ?? 'PIX').toUpperCase() === 'DINHEIRO'
        ? 'DINHEIRO'
        : 'PIX'
    ) as Pedido['formaPagamento'];

    const ajusteFinanceiro = parseCaixaAjusteFinanceiro(cfgs);
    if (usarCreditoRequested && !ajusteFinanceiro.formasPagamentoAceitas.saldo) {
      throw new Error('Pagamento com Saldo BTM está temporariamente desativado pelo administrador.');
    }
    const totalQuoteCents = Math.max(0, toCents(pricing.valorTotalCliente));
    const availableCliCreditCents =
      usarCreditoRequested && clienteRec
        ? readSaldoCentsFromClienteDoc(
            clienteRec.data as Partial<Cliente & { saldoBTM?: number | string }>
          )
        : 0;
    const willPayEntirelyWithSaldo =
      usarCreditoRequested &&
      totalQuoteCents > 0 &&
      availableCliCreditCents >= totalQuoteCents;
    if (!willPayEntirelyWithSaldo) {
      if (formaPagamento === 'PIX' && !ajusteFinanceiro.formasPagamentoAceitas.pix) {
        throw new Error('Pagamento via PIX está temporariamente desativado pelo administrador.');
      }
      if (formaPagamento === 'CARTAO' && !ajusteFinanceiro.formasPagamentoAceitas.cartao) {
        throw new Error('Pagamento via Cartão está temporariamente desativado pelo administrador.');
      }
      if (formaPagamento === 'DINHEIRO' && quote.tipoEntrega !== 'RETIRADA') {
        throw new Error('Pagamento em Dinheiro está disponível apenas para retirada na loja.');
      }
    }

    const callerCreate = await resolveCallerAuthContext(true);
    if (!callerCreate.authenticated) {
      throw new Error('Faça login para concluir seu pedido.');
    }
    if (
      !callerCreate.isAdm &&
      (clienteId === null || !callerCreate.ownedClienteIds.has(clienteId))
    ) {
      throw new Error('Acesso negado: não é permitido criar pedido em nome de outro cliente.');
    }
    const verifiedOrderItens = reconcileOrderItemsWithStoreMenu(
      Array.isArray(body.itens) ? (body.itens as OrderItem[]) : [],
      loja
    );
    if (verifiedOrderItens.length === 0) {
      throw new Error('Adicione pelo menos 1 item válido ao pedido.');
    }

    const id = generateNumericId();
    const isRetiradaOrder = quote.tipoEntrega === 'RETIRADA';
    const codigoEntrega = isRetiradaOrder ? '' : generateDeliveryPin4();
    const codigoEntregaHash = isRetiradaOrder ? '' : hashDeliveryPin(id, codigoEntrega);
    const ts = nowIso();
    const totalPedidoCents = Math.max(0, toCents(pricing.valorTotalCliente));
    const clampedParcelas = Math.min(
      12,
      Math.max(1, Math.floor(Number(body.parcelasCartao ?? 1) || 1))
    );
    const lojaRecordWithOwners = loja as Loja & {
      uid?: string;
      authUid?: string;
      id_dono?: string;
    };
    const pedido: Pedido = {
      id,
      lojaId,
      lojaUid: String(
        lojaRecordWithOwners.uid ||
          lojaRecordWithOwners.authUid ||
          (lojaRecordWithOwners.id_dono && !String(lojaRecordWithOwners.id_dono).includes('@')
            ? lojaRecordWithOwners.id_dono
            : '') ||
          ''
      ).trim(),
      clienteId,
      clienteUid: String(
        auth.currentUser?.uid || clienteRec?.data.uid || clienteRec?.data.authUid || ''
      ).trim(),
      entregadorId: null,
      disponivelEntregadorApp: false,
      clienteNome: String(body.clienteNome || auth.currentUser?.displayName || 'Cliente').trim(),
      enderecoEntrega: String(body.enderecoEntrega ?? '').trim(),
      destinoLat: Number(body.destinoLat ?? loja?.lat ?? ALEGRE_ES_CENTER.lat),
      destinoLng: Number(body.destinoLng ?? loja?.lng ?? ALEGRE_ES_CENTER.lng),
      distanciaKm: pricing.distanciaKm,
      ...(quote.rotaFretePolyline ? { rotaFretePolyline: quote.rotaFretePolyline } : {}),
      rotaFreteDistanciaKm: pricing.distanciaKm,
      ...(typeof quote.rotaFreteDuracaoMin === 'number'
        ? { rotaFreteDuracaoMin: quote.rotaFreteDuracaoMin }
        : {}),
      ...(quote.rotaFreteOrigem ? { rotaFreteOrigem: quote.rotaFreteOrigem } : {}),
      recusadoPorIds: [],
      itens: verifiedOrderItens,
      subtotal: pricing.subtotal.toFixed(2),
      taxaEntrega: pricing.taxaEntregaCliente.toFixed(2),
      valorTotal: pricing.valorTotalCliente.toFixed(2),
      valorLoja: pricing.valorLoja.toFixed(2),
      valorEntregador: pricing.valorEntregador.toFixed(2),
      taxaLoja: pricing.taxaPedidoLoja.toFixed(2),
      valorApp: pricing.ganhoAppTotal.toFixed(2),
      formaPagamento,
      parcelasCartao: clampedParcelas,
      tipoEntrega: quote.tipoEntrega,
      cupomCodigo: quote.cupomValido ? quote.cupomCodigo : '',
      descontoCupom: pricing.descontoCupom.toFixed(2),
      entregadorOrigem: isOwnDriver ? 'PROPRIO' : 'APP',
      status:
        formaPagamento === 'DINHEIRO' && isRetiradaOrder
          ? 'NOVO'
          : 'AGUARDANDO_CONFIRMACAO',
      pixConfirmado: formaPagamento === 'DINHEIRO' && isRetiradaOrder,
      pixChaveUsada: pixCfg.chavePix,
      creditoUsado: '0.00',
      valorPagoComSaldo: 0,
      statusPagamentoSaldo: '',
      codigoEntrega,
      codigoEntregaHash,
      temCodigoEntrega: !isRetiradaOrder,
      pagoLoja: false,
      pagoEntregador: false,
      createdAt: ts,
      updatedAt: ts,
    };

    const resolvedBuyerName = String(
      clienteRec?.data.nome ||
        body.clienteNome ||
        auth.currentUser?.displayName ||
        'Cliente'
    ).trim();
    const resolvedBuyerEmail = String(
      clienteRec?.data.email || auth.currentUser?.email || ''
    )
      .trim()
      .toLowerCase();

    // Localiza o documento do cupom antes da transação (o consumo acontece DENTRO da transação única!)
    let targetCupomRef: ReturnType<typeof doc> | null = null;
    if (quote.cupomValido && quote.cupomCodigo) {
      const allCupons = await listCollection<Cupom>('cupons', 300);
      const targetCupom = allCupons.find(
        (c) => c.codigo.trim().toUpperCase() === quote.cupomCodigo.toUpperCase()
      );
      if (targetCupom) {
        targetCupomRef = doc(db, 'cupons', String(targetCupom.id));
      }
    }

    // TRANSAÇÃO ATÔMICA ÚNICA:
    // Lê saldo real no Firestore + cupom, bloqueia uso duplicado, consome cupom,
    // debita saldoCreditos/saldoBTM, grava transacoesSaldo + extratoSaldo e cria o pedido juntos (tudo ou nada).
    const pedidoRef = doc(db, 'pedidos', String(id));
    const cliRef = clienteRec ? doc(db, 'clientes', clienteRec.docId) : null;
    const resolvedUserUid = String(
      auth.currentUser?.uid ||
        clienteRec?.data.uid ||
        clienteRec?.data.authUid ||
        ''
    ).trim();
    const userRef = resolvedUserUid ? doc(db, 'users', resolvedUserUid) : null;
    const saldoTxRef = doc(db, 'transacoesSaldo', `pedido_${id}`);
    const reqLockRef = clientRequestId
      ? doc(db, 'transacoesSaldo', `req_${sanitizeConfigDocId(clientRequestId)}`)
      : null;

    if (usarCreditoRequested && !cliRef) {
      throw new Error(
        'Não foi possível localizar sua conta de cliente para debitar o Saldo BTM.'
      );
    }

    let txOutcome: {
      duplicate: boolean;
      duplicatePedidoId: number;
      finalPedido: Pedido;
    };
    try {
      txOutcome = await runTransaction(db, async (tx) => {
      // 1. Todas as leituras primeiro (requisito obrigatório do Firestore)
      const [
        existingPedidoSnap,
        existingSaldoTxSnap,
        existingReqLockSnap,
        cliSnap,
        userSnap,
        cupomSnap,
      ] = await Promise.all([
        tx.get(pedidoRef),
        tx.get(saldoTxRef),
        reqLockRef ? tx.get(reqLockRef) : Promise.resolve(null),
        cliRef ? tx.get(cliRef) : Promise.resolve(null),
        userRef ? tx.get(userRef) : Promise.resolve(null),
        targetCupomRef ? tx.get(targetCupomRef) : Promise.resolve(null),
      ]);

      // 2. Bloqueio contra uso duplicado / clique duplo
      if (existingReqLockSnap?.exists()) {
        const dupPedidoId = Number(existingReqLockSnap.data()?.pedidoId ?? 0);
        return {
          duplicate: true as const,
          duplicatePedidoId: dupPedidoId,
          finalPedido: pedido,
        };
      }
      if (existingSaldoTxSnap.exists() || existingPedidoSnap.exists()) {
        throw new Error(
          'Este pedido já utilizou Saldo BTM ou já foi finalizado. Atualize a tela.'
        );
      }

      // 2b. Validação atômica do cupom dentro da transação do pedido
      let cupomWritePatch: Record<string, unknown> | null = null;
      if (targetCupomRef) {
        if (!cupomSnap?.exists()) {
          throw new Error('Cupom não encontrado.');
        }
        const freshCupom = cupomSnap.data() as Cupom;
        const currentUsos = Number(freshCupom.usos || 0);
        if (freshCupom.especial && (currentUsos >= 1 || Boolean(freshCupom.usadoPorNome))) {
          throw new Error('Este cupom especial de uso único já foi utilizado.');
        }
        if (!freshCupom.ativo) {
          throw new Error('Este cupom foi pausado ou encerrado.');
        }
        if (freshCupom.maxUsos && currentUsos >= freshCupom.maxUsos) {
          throw new Error('Este cupom atingiu o limite de usos.');
        }
        const nextUsos = currentUsos + 1;
        const reachedLimit = Boolean(
          freshCupom.especial || (freshCupom.maxUsos && nextUsos >= freshCupom.maxUsos)
        );
        cupomWritePatch = {
          usos: nextUsos,
          ativo: reachedLimit ? false : freshCupom.ativo,
          usadoPorClienteId: clienteId ?? null,
          usadoPorNome: resolvedBuyerName,
          usadoPorEmail: resolvedBuyerEmail || null,
          usadoEm: ts,
          usadoPedidoId: id,
        };
      }

      // 3. Cálculo do desconto sobre o saldo real lido do banco na transação
      let saldoAntesCents = 0;
      let valorUsadoCents = 0;
      let saldoDepoisCents = 0;

      if (cliSnap?.exists()) {
        saldoAntesCents = readSaldoCentsFromClienteDoc(
          cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
        );
      } else if (userSnap?.exists()) {
        const uData = userSnap.data() as { saldoBTM?: number | string; saldoCreditos?: number | string };
        saldoAntesCents = Math.max(0, toCents(uData.saldoBTM ?? uData.saldoCreditos));
      }

      if (usarCreditoRequested) {
        if (!cliSnap?.exists()) {
          throw new Error(
            'Cadastro do cliente não encontrado no Firestore para descontar o Saldo BTM.'
          );
        }
        valorUsadoCents = Math.min(saldoAntesCents, totalPedidoCents);
        saldoDepoisCents = Math.max(0, saldoAntesCents - valorUsadoCents);
      } else {
        saldoDepoisCents = saldoAntesCents;
      }

      const valorRestanteCents = Math.max(0, totalPedidoCents - valorUsadoCents);
      if (
        formaPagamento === 'DINHEIRO' &&
        quote.tipoEntrega !== 'RETIRADA' &&
        valorRestanteCents > 0
      ) {
        throw new Error(
          'Pagamento em dinheiro disponível somente para retirada na loja. Para entrega, pague via PIX, Cartão ou Saldo.'
        );
      }
      const isCashRetirada = formaPagamento === 'DINHEIRO' && quote.tipoEntrega === 'RETIRADA';
      const pagoIntegralComSaldo = valorUsadoCents > 0 && valorRestanteCents === 0;
      const saldoAntesNum = fromCents(saldoAntesCents);
      const saldoDepoisNum = fromCents(saldoDepoisCents);
      const saldoDepoisStr = saldoDepoisNum.toFixed(2);
      const valorUsadoNum = fromCents(valorUsadoCents);

      const finalPedido: Pedido = {
        ...pedido,
        creditoUsado: valorUsadoNum.toFixed(2),
        valorPagoComSaldo: valorUsadoNum,
        statusPagamentoSaldo: pagoIntegralComSaldo
          ? 'Pago com Saldo'
          : valorUsadoCents > 0
          ? 'Saldo Parcial'
          : '',
        saldoAntesPedido: saldoAntesNum.toFixed(2),
        saldoDepoisPedido: saldoDepoisStr,
        status:
          !isCashRetirada && valorRestanteCents > 0
            ? 'AGUARDANDO_CONFIRMACAO'
            : 'NOVO',
        pixConfirmado: isCashRetirada || valorRestanteCents === 0,
      };

      // 4. Todas as escritas na MESMA transação atômica
      if (targetCupomRef && cupomWritePatch) {
        tx.set(targetCupomRef, cupomWritePatch, { merge: true });
      }

      if (valorUsadoCents > 0 && cliRef) {
        tx.set(
          cliRef,
          {
            saldoCreditos: saldoDepoisStr,
            saldoBTM: saldoDepoisNum,
            updatedAt: ts,
          },
          { merge: true }
        );
        if (userRef) {
          tx.set(
            userRef,
            {
              saldoBTM: saldoDepoisNum,
              saldoCreditos: saldoDepoisStr,
              updatedAt: ts,
            },
            { merge: true }
          );
        }

        const ledgerPayload = {
          id: `pedido_${id}`,
          tipo: 'uso_saldo',
          clienteId: clienteRec!.data.id ?? clienteId,
          clienteDocId: clienteRec!.docId,
          userId: resolvedUserUid || null,
          pedidoId: id,
          valorUsado: valorUsadoNum,
          saldoAntes: saldoAntesNum,
          saldoDepois: saldoDepoisNum,
          descricao: `Pedido #${id} - -R$ ${valorUsadoNum
            .toFixed(2)
            .replace('.', ',')} - Saldo restante R$ ${saldoDepoisStr.replace('.', ',')}`,
          data: ts,
          createdAt: ts,
        };
        tx.set(saldoTxRef, ledgerPayload);

        if (resolvedUserUid) {
          const userExtratoRef = doc(
            db,
            'users',
            resolvedUserUid,
            'extratoSaldo',
            `pedido_${id}`
          );
          tx.set(userExtratoRef, ledgerPayload);
        }
      }

      if (reqLockRef) {
        tx.set(reqLockRef, {
          id: reqLockRef.id,
          tipo: 'lock_pedido',
          pedidoId: id,
          clienteId: clienteId ?? null,
          userId: resolvedUserUid || null,
          valorUsado: valorUsadoNum,
          data: ts,
          createdAt: ts,
        });
      }

      const pedidoRecord: Record<string, unknown> = {
        ...(finalPedido as unknown as Record<string, unknown>),
        ...(clientRequestId ? { clientRequestId } : {}),
      };
      tx.set(pedidoRef, stripUndefined(pedidoRecord), { merge: true });

      return {
        duplicate: false as const,
        duplicatePedidoId: 0,
        finalPedido,
      };
    });
    } catch (error) {
      if (isFirebaseSdkError(error)) {
        handleFirestoreError(error, OperationType.WRITE, `pedidos/${id}`);
      }
      throw error;
    }

    if (txOutcome.duplicate && txOutcome.duplicatePedidoId > 0) {
      const existing = await findDocById<Pedido>('pedidos', txOutcome.duplicatePedidoId);
      if (existing) {
        return existing.data as T;
      }
    }

    const createdFinalPedido = txOutcome.finalPedido;
    if (isPedidoConfirmedPaid(createdFinalPedido)) {
      await ensurePedidoCaixaEntradaFirestore(createdFinalPedido, loja).catch(() => false);
    }

    return createdFinalPedido as T;
  }

  // Pedido-specific subroutes
  const pedidoActionMatch = pathname.match(/^\/api\/pedidos\/(\d+)(?:\/(.+))?$/);
  if (pedidoActionMatch) {
    const pedidoId = Number(pedidoActionMatch[1]);
    const action = pedidoActionMatch[2] || '';

    if (!action && method === 'DELETE') {
      const found = await findDocById<Pedido>('pedidos', pedidoId);
      if (found) {
        const callerDel = await resolveCallerAuthContext();
        if (!callerDel.authenticated || !callerDel.isAdm) {
          throw new Error(
            'A loja não pode excluir pedidos pagos ou aceitos. Somente o ADM pode gerenciar este pedido.'
          );
        }
        await removeDoc('pedidos', found.docId);
        await removePedidoCaixaEntradaFirestore(found.data.id).catch(() => {});
      }
      return { ok: true } as T;
    }

    if (
      body.entregadorId &&
      Number.isInteger(Number(body.entregadorId)) &&
      Number(body.entregadorId) > 0
    ) {
      await ensureUserPortalLink('ENTREGADOR', Number(body.entregadorId)).catch(
        () => false
      );
    }

    const found = await findDocById<Pedido>('pedidos', pedidoId);
    if (!found) throw new Error('Pedido não encontrado.');
    const pedido = found.data;

    if (action === 'pagamento/pix' && method === 'POST') {
      const callerPix = await resolveCallerAuthContext();
      const ownsOrderForPix =
        pedido.clienteId !== null &&
        pedido.clienteId !== undefined &&
        callerPix.ownedClienteIds.has(Number(pedido.clienteId));
      if (!callerPix.authenticated || (!callerPix.isAdm && !ownsOrderForPix)) {
        throw new Error('Acesso negado: apenas o cliente do pedido pode gerar o PIX.');
      }
      if (pedido.status === 'CANCELADO' || pedido.status === 'DEVOLVIDO' || pedido.status === 'NAO_DEVOLVIDO') {
        throw new Error('Este pedido foi cancelado e não pode mais ser pago.');
      }
      if (pedido.pixConfirmado || pedido.status !== 'AGUARDANDO_CONFIRMACAO') {
        const existingPaid = await readJsonConfigArray<OrderMercadoPagoPayment>(
          ORDER_MP_PAYMENTS_CONFIG_KEY
        );
        const existingPay = existingPaid.find((p) => p.pedidoId === pedido.id) ?? null;
        return { pedido, payment: existingPay } as T;
      }
      const valor = Math.max(
        0,
        fromCents(toCents(pedido.valorTotal) - toCents(pedido.creditoUsado))
      );
      if (valor <= 0) {
        const paidNow = { ...pedido, status: 'NOVO' as const, pixConfirmado: true, updatedAt: nowIso() };
        await putDoc('pedidos', found.docId, { status: 'NOVO', pixConfirmado: true, updatedAt: paidNow.updatedAt });
        await ensurePedidoCaixaEntradaFirestore(paidNow).catch(() => false);
        return { pedido: paidNow, payment: null } as T;
      }

      const existing = await readJsonConfigArray<OrderMercadoPagoPayment>(
        ORDER_MP_PAYMENTS_CONFIG_KEY
      );
      const reusable = existing.find(
        (p) =>
          p.pedidoId === pedido.id &&
          p.metodo === 'PIX' &&
          p.status === 'PENDENTE' &&
          /^\d{1,30}$/.test(String(p.mpPaymentId ?? '').trim()) &&
          Boolean(p.qrCode && p.qrCode.startsWith('000201')) &&
          (!p.expiraEm || !Number.isFinite(Date.parse(p.expiraEm)) || Date.parse(p.expiraEm) > Date.now() + 30000)
      );
      if (reusable) {
        return { pedido, payment: reusable } as T;
      }

      const cliFound = pedido.clienteId
        ? await findDocById<Cliente>('clientes', Number(pedido.clienteId)).catch(() => null)
        : null;
      const nomeParts = String(cliFound?.data.nome ?? pedido.clienteNome ?? 'Cliente BTMFood')
        .trim()
        .split(/\s+/);

      const mpPix = await callServerMercadoPagoApi<{
        mpPaymentId: string;
        status: string;
        statusDetail: string;
        qrCode: string;
        qrCodeBase64: string;
        ticketUrl: string;
        receiverName: string;
        dateOfExpiration: string | null;
        mode: MercadoPagoMode;
      }>(
        '/api/mercadopago/pix/create',
        {
          method: 'POST',
          body: JSON.stringify({
            amount: valor,
            description: `Pedido #${pedido.id} BTMFood`,
            externalReference: `pedido_${pedido.id}`,
            payerEmail: String(cliFound?.data.email ?? auth.currentUser?.email ?? '').trim(),
            payerFirstName: nomeParts[0] || 'Cliente',
            payerLastName: nomeParts.slice(1).join(' ') || 'BTMFood',
            payerCpf: String(cliFound?.data.cpf ?? ''),
          }),
        },
        'CLIENTE'
      );

      const nowTs = nowIso();
      const payment: OrderMercadoPagoPayment = {
        pedidoId: pedido.id,
        mpPaymentId: mpPix.mpPaymentId,
        metodo: 'PIX',
        modo: mpPix.mode,
        status: mpPix.status === 'approved' ? 'APROVADO' : 'PENDENTE',
        mpStatus: mpPix.status,
        mpStatusDetail: mpPix.statusDetail,
        valor,
        qrCode: mpPix.qrCode,
        qrCodeBase64: mpPix.qrCodeBase64,
        ticketUrl: mpPix.ticketUrl,
        receiverName: mpPix.receiverName,
        expiraEm: mpPix.dateOfExpiration || new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        criadoEm: nowTs,
        atualizadoEm: nowTs,
      };
      await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [
        payment,
        ...existing.filter((p) => p.pedidoId !== pedido.id),
      ].slice(0, 150));
      return { pedido, payment } as T;
    }

    if (action === 'pagamento/cartao' && method === 'POST') {
      const callerCard = await resolveCallerAuthContext();
      const ownsOrderForCard =
        (Boolean(callerCard.uid) && String(pedido.clienteUid || '').trim() === callerCard.uid) ||
        (pedido.clienteId !== null &&
          pedido.clienteId !== undefined &&
          callerCard.ownedClienteIds.has(Number(pedido.clienteId)));
      if (!callerCard.authenticated || (!callerCard.isAdm && !ownsOrderForCard)) {
        throw new Error('Acesso negado: apenas o cliente do pedido pode realizar o pagamento.');
      }
      const cardTokenClean = String(body.cardToken ?? '').trim();
      if (!/^[a-zA-Z0-9_-]{16,128}$/.test(cardTokenClean)) {
        throw new Error('Token do cartão inválido. Preencha os dados do cartão novamente.');
      }
      const rawCardMethod = String(body.paymentMethodId ?? '').trim().toLowerCase();
      if (!/^[a-z0-9_]{2,32}$/.test(rawCardMethod)) {
        throw new Error('Bandeira/método do cartão inválido.');
      }
      if (pedido.status === 'CANCELADO' || pedido.status === 'DEVOLVIDO' || pedido.status === 'NAO_DEVOLVIDO') {
        throw new Error('Este pedido foi cancelado e não pode mais ser pago.');
      }
      if (pedido.pixConfirmado || pedido.status !== 'AGUARDANDO_CONFIRMACAO') {
        const existingPaid = await readJsonConfigArray<OrderMercadoPagoPayment>(
          ORDER_MP_PAYMENTS_CONFIG_KEY
        );
        const existingPay = existingPaid.find((p) => p.pedidoId === pedido.id) ?? null;
        return { pedido, payment: existingPay } as T;
      }

      const [cfgsForCard, cliFound] = await Promise.all([
        getConfiguracoesFirestore(),
        pedido.clienteId
          ? findDocById<Cliente>('clientes', Number(pedido.clienteId)).catch(() => null)
          : Promise.resolve(null),
      ]);
      const cardRules = parseGfoodPlatformRules(cfgsForCard);
      const valorBase = Math.max(
        0,
        fromCents(toCents(pedido.valorTotal) - toCents(pedido.creditoUsado))
      );
      if (valorBase <= 0) {
        throw new Error('Este pedido já não possui saldo restante para cobrança no cartão.');
      }
      const requestedInstallments = Math.max(
        1,
        Math.min(12, Math.floor(Number(body.installments ?? pedido.parcelasCartao ?? 1) || 1))
      );
      const installmentDetails = computeCardInstallmentDetails(
        valorBase,
        requestedInstallments,
        cardRules.valorMinParcelamentoCartao
      );
      const valorCobrado =
        installmentDetails.parcelas > 1
          ? installmentDetails.totalComJuros
          : valorBase;

      const resolvedName = String(
        cliFound?.data.nome ?? pedido.clienteNome ?? body.payerName ?? 'Cliente BTMFood'
      ).trim();
      const nomeParts = resolvedName.split(/\s+/);
      const payerFirstName = nomeParts[0] || 'Cliente';
      const payerLastName = nomeParts.slice(1).join(' ') || 'BTMFood';
      const payerEmail = String(
        cliFound?.data.email ?? body.payerEmail ?? auth.currentUser?.email ?? ''
      ).trim();
      const payerCpf = String(body.payerCpf ?? cliFound?.data.cpf ?? '').replace(/\D/g, '');
      const payerPhone = String(cliFound?.data.telefone ?? body.payerPhone ?? '').trim();
      const resolvedCity = String(cliFound?.data.cidade ?? body.payerCity ?? '').trim();
      const resolvedState = String(cliFound?.data.estado ?? body.payerState ?? '').trim();
      const resolvedPayerAddr = String(
        cliFound?.data.enderecoPadrao ?? pedido.enderecoEntrega ?? body.payerAddress ?? ''
      ).trim();
      const resolvedShippingAddr = String(
        pedido.enderecoEntrega ?? cliFound?.data.enderecoPadrao ?? body.payerAddress ?? ''
      ).trim();
      const deviceSessionId = String(body.deviceSessionId ?? '').trim().slice(0, 256);

      const orderItems = Array.isArray(pedido.itens)
        ? pedido.itens
            .map((item, idx) => {
              const title = String(item?.nome ?? '').trim();
              const quantity = Math.max(1, Math.round(Number(item?.qtd) || 1));
              const unitPrice = Math.round(Number(item?.preco) * 100) / 100;
              if (!title || !Number.isFinite(unitPrice) || unitPrice < 0.01) return null;
              const description = item?.montagemEscolha
                ? `${title} (${String(item.montagemEscolha).trim()})`
                : title;
              return {
                id: `pedido_${pedido.id}_item_${idx + 1}`,
                title,
                description,
                categoryId: 'food',
                quantity,
                unitPrice,
              };
            })
            .filter((it): it is NonNullable<typeof it> => it !== null)
        : [];

      const mpCard = await callServerMercadoPagoApi<{
        mpPaymentId: string;
        status: string;
        statusDetail: string;
        paymentTypeId: string;
        paymentMethodId: string;
        resolvedFormaPagamento?: 'PIX' | 'CARTAO' | null;
        cardLast4: string;
        installments: number;
        approved: boolean;
        rejected: boolean;
        rejectionMessage: string;
        mode: MercadoPagoMode;
      }>(
        '/api/mercadopago/card/create',
        {
          method: 'POST',
          body: JSON.stringify({
            amount: valorCobrado,
            description: `Pedido BTMFood #${pedido.id}`,
            externalReference: `pedido_${pedido.id}`,
            cardToken: cardTokenClean,
            paymentMethodId: rawCardMethod,
            issuerId: typeof body.issuerId === 'string' ? body.issuerId : undefined,
            installments: installmentDetails.parcelas,
            savedCardId:
              typeof body.savedCardId === 'string' && body.savedCardId.trim()
                ? body.savedCardId.trim().slice(0, 128)
                : undefined,
            payerEmail,
            payerFirstName,
            payerLastName,
            payerCpf: payerCpf || undefined,
            payerPhone: payerPhone || undefined,
            payerAddress: resolvedPayerAddr
              ? {
                  fullAddress: resolvedPayerAddr,
                  cityName: resolvedCity || undefined,
                  stateName: resolvedState || undefined,
                }
              : undefined,
            shippingAddress: resolvedShippingAddr
              ? {
                  fullAddress: resolvedShippingAddr,
                  cityName: resolvedCity || undefined,
                  stateName: resolvedState || undefined,
                }
              : undefined,
            items: orderItems,
            deviceSessionId: deviceSessionId || undefined,
          }),
        },
        'CLIENTE'
      );

      const mpPaymentIdClean = String(mpCard.mpPaymentId ?? '').trim();
      if (!/^\d{1,30}$/.test(mpPaymentIdClean)) {
        throw new Error(
          'O servidor do Mercado Pago não retornou uma confirmação válida de pagamento com cartão.'
        );
      }

      const mpStatusNorm = String(mpCard.status ?? '').trim().toLowerCase();
      const isApproved = mpCard.approved === true && mpStatusNorm === 'approved';
      const isRejected =
        mpCard.rejected === true || mpStatusNorm === 'rejected' || mpStatusNorm === 'cancelled';
      const mappedStatus: OrderMercadoPagoPayment['status'] = isApproved
        ? 'APROVADO'
        : isRejected
        ? 'RECUSADO'
        : 'PENDENTE';
      const confirmedFormaPagamento: 'PIX' | 'CARTAO' =
        mpCard.resolvedFormaPagamento === 'PIX' ? 'PIX' : 'CARTAO';
      const confirmedParcelas =
        confirmedFormaPagamento === 'PIX'
          ? 1
          : Math.max(1, Number(mpCard.installments || installmentDetails.parcelas) || 1);
      const nowTs = nowIso();

      const payment: OrderMercadoPagoPayment = {
        pedidoId: pedido.id,
        mpPaymentId: mpPaymentIdClean,
        metodo: confirmedFormaPagamento,
        modo: mpCard.mode,
        status: mappedStatus,
        mpStatus: mpStatusNorm || 'pending',
        mpStatusDetail: String(mpCard.statusDetail ?? ''),
        rejectionMessage: isRejected
          ? mpCard.rejectionMessage ||
            'Pagamento recusado pela operadora do cartão. Tente outro cartão ou pague com PIX.'
          : undefined,
        valor: valorCobrado,
        cardLast4: String(mpCard.cardLast4 ?? '').replace(/\D/g, '').slice(-4),
        paymentMethodId: String(mpCard.paymentMethodId || rawCardMethod).trim().toLowerCase(),
        installments: confirmedParcelas,
        criadoEm: nowTs,
        atualizadoEm: nowTs,
        aprovadoEm: isApproved ? nowTs : null,
      };

      const existing = await readJsonConfigArray<OrderMercadoPagoPayment>(
        ORDER_MP_PAYMENTS_CONFIG_KEY
      );
      await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [
        payment,
        ...existing.filter((p) => p.pedidoId !== pedido.id),
      ].slice(0, 150));

      // Nunca aprovar pedido localmente: somente após confirmação `approved` do Mercado Pago.
      if (!isApproved) {
        return { pedido, payment } as T;
      }

      const pedidoRef = doc(db, 'pedidos', found.docId);
      let txResult: { transitioned: boolean; pedido: Pedido };
      try {
        txResult = await runTransaction(db, async (tx) => {
          const pSnap = await tx.get(pedidoRef);
          const fresh = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
          if (fresh.status === 'CANCELADO' || fresh.status === 'DEVOLVIDO' || fresh.status === 'NAO_DEVOLVIDO') {
            throw new Error('Este pedido foi cancelado e não pode mais ser pago.');
          }
          if (fresh.pixConfirmado || fresh.status !== 'AGUARDANDO_CONFIRMACAO') {
            return { transitioned: false, pedido: fresh };
          }
          const updatedPedido: Pedido = {
            ...fresh,
            formaPagamento: confirmedFormaPagamento,
            parcelasCartao: confirmedParcelas,
            status: 'NOVO',
            pixConfirmado: true,
            mpPaymentId: mpPaymentIdClean,
            pagoEm: nowTs,
            updatedAt: nowTs,
          };
          tx.set(
            pedidoRef,
            {
              formaPagamento: confirmedFormaPagamento,
              parcelasCartao: confirmedParcelas,
              status: 'NOVO',
              pixConfirmado: true,
              mpPaymentId: mpPaymentIdClean,
              pagoEm: nowTs,
              updatedAt: nowTs,
            },
            { merge: true }
          );
          return { transitioned: true, pedido: updatedPedido };
        });
      } catch (error) {
        if (isFirebaseSdkError(error)) {
          handleFirestoreError(error, OperationType.WRITE, `pedidos/${found.docId}`);
        }
        throw error;
      }

      if (txResult.transitioned && callerCard.isAdm) {
        await ensurePedidoCaixaEntradaFirestore(txResult.pedido).catch(() => false);
      }
      return { pedido: txResult.pedido, payment } as T;
    }

    if (action === 'pagamento/status' && method === 'GET') {
      const callerPayStatus = await resolveCallerAuthContext();
      const canViewPayment =
        callerPayStatus.isAdm ||
        callerPayStatus.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerPayStatus.colaboradorLojaId === Number(pedido.lojaId) ||
        (pedido.clienteId !== null &&
          pedido.clienteId !== undefined &&
          callerPayStatus.ownedClienteIds.has(Number(pedido.clienteId)));
      if (!callerPayStatus.authenticated || !canViewPayment) {
        throw new Error('Acesso negado: você não tem permissão para consultar este pagamento.');
      }
      const existing = await readJsonConfigArray<OrderMercadoPagoPayment>(
        ORDER_MP_PAYMENTS_CONFIG_KEY
      );
      let payment = existing.find((p) => p.pedidoId === pedido.id) ?? null;
      let latestPedido = pedido;
      let approvedNow = false;

      if (
        payment &&
        (payment.metodo === 'PIX' || payment.metodo === 'CARTAO') &&
        payment.status === 'PENDENTE' &&
        !pedido.pixConfirmado &&
        pedido.status === 'AGUARDANDO_CONFIRMACAO' &&
        /^\d{1,30}$/.test(String(payment.mpPaymentId ?? '').trim())
      ) {
        try {
          const mpCheck = await callServerMercadoPagoApi<{
            mpPaymentId: string;
            status: string;
            statusDetail: string;
            approved: boolean;
            externalReference: string;
            transactionAmount: number;
            dateApproved: string | null;
            paymentTypeId?: string;
            paymentMethodId?: string;
            resolvedFormaPagamento?: 'PIX' | 'CARTAO' | null;
          }>(
            `/api/mercadopago/pix/${encodeURIComponent(String(payment.mpPaymentId).trim())}/status`,
            { method: 'GET' },
            'CLIENTE'
          );

          const expectedVal = Math.max(
            0,
            fromCents(toCents(pedido.valorTotal) - toCents(pedido.creditoUsado))
          );
          const refMatches =
            !mpCheck.externalReference || mpCheck.externalReference === `pedido_${pedido.id}`;
          const amountMatches =
            mpCheck.transactionAmount > 0
              ? mpCheck.transactionAmount >= expectedVal - 0.05
              : true;

          if (mpCheck.approved && refMatches && amountMatches) {
            const mpMethodNorm = String(mpCheck.paymentMethodId ?? '').trim().toLowerCase();
            const mpTypeNorm = String(mpCheck.paymentTypeId ?? '').trim().toLowerCase();
            const confirmedFormaPagamento: 'PIX' | 'CARTAO' =
              mpCheck.resolvedFormaPagamento === 'PIX' || mpCheck.resolvedFormaPagamento === 'CARTAO'
                ? mpCheck.resolvedFormaPagamento
                : mpMethodNorm === 'pix' || mpTypeNorm === 'bank_transfer'
                ? 'PIX'
                : mpTypeNorm === 'credit_card' ||
                  mpTypeNorm === 'debit_card' ||
                  mpTypeNorm === 'prepaid_card'
                ? 'CARTAO'
                : payment.metodo === 'CARTAO'
                ? 'CARTAO'
                : 'PIX';
            const confirmedParcelas =
              confirmedFormaPagamento === 'PIX' ? 1 : pedido.parcelasCartao ?? 1;
            const approvedAt = mpCheck.dateApproved || nowIso();
            const pedidoRef = doc(db, 'pedidos', found.docId);
            let txRes: { transitioned: boolean; pedido: Pedido };
            try {
              txRes = await runTransaction(db, async (tx) => {
                const pSnap = await tx.get(pedidoRef);
                const fresh = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
                if (
                  fresh.status === 'CANCELADO' ||
                  fresh.status === 'DEVOLVIDO' ||
                  fresh.status === 'NAO_DEVOLVIDO'
                ) {
                  return { transitioned: false, pedido: fresh };
                }
                if (fresh.pixConfirmado || fresh.status !== 'AGUARDANDO_CONFIRMACAO') {
                  return { transitioned: false, pedido: fresh };
                }
                const resolvedMpId =
                  String(mpCheck.mpPaymentId || payment?.mpPaymentId || '').trim() || null;
                const updatedPedido: Pedido = {
                  ...fresh,
                  status: 'NOVO',
                  pixConfirmado: true,
                  formaPagamento: confirmedFormaPagamento,
                  parcelasCartao: confirmedParcelas,
                  mpPaymentId: resolvedMpId,
                  pagoEm: approvedAt,
                  updatedAt: approvedAt,
                };
                tx.set(
                  pedidoRef,
                  {
                    status: 'NOVO',
                    pixConfirmado: true,
                    formaPagamento: confirmedFormaPagamento,
                    parcelasCartao: confirmedParcelas,
                    mpPaymentId: resolvedMpId,
                    pagoEm: approvedAt,
                    updatedAt: approvedAt,
                  },
                  { merge: true }
                );
                return { transitioned: true, pedido: updatedPedido };
              });
            } catch (error) {
              if (isFirebaseSdkError(error)) {
                handleFirestoreError(error, OperationType.WRITE, `pedidos/${found.docId}`);
              }
              throw error;
            }

            latestPedido = txRes.pedido;
            approvedNow = txRes.transitioned;
            payment = {
              ...payment,
              metodo: confirmedFormaPagamento,
              paymentMethodId: mpMethodNorm || payment.paymentMethodId,
              status: 'APROVADO',
              mpStatus: 'approved',
              mpStatusDetail: mpCheck.statusDetail,
              atualizadoEm: approvedAt,
              aprovadoEm: approvedAt,
            };
            await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [
              payment,
              ...existing.filter((p) => p.pedidoId !== pedido.id),
            ].slice(0, 150));
            if (txRes.transitioned && callerPayStatus.isAdm) {
              await ensurePedidoCaixaEntradaFirestore(txRes.pedido).catch(() => false);
            }
          } else if (
            mpCheck.status === 'cancelled' ||
            mpCheck.status === 'rejected' ||
            mpCheck.status === 'refunded' ||
            mpCheck.status === 'charged_back'
          ) {
            const detailCode = String(mpCheck.statusDetail ?? '').trim().toLowerCase();
            const rejectionMsg =
              mpCheck.status === 'rejected'
                ? detailCode === 'cc_rejected_insufficient_amount'
                  ? 'Pagamento recusado: saldo ou limite insuficiente no cartão.'
                  : detailCode === 'cc_rejected_bad_filled_security_code'
                  ? 'Pagamento recusado: código de segurança (CVV) inválido.'
                  : detailCode === 'cc_rejected_bad_filled_date'
                  ? 'Pagamento recusado: data de validade do cartão inválida.'
                  : detailCode === 'cc_rejected_bad_filled_card_number'
                  ? 'Pagamento recusado: número do cartão inválido.'
                  : detailCode === 'cc_rejected_call_for_authorize'
                  ? 'Pagamento recusado: autorize a compra junto ao banco do cartão e tente novamente.'
                  : detailCode === 'cc_rejected_high_risk'
                  ? 'Pagamento recusado por segurança pelo Mercado Pago. Tente outro cartão ou PIX.'
                  : 'Pagamento recusado pela operadora do cartão. Tente outro cartão ou pague com PIX.'
                : undefined;
            payment = {
              ...payment,
              status: mpCheck.status === 'rejected' ? 'RECUSADO' : 'CANCELADO',
              mpStatus: mpCheck.status,
              mpStatusDetail: mpCheck.statusDetail,
              rejectionMessage: rejectionMsg,
              atualizadoEm: nowIso(),
            };
            await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [
              payment,
              ...existing.filter((p) => p.pedidoId !== pedido.id),
            ].slice(0, 150));
          }
        } catch {
          // Mantém status atual em caso de falha transitória de rede
        }
      }

      if (
        payment &&
        payment.status === 'PENDENTE' &&
        !latestPedido.pixConfirmado &&
        latestPedido.status === 'AGUARDANDO_CONFIRMACAO' &&
        payment.expiraEm &&
        Number.isFinite(Date.parse(payment.expiraEm)) &&
        Date.now() > Date.parse(payment.expiraEm)
      ) {
        payment = {
          ...payment,
          status: 'CANCELADO',
          mpStatus: 'expired',
          atualizadoEm: nowIso(),
        };
        await saveJsonConfigArray(ORDER_MP_PAYMENTS_CONFIG_KEY, [
          payment,
          ...existing.filter((p) => p.pedidoId !== pedido.id),
        ].slice(0, 150));
      }
      return { pedido: latestPedido, payment, approvedNow } as T;
    }

    if (action === 'confirmar-pix' && method === 'POST') {
      await requireAdmCaller(
        'Apenas o ADM pode confirmar manualmente o pagamento de um pedido pendente.'
      );
      if (pedido.status === 'CANCELADO' || pedido.status === 'DEVOLVIDO' || pedido.status === 'NAO_DEVOLVIDO') {
        throw new Error('Pedido cancelado não pode ter pagamento confirmado.');
      }
      const nextStatus =
        pedido.status === 'AGUARDANDO_CONFIRMACAO' ? 'NOVO' : pedido.status;
      const patch = {
        pixConfirmado: true,
        status: nextStatus,
        updatedAt: nowIso(),
      };
      await putDoc('pedidos', found.docId, patch);
      const confirmedPedido: Pedido = { ...pedido, ...patch };
      await ensurePedidoCaixaEntradaFirestore(confirmedPedido);
      await appendRegistro(
        'PAGAMENTO_CONFIRMADO_ADM',
        `Pagamento do pedido #${pedido.id} confirmado manualmente pelo ADM.`
      ).catch(() => {});
      return confirmedPedido as T;
    }

    // Cancelamento pelo cliente (estritamente bloqueado após a loja aceitar, em entrega ou entregue)
    if (action === 'cancelar' && method === 'POST') {
      const callerCancel = await resolveCallerAuthContext();
      const ownsOrderAsClient =
        pedido.clienteId !== null &&
        pedido.clienteId !== undefined &&
        callerCancel.ownedClienteIds.has(Number(pedido.clienteId));
      if (!callerCancel.authenticated || (!callerCancel.isAdm && !ownsOrderAsClient)) {
        throw new Error('Acesso negado: você só pode cancelar os seus próprios pedidos.');
      }
      if (pedido.status === 'ENTREGUE') {
        await appendRegistro(
          'CANCELAMENTO_BLOQUEADO',
          `${BLOCKED_DELIVERED_CANCEL_LOG} (Pedido #${pedido.id}, cliente #${pedido.clienteId ?? 'N/A'}).`
        ).catch(() => {});
        console.warn(BLOCKED_DELIVERED_CANCEL_LOG, { pedidoId: pedido.id });
        throw new Error(
          `${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`
        );
      }
      if (!canClienteCancelPedido(pedido)) {
        throw new Error(
          pedido.coletadoLojaEm || pedido.status === 'EM_ENTREGA'
            ? 'Não é possível cancelar: o entregador já saiu para entrega.'
            : 'Não é possível cancelar: a loja já aceitou este pedido.'
        );
      }
      return await executeFirestoreApi<T>(`/api/pedidos/${pedidoId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: 'CANCELADO',
          origem: 'CLIENTE',
          motivo: body.motivo,
        }),
      });
    }

    if (action === 'status' && method === 'PATCH') {
      const nextStatus = String(body.status ?? pedido.status) as Pedido['status'];
      const origemNorm = String(body.origem ?? body.portal ?? '').toUpperCase();
      const callerStatus = await resolveCallerAuthContext();
      if (!callerStatus.authenticated) {
        throw new Error('Sessão expirada. Faça login novamente.');
      }

      const isOwningStore =
        callerStatus.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerStatus.colaboradorLojaId === Number(pedido.lojaId);
      const isOwningClient =
        pedido.clienteId !== null &&
        pedido.clienteId !== undefined &&
        callerStatus.ownedClienteIds.has(Number(pedido.clienteId));
      const isAssignedDriver =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerStatus.ownedEntregadorIds.has(Number(pedido.entregadorId));
      const requestedDriverId = body.entregadorId ? Number(body.entregadorId) : 0;
      const isAcceptingOwnDriver =
        nextStatus === 'EM_ENTREGA' &&
        requestedDriverId > 0 &&
        callerStatus.ownedEntregadorIds.has(requestedDriverId);

      // Verificação real de papel (não confia apenas em `body.origem` vindo do navegador)
      if (!callerStatus.isAdm) {
        if (isOwningStore && origemNorm !== 'ENTREGADOR' && origemNorm !== 'CLIENTE') {
          if (
            !callerStatus.ownedLojaIds.has(Number(pedido.lojaId)) &&
            callerStatus.colaboradorLojaId === Number(pedido.lojaId)
          ) {
            assertColabPerm(
              callerStatus,
              'gerenciarPedidos',
              'Você não tem permissão para gerenciar pedidos.'
            );
          }
          if (isPedidoLockedByAppDriver(pedido)) {
            throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
          }
        } else if (isAssignedDriver || isAcceptingOwnDriver) {
          if (
            nextStatus !== 'EM_ENTREGA' &&
            nextStatus !== 'ENTREGUE'
          ) {
            throw new Error('Entregador só pode aceitar ou finalizar entregas atribuídas a ele.');
          }
          if (nextStatus === 'ENTREGUE' && !isAssignedDriver) {
            throw new Error('Apenas o entregador designado pode finalizar esta entrega.');
          }
          // Entregadores da cidade em manutenção não recebem/aceitam novas entregas (entregas já atribuídas continuam)
          if (isAcceptingOwnDriver && !pedido.entregadorId) {
            const [maintenanceCfg, pedidoLojaDoc] = await Promise.all([
              getMaintenanceConfigFirestore(),
              findDocById<Loja>('lojas', Number(pedido.lojaId)),
            ]);
            const deliveryMaint = resolveMaintenanceForLocation(maintenanceCfg, {
              city: pedidoLojaDoc?.data.cidade,
              state: pedidoLojaDoc?.data.estado,
              addressText: pedido.enderecoEntrega || pedidoLojaDoc?.data.endereco,
            });
            if (deliveryMaint.inMaintenance) {
              throw new Error(deliveryMaint.message);
            }
          }
        } else if (isOwningClient) {
          if (nextStatus !== 'CANCELADO') {
            throw new Error('Acesso negado: cliente não pode alterar o andamento do pedido.');
          }
        } else {
          throw new Error('Acesso negado: você não tem permissão para alterar este pedido.');
        }
      }

      const isClientCancel =
        nextStatus === 'CANCELADO' &&
        (origemNorm === 'CLIENTE' || (!callerStatus.isAdm && !isOwningStore && isOwningClient));
      const isLojaAction =
        origemNorm === 'LOJA' ||
        (!callerStatus.isAdm && isOwningStore && !isAssignedDriver && !isAcceptingOwnDriver);

      // Status finais (ENTREGUE / DEVOLVIDO / NAO_DEVOLVIDO / REEMBOLSADO) são imutáveis
      if (
        (pedido.status === 'ENTREGUE' ||
          pedido.status === 'REEMBOLSADO' ||
          pedido.status === 'DEVOLVIDO' ||
          pedido.status === 'NAO_DEVOLVIDO') &&
        nextStatus !== pedido.status
      ) {
        if (nextStatus === 'CANCELADO' && pedido.status === 'ENTREGUE') {
          await appendRegistro(
            'CANCELAMENTO_BLOQUEADO',
            `${BLOCKED_DELIVERED_CANCEL_LOG} (Pedido #${pedido.id}, origem: ${origemNorm || 'DESCONHECIDA'}).`
          ).catch(() => {});
          console.warn(BLOCKED_DELIVERED_CANCEL_LOG, {
            pedidoId: pedido.id,
            origem: origemNorm || 'DESCONHECIDA',
          });
          throw new Error(
            `${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`
          );
        }
        throw new Error(
          `Este pedido já foi finalizado (${pedido.status}) e não pode ter o status alterado.`
        );
      }

      if (pedido.status === 'CANCELADO' && nextStatus !== 'CANCELADO') {
        throw new Error('Este pedido já foi cancelado e não pode ser reaberto.');
      }

      // Apenas o ADM pode definir o status REEMBOLSADO (via fluxo oficial de reembolso)
      if (!callerStatus.isAdm && nextStatus === 'REEMBOLSADO') {
        throw new Error('Apenas o ADM pode cancelar e reembolsar um pedido.');
      }

      // Loja NÃO pode cancelar pedido já pago ou aceito
      if (
        isLojaAction &&
        !callerStatus.isAdm &&
        nextStatus === 'CANCELADO' &&
        (isPedidoConfirmedPaid(pedido) || pedido.status !== 'AGUARDANDO_CONFIRMACAO')
      ) {
        throw new Error(
          'A loja não pode cancelar um pedido já pago ou aceito. Caso haja problema, acione o suporte ADM.'
        );
      }

      // Loja NÃO pode finalizar ou mudar status depois que o entregador do app assumiu o pedido
      if (isLojaAction && isPedidoLockedByAppDriver(pedido)) {
        throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
      }

      // Entrega própria foi desativada: bloqueia qualquer tentativa de mudar pedido para PROPRIO.
      if (body.entregadorOrigem === 'PROPRIO') {
        throw new Error(
          'A entrega própria foi desativada. Todas as entregas são feitas pelos entregadores do app.'
        );
      }

      if (isClientCancel && !canClienteCancelPedido(pedido)) {
        throw new Error(
          pedido.coletadoLojaEm || pedido.entregadorOrigem === 'PROPRIO'
            ? 'Não é possível cancelar: o entregador já saiu para entrega.'
            : pedido.status === 'EM_ENTREGA'
            ? 'Não é possível cancelar: o entregador já está indo buscar seu pedido na loja.'
            : 'Não é possível cancelar: a loja já aceitou este pedido.'
        );
      }

      // Trava anti-prejuízo: pedido sem pagamento confirmado NUNCA pode avançar para NOVO/ACEITO/PRONTO/EM_ENTREGA/ENTREGUE
      if (
        (pedido.status === 'AGUARDANDO_CONFIRMACAO' || !isPedidoConfirmedPaid(pedido)) &&
        nextStatus !== 'CANCELADO' &&
        nextStatus !== 'AGUARDANDO_CONFIRMACAO'
      ) {
        throw new Error(
          'Pagamento ainda não confirmado pelo cliente. O pedido só pode ser aceito ou avançar após a aprovação do pagamento.'
        );
      }

      const effectiveOrigemNext =
        body.entregadorOrigem === 'APP' ? 'APP' : pedido.entregadorOrigem;
      const effectiveEntregadorNext =
        body.entregadorId !== undefined
          ? body.entregadorId
            ? Number(body.entregadorId)
            : null
          : pedido.entregadorId;
      const patch: Record<string, unknown> = {
        status: nextStatus,
        disponivelEntregadorApp:
          (nextStatus === 'PRONTO' || nextStatus === 'AGUARDANDO_ENTREGADOR') &&
          pedido.tipoEntrega === 'ENTREGA' &&
          effectiveOrigemNext !== 'PROPRIO' &&
          !effectiveEntregadorNext,
        updatedAt: nowIso(),
      };
      if (
        (nextStatus === 'PRONTO' || nextStatus === 'AGUARDANDO_ENTREGADOR') &&
        !pedido.prontoEm
      ) {
        patch.prontoEm = nowIso();
      }
      if (body.entregadorOrigem === 'APP') {
        patch.entregadorOrigem = 'APP';
      }
      if (body.entregadorId !== undefined) {
        patch.entregadorId = body.entregadorId ? Number(body.entregadorId) : null;
      }
      if (
        nextStatus === 'PRONTO' ||
        nextStatus === 'ACEITO' ||
        nextStatus === 'EM_ENTREGA' ||
        nextStatus === 'ENTREGUE' ||
        nextStatus === 'CANCELADO'
      ) {
        patch.chamadaEntregadorId = null;
        patch.chamadaIniciadaEm = null;
      }
      if (nextStatus === 'CANCELADO' && pedido.status !== 'CANCELADO') {
        const needsClientRefundCheck =
          !pedido.isBrindeBtm &&
          (toCents(pedido.creditoUsado) > 0 ||
            (Boolean(pedido.gorjetaPaga) && toCents(pedido.gorjetaEntregador) > 0));
        const [entFound, cliFound, lojaFound, allPedidosCancel] = await Promise.all([
          pedido.entregadorId
            ? findDocById<Entregador>('entregadores', pedido.entregadorId)
            : Promise.resolve(null),
          pedido.clienteId && needsClientRefundCheck
            ? resolveClienteDocForSaldo(pedido.clienteId).catch(() => null)
            : Promise.resolve(null),
          findDocById<Loja>('lojas', pedido.lojaId),
          pedido.entregadorId
            ? listPedidosScoped('entregadorId', pedido.entregadorId, 100)
            : Promise.resolve([] as Pedido[]),
        ]);
        const hasOtherActiveAfterCancel = pedido.entregadorId
          ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosCancel).some(
              (o) => o.id !== pedido.id
            )
          : false;

        const pedidoRef = doc(db, 'pedidos', found.docId);
        const estornoLockRef = doc(db, 'transacoesSaldo', `estorno_pedido_${pedido.id}`);
        const cliRef = cliFound ? doc(db, 'clientes', cliFound.docId) : null;
        const resolvedCliUid = String(
          cliFound?.data.uid || cliFound?.data.authUid || ''
        ).trim();
        const userRef = resolvedCliUid ? doc(db, 'users', resolvedCliUid) : null;
        const lojaRef = lojaFound ? doc(db, 'lojas', lojaFound.docId) : null;
        const entRef = entFound ? doc(db, 'entregadores', entFound.docId) : null;
        const tsCancel = nowIso();

        await runTransaction(db, async (tx) => {
          const [pSnap, lockSnap, cliSnap, lSnap, eSnap] = await Promise.all([
            tx.get(pedidoRef),
            needsClientRefundCheck ? tx.get(estornoLockRef) : Promise.resolve(null),
            needsClientRefundCheck && cliRef ? tx.get(cliRef) : Promise.resolve(null),
            lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
            entRef ? tx.get(entRef) : Promise.resolve(null),
          ]);
          const freshP = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
          if (freshP.status === 'CANCELADO') return;
          if (freshP.status === 'ENTREGUE') {
            throw new Error(
              `${BLOCKED_DELIVERED_CANCEL_LOG}. Este pedido já foi entregue e não pode ser cancelado.`
            );
          }
          if (
            freshP.status === 'DEVOLVIDO' ||
            freshP.status === 'NAO_DEVOLVIDO'
          ) {
            throw new Error(
              `Este pedido já foi finalizado (${freshP.status}) e não pode ser cancelado.`
            );
          }
          if (isLojaAction && isPedidoLockedByAppDriver(freshP)) {
            throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
          }
          if (isClientCancel && !canClienteCancelPedido(freshP)) {
            throw new Error(
              freshP.coletadoLojaEm || freshP.status === 'EM_ENTREGA'
                ? 'Não é possível cancelar: o entregador já saiu para entrega.'
                : 'Não é possível cancelar: a loja já aceitou este pedido.'
            );
          }

          const txPedidoPatch: Record<string, unknown> = {
            ...patch,
            status: 'CANCELADO',
            disponivelEntregadorApp: false,
            updatedAt: tsCancel,
          };

          // Estorna Saldo BTM usado no pedido + eventual gorjeta paga (com lock contra estorno 2x)
          const credCents = Math.max(0, toCents(freshP.creditoUsado));
          const tipPaidCents = freshP.gorjetaPaga
            ? Math.max(0, toCents(freshP.gorjetaEntregador))
            : 0;
          const totalRefundClientCents = credCents + tipPaidCents;

          if (lockSnap && !lockSnap.exists() && totalRefundClientCents > 0 && cliRef && cliSnap?.exists()) {
            const curCents = readSaldoCentsFromClienteDoc(
              cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
            );
            const nextRefundCents = curCents + totalRefundClientCents;
            const curNum = fromCents(curCents);
            const nextNum = fromCents(nextRefundCents);
            const nextStr = nextNum.toFixed(2);
            const refundNum = fromCents(totalRefundClientCents);

            tx.set(
              cliRef,
              {
                saldoCreditos: nextStr,
                saldoBTM: nextNum,
                ultimoPedidoEstornadoId: pedido.id,
                updatedAt: tsCancel,
              },
              { merge: true }
            );
            if (userRef) {
              tx.set(
                userRef,
                {
                  saldoCreditos: nextStr,
                  saldoBTM: nextNum,
                  ultimoPedidoEstornadoId: pedido.id,
                  updatedAt: tsCancel,
                },
                { merge: true }
              );
            }

            const ledgerPayload = {
              id: `estorno_pedido_${pedido.id}`,
              tipo: 'estorno_cancelamento',
              clienteId: cliFound?.data.id ?? freshP.clienteId ?? null,
              clienteDocId: cliFound?.docId ?? null,
              userId: resolvedCliUid || null,
              pedidoId: pedido.id,
              valorCreditado: refundNum,
              saldoAntes: curNum,
              saldoDepois: nextNum,
              descricao: `Estorno cancelamento - Pedido #${pedido.id} - +R$ ${refundNum
                .toFixed(2)
                .replace('.', ',')} - Saldo atual R$ ${nextStr.replace('.', ',')}`,
              data: tsCancel,
              createdAt: tsCancel,
            };
            tx.set(estornoLockRef, ledgerPayload);
            if (resolvedCliUid) {
              tx.set(
                doc(db, 'users', resolvedCliUid, 'extratoSaldo', `estorno_pedido_${pedido.id}`),
                ledgerPayload
              );
            }
          }

          // Se a loja ou entregador já haviam sido liquidados, estorna exatamente o delta aplicado
          const settledCancel = getPedidoSettledPartyDeltas(freshP);
          if (freshP.pagoLoja && lojaRef && lSnap?.exists()) {
            const lDataCancel = lSnap.data() as Loja;
            const reversedLoja = applySignedDeltaToReceberDevedor(
              Math.max(0, toCents(lDataCancel.saldoReceber)),
              Math.max(0, toCents(lDataCancel.saldoDevedor)),
              -settledCancel.storeNetDeltaCents
            );
            tx.set(
              lojaRef,
              {
                saldoReceber: fromCents(reversedLoja.nextReceberCents).toFixed(2),
                saldoDevedor: fromCents(reversedLoja.nextDevedorCents).toFixed(2),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: tsCancel,
              },
              { merge: true }
            );
            txPedidoPatch.pagoLoja = false;
            patch.pagoLoja = false;
          }

          // Libera entregador e estorna exatamente o delta aplicado se já havia sido creditado
          if (entRef && eSnap?.exists()) {
            const eData = eSnap.data() as Entregador;
            const entPatch: Record<string, unknown> = {};
            if (eData.status === 'EM_ROTA' && !hasOtherActiveAfterCancel) {
              const stillLiveOnline =
                Boolean(eData.gpsAtivo) &&
                isDriverHeartbeatFresh(
                  eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null
                );
              entPatch.status = stillLiveOnline ? 'ONLINE' : 'OFFLINE';
              if (!stillLiveOnline) {
                entPatch.gpsAtivo = false;
              }
            }
            const driverNetToReverseCents =
              (freshP.pagoEntregador ? settledCancel.driverNetDeltaCents : 0) +
              tipPaidCents;
            if (driverNetToReverseCents !== 0) {
              const reversedEnt = applySignedDeltaToReceberDevedor(
                Math.max(0, toCents(eData.saldoReceber)),
                Math.max(0, toCents(eData.saldoDevedor)),
                -driverNetToReverseCents
              );
              entPatch.saldoReceber = fromCents(reversedEnt.nextReceberCents).toFixed(2);
              entPatch.saldoDevedor = fromCents(reversedEnt.nextDevedorCents).toFixed(2);
              txPedidoPatch.pagoEntregador = false;
              patch.pagoEntregador = false;
            }
            if (Object.keys(entPatch).length > 0) {
              entPatch.ultimoPedidoLiquidadoId = pedido.id;
              entPatch.updatedAt = tsCancel;
              tx.set(entRef, entPatch, { merge: true });
            }
          }

          tx.set(pedidoRef, txPedidoPatch, { merge: true });
        });

        // Se o pedido cancelado fazia parte de um lote ativo, reordena as paradas restantes por proximidade
        if (pedido.entregadorId && hasOtherActiveAfterCancel) {
          const remainingBatch = getDriverActiveBatchOrders(
            pedido.entregadorId,
            allPedidosCancel
          ).filter((o) => o.id !== pedido.id);
          const reorderedAfterCancel = orderBatchDeliveriesByProximity(
            remainingBatch,
            lojaFound?.data ?? null
          );
          await Promise.all(
            reorderedAfterCancel.map(async (stop) => {
              const remDoc = await findDocById<Pedido>('pedidos', stop.pedido.id);
              if (!remDoc) return;
              await putDoc('pedidos', remDoc.docId, {
                rotaOrdem: stop.stopNumber,
                rotaTotalPedidos: reorderedAfterCancel.length,
                updatedAt: tsCancel,
              }).catch(() => {});
            })
          );
        }

        // Ajusta a entrada no Caixa para manter apenas eventual Pix/Cartão externo aguardando devolução
        // (remove completamente a parcela de Saldo BTM que já foi estornada automaticamente).
        const updatedCancelPedido = { ...pedido, ...patch } as Pedido;
        if (pedido.isBrindeBtm) {
          const lojaLabel = lojaFound?.data.nome || `Loja #${pedido.lojaId}`;
          const custoStr = String(
            pedido.brindeCustoBtm ||
              fromCents(toCents(pedido.subtotal) + toCents(pedido.taxaEntrega)).toFixed(2)
          );
          const custoBr = custoStr.replace('.', ',');
          const reasonTitle = isLojaAction
            ? `Brinde #${pedido.id} recusado/cancelado pela loja`
            : `Brinde #${pedido.id} cancelado`;
          const reasonDesc = isLojaAction
            ? `A loja ${lojaLabel} recusou/cancelou o brinde #${pedido.id} para ${pedido.clienteNome}. O custo de R$ ${custoBr} saiu do total de brindes do mês.`
            : `O brinde #${pedido.id} (${lojaLabel} → ${pedido.clienteNome}) foi cancelado. O custo de R$ ${custoBr} saiu do total de brindes do mês.`;
          await Promise.all([
            createSystemNotificacao({
              portal: 'ADM',
              targetId: null,
              cidade: lojaFound?.data.cidade || '',
              titulo: reasonTitle,
              mensagem: reasonDesc,
            }),
            appendRegistro(
              isLojaAction ? 'BRINDE_RECUSADO_LOJA' : 'BRINDE_CANCELADO',
              reasonDesc,
              custoStr
            ).catch(() => {}),
          ]);
        } else {
          await syncCancelledPedidoCaixaEntradaFirestore(updatedCancelPedido).catch(() => {});
        }

        return updatedCancelPedido as T;
      }
      if (nextStatus === 'EM_ENTREGA' && body.entregadorId) {
        const driverId = Number(body.entregadorId);
        const tsAccept = nowIso();
        const [ent, lojaAccept, allPedidosAccept, cfgsAccept] = await Promise.all([
          findDocById<Entregador>('entregadores', driverId),
          findDocById<Loja>('lojas', pedido.lojaId),
          listPedidosScoped('entregadorId', driverId, 100),
          getConfiguracoesFirestore().catch(() => [] as Configuracao[]),
        ]);

        if (!ent) {
          throw new Error('Cadastro do entregador não encontrado.');
        }
        if (
          ent.data.bloqueado ||
          (ent.data.bloqueadoAte &&
            Number.isFinite(Date.parse(ent.data.bloqueadoAte)) &&
            Date.parse(ent.data.bloqueadoAte) > Date.now())
        ) {
          throw new Error(
            'Sua conta de entregador está bloqueada pelo administrador e não pode aceitar corridas.'
          );
        }
        if (ent.data.aprovadoAdm === false) {
          throw new Error(
            'Seu cadastro de entregador ainda aguarda aprovação do ADM para aceitar corridas.'
          );
        }
        if (ent.data.status === 'RESERVA') {
          throw new Error(
            'Sua conta está em RESERVA. Aguarde liberação do administrador para aceitar corridas.'
          );
        }
        if (
          ent.data.inativoAte &&
          Number.isFinite(Date.parse(ent.data.inativoAte)) &&
          Date.parse(ent.data.inativoAte) > Date.now()
        ) {
          throw new Error(
            'Sua conta está em pausa temporária e não pode aceitar novas corridas agora.'
          );
        }

        const existingActiveBatch = getDriverActiveBatchOrders(
          driverId,
          allPedidosAccept
        ).filter((o) => o.id !== pedido.id);

        const batchEligibility = canDriverAcceptBatchOrder(
          pedido,
          existingActiveBatch
        );
        if (!batchEligibility.allowed) {
          throw new Error(
            batchEligibility.reason ||
              'Não é possível acumular este pedido na rota atual.'
          );
        }

        const entWithUid = ent.data as Entregador & { uid?: string; authUid?: string };
        const acceptedAtIso = pedido.aceitoEntregadorEm || pedido.aceitoEm || tsAccept;
        const activeCallerUid = String(auth.currentUser?.uid || '').trim();
        patch.aceitoEm = acceptedAtIso;
        patch.aceitoEntregadorEm = acceptedAtIso;
        patch.entregadorOrigem = 'APP';
        patch.entregadorId = driverId;
        patch.entregadorUid = String(
          (!callerStatus.isAdm || isAcceptingOwnDriver
            ? activeCallerUid || entWithUid.uid || entWithUid.authUid
            : entWithUid.uid || entWithUid.authUid || activeCallerUid) || ''
        ).trim();
        patch.disponivelEntregadorApp = false;
        if (pedido.status !== 'EM_ENTREGA') {
          patch.coletadoLojaEm = null;
          patch.chegouClienteEm = null;
          patch.chegouLojaEm = null;
        }

        let batchGroupId = `rota_${pedido.id}`;
        let nextTotalInBatch = 1;
        if (existingActiveBatch.length > 0) {
          const platformRulesAccept = parseGfoodPlatformRules(cfgsAccept);
          const batchPayout = calculateBatchAdditionalOrderPayout({
            originalValorEntregadorCents: toCents(pedido.valorEntregador),
            originalValorAppCents: toCents(pedido.valorApp),
            legKm: batchEligibility.legKm,
            includeRouteBonus: true,
            platformRules: platformRulesAccept,
          });
          batchGroupId =
            existingActiveBatch[0].rotaGrupoId || `rota_${existingActiveBatch[0].id}`;
          nextTotalInBatch = existingActiveBatch.length + 1;
          patch.valorEntregador = fromCents(batchPayout.valorEntregadorCents).toFixed(2);
          patch.valorApp = fromCents(batchPayout.valorAppCents).toFixed(2);
          patch.rotaGrupoId = batchGroupId;
          patch.rotaOrdem = nextTotalInBatch;
          patch.rotaTotalPedidos = nextTotalInBatch;
          patch.rotaBonusEntregador = fromCents(batchPayout.bonusRotaCents).toFixed(2);
          patch.rotaTrechoKm = batchPayout.legKm;
          patch.rotaEconomiaApp = fromCents(batchPayout.economiaAppCents).toFixed(2);
          // Se o entregador já registrou chegada nesta loja em outro pedido do lote, sincroniza chegada
          const existingArrivalIso = existingActiveBatch.find((o) => o.chegouLojaEm)?.chegouLojaEm;
          if (existingArrivalIso && !pedido.chegouLojaEm) {
            patch.chegouLojaEm = existingArrivalIso;
          }
        } else {
          patch.rotaGrupoId = pedido.rotaGrupoId || batchGroupId;
          patch.rotaOrdem = pedido.rotaOrdem || 1;
          patch.rotaTotalPedidos = Math.max(1, Number(pedido.rotaTotalPedidos ?? 1));
          patch.rotaBonusEntregador = pedido.rotaBonusEntregador ?? '0.00';
          patch.rotaEconomiaApp = pedido.rotaEconomiaApp ?? '0.00';
        }

        // Calcula e salva a rota exata da perna motoboy -> loja (sem desviar por asfalto)
        const reqDriverLat = Number(body.driverLat ?? ent.data.lat);
        const reqDriverLng = Number(body.driverLng ?? ent.data.lng);
        const storeLatAccept = Number(lojaAccept?.data?.lat);
        const storeLngAccept = Number(lojaAccept?.data?.lng);
        if (
          !pedido.rotaColetaPolyline &&
          isValidRouteCoord(reqDriverLat, reqDriverLng) &&
          isValidRouteCoord(storeLatAccept, storeLngAccept)
        ) {
          const pickupRoute = await fetchExactDeliveryRoute(
            { lat: reqDriverLat, lng: reqDriverLng },
            { lat: storeLatAccept, lng: storeLngAccept }
          ).catch(() => null);
          if (pickupRoute && pickupRoute.polyline6) {
            patch.rotaColetaPolyline = pickupRoute.polyline6;
            patch.rotaColetaDistanciaKm = pickupRoute.distanceKm;
            if (typeof pickupRoute.durationMin === 'number') {
              patch.rotaColetaDuracaoMin = pickupRoute.durationMin;
            }
            patch.rotaColetaOrigem = pickupRoute.source;
          }
        }

        const pedidoRef = doc(db, 'pedidos', found.docId);
        const entRef = doc(db, 'entregadores', ent.docId);

        await runTransaction(db, async (tx) => {
          const pSnap = await tx.get(pedidoRef);
          const freshP = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
          if (
            freshP.status === 'AGUARDANDO_CONFIRMACAO' ||
            !isPedidoConfirmedPaid(freshP)
          ) {
            throw new Error(
              'Pagamento ainda não confirmado pelo cliente. Não é possível aceitar este pedido.'
            );
          }
          if (
            freshP.status === 'CANCELADO' ||
            freshP.status === 'ENTREGUE' ||
            freshP.status === 'DEVOLVIDO' ||
            freshP.status === 'NAO_DEVOLVIDO'
          ) {
            throw new Error(
              `Este pedido não está mais disponível para entrega (${freshP.status}).`
            );
          }
          if (freshP.entregadorOrigem === 'PROPRIO' || freshP.tipoEntrega === 'RETIRADA') {
            throw new Error('Este pedido não está disponível para entregador do app.');
          }
          if (
            freshP.status !== 'PRONTO' &&
            freshP.status !== 'AGUARDANDO_ENTREGADOR' &&
            !(freshP.status === 'EM_ENTREGA' && Number(freshP.entregadorId) === driverId)
          ) {
            throw new Error(
              'Este pedido ainda está em preparo na loja e não foi liberado para entrega.'
            );
          }
          if (
            freshP.entregadorId !== null &&
            freshP.entregadorId !== undefined &&
            Number(freshP.entregadorId) !== driverId
          ) {
            throw new Error(
              'Este pedido já foi aceito por outro entregador.'
            );
          }
          tx.set(pedidoRef, { ...patch, updatedAt: tsAccept }, { merge: true });
          tx.set(
            entRef,
            {
              status: 'EM_ROTA',
              gpsAtivo: true,
              gpsUpdatedAt: tsAccept,
              ultimaAtividadeEm: tsAccept,
              ultimoPedidoLiquidadoId: pedido.id,
              updatedAt: tsAccept,
            },
            { merge: true }
          );
        });

        // Sincroniza ordem otimizada por proximidade (Loja -> 1ª -> 2ª -> 3ª parada) nos pedidos do lote
        const updatedAcceptPedido = { ...pedido, ...patch } as Pedido;
        if (existingActiveBatch.length > 0) {
          const orderedStops = orderBatchDeliveriesByProximity(
            [...existingActiveBatch, updatedAcceptPedido],
            lojaAccept?.data ?? null
          );
          const newStopForAccepted = orderedStops.find(
            (s) => s.pedido.id === updatedAcceptPedido.id
          );
          if (newStopForAccepted) {
            updatedAcceptPedido.rotaOrdem = newStopForAccepted.stopNumber;
            updatedAcceptPedido.rotaTotalPedidos = orderedStops.length;
          }
          await Promise.all(
            orderedStops.map(async (stop) => {
              const stopDoc = await findDocById<Pedido>('pedidos', stop.pedido.id);
              if (!stopDoc) return;
              await putDoc('pedidos', stopDoc.docId, {
                rotaGrupoId: batchGroupId,
                rotaOrdem: stop.stopNumber,
                rotaTotalPedidos: orderedStops.length,
                updatedAt: tsAccept,
              }).catch(() => {});
            })
          );
        }

        if (callerStatus.isAdm && isPedidoConfirmedPaid(updatedAcceptPedido)) {
          await ensurePedidoCaixaEntradaFirestore(updatedAcceptPedido).catch(() => false);
        }
        const acceptOrigin = String(body.origem ?? '').toUpperCase();
        return (
          acceptOrigin === 'ENTREGADOR'
            ? sanitizePedidoForDriver(updatedAcceptPedido)
            : updatedAcceptPedido
        ) as T;
      }
      if (nextStatus === 'ENTREGUE') {
        const isBrindeOrder = Boolean(pedido.isBrindeBtm);
        const reqOriginPre = String(body.origem ?? '').toUpperCase();
        const providedCode = String(
          body.codigoConfirmacao ?? body.codigoEntrega ?? ''
        )
          .replace(/\D/g, '')
          .trim();
        const mustValidateCode =
          !isBrindeOrder && (Boolean(body.validarCodigo) || providedCode.length > 0);
        const expectedPlain = String(pedido.codigoEntrega ?? '').trim();
        const hasExpectedCode =
          !isBrindeOrder && Boolean(expectedPlain || pedido.codigoEntregaHash);
        const codeMatches =
          providedCode.length === 4 &&
          ((expectedPlain && providedCode === expectedPlain) ||
            verifyDeliveryPinHash(pedido.id, providedCode, pedido.codigoEntregaHash));

        if (mustValidateCode && hasExpectedCode && !codeMatches) {
          throw new Error(DELIVERY_PIN_ERROR_MSG);
        }

        // Para brindes BTM: sem código de 4 dígitos, mas com foto obrigatória na porta do cliente
        if (isBrindeOrder && reqOriginPre === 'ENTREGADOR') {
          const rawDoorPhoto =
            typeof body.brindeFotoEntrega === 'string'
              ? body.brindeFotoEntrega.trim()
              : '';
          const validDoorPhoto =
            rawDoorPhoto.length > 30 &&
            rawDoorPhoto.length <= 290000 &&
            /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(rawDoorPhoto);
          if (!validDoorPhoto) {
            throw new Error(
              'Tire uma foto obrigatória na porta do cliente para confirmar a entrega do brinde.'
            );
          }
          patch.brindeFotoEntrega = rawDoorPhoto;
          patch.brindeFotoEntregaEm =
            typeof body.brindeFotoEntregaEm === 'string' && body.brindeFotoEntregaEm.trim()
              ? body.brindeFotoEntregaEm.trim()
              : nowIso();
          if (typeof body.lat === 'number' && Number.isFinite(body.lat)) {
            patch.brindeEntregaLat = body.lat;
          }
          if (typeof body.lng === 'number' && Number.isFinite(body.lng)) {
            patch.brindeEntregaLng = body.lng;
          }
        }

        // Se foi validado offline com o código real de 4 dígitos do cliente, o código
        // prova presencialmente a entrega mesmo com eventual deriva de GPS interno ou
        // atraso de sincronização quando o entregador volta para área com cobertura.
        const isOfflineVerifiedDelivery =
          !isBrindeOrder && Boolean(body.entregueOffline) && hasExpectedCode && codeMatches;
        const offlineTs =
          typeof body.entregueOfflineEm === 'string' && body.entregueOfflineEm.trim()
            ? body.entregueOfflineEm.trim()
            : nowIso();

        // Validação de coleta + GPS em tempo real (até 100m do cliente) quando o entregador finaliza online
        const reqOrigin = String(body.origem ?? '').toUpperCase();
        if (
          reqOrigin === 'ENTREGADOR' &&
          pedido.tipoEntrega !== 'RETIRADA' &&
          pedido.entregadorOrigem !== 'PROPRIO' &&
          !pedido.coletadoLojaEm &&
          !isOfflineVerifiedDelivery
        ) {
          throw new Error(
            'Confirme primeiro a retirada do pedido na loja antes de finalizar a entrega.'
          );
        }
        if (
          reqOrigin === 'ENTREGADOR' &&
          pedido.tipoEntrega !== 'RETIRADA' &&
          !isOfflineVerifiedDelivery &&
          isValidRouteCoord(pedido.destinoLat, pedido.destinoLng)
        ) {
          const driverLat =
            typeof body.lat === 'number' && Number.isFinite(body.lat)
              ? body.lat
              : null;
          const driverLng =
            typeof body.lng === 'number' && Number.isFinite(body.lng)
              ? body.lng
              : null;
          if (driverLat === null || driverLng === null || !isValidRouteCoord(driverLat, driverLng)) {
            throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
          }
          const distMeters =
            haversineKm(pedido.destinoLat, pedido.destinoLng, driverLat, driverLng) * 1000;
          if (distMeters > DRIVER_GPS_ACTION_RADIUS_METERS) {
            throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
          }
        }

        if (isOfflineVerifiedDelivery) {
          patch.coletadoLojaEm = pedido.coletadoLojaEm || offlineTs;
          patch.chegouClienteEm = pedido.chegouClienteEm || offlineTs;
        }
        patch.entregueEm = pedido.entregueEm || (isOfflineVerifiedDelivery ? offlineTs : nowIso());
        patch.clienteConfirmouRecebimento = Boolean(
          pedido.clienteConfirmouRecebimento
        );
        patch.confirmadoAutomaticamenteApp = Boolean(
          pedido.confirmadoAutomaticamenteApp
        );
        // Credita repasses para loja e entregador em transação (impede crédito duplicado)
        const pedidoRef = doc(db, 'pedidos', found.docId);
        const [lojaDoc, entDoc, allPedidosDeliver] = await Promise.all([
          findDocById<Loja>('lojas', pedido.lojaId),
          pedido.entregadorId
            ? findDocById<Entregador>('entregadores', pedido.entregadorId)
            : Promise.resolve(null),
          pedido.entregadorId
            ? listPedidosScoped('entregadorId', pedido.entregadorId, 100)
            : Promise.resolve([] as Pedido[]),
        ]);
        const hasOtherActiveAfterDeliver = pedido.entregadorId
          ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosDeliver).some(
              (o) => o.id !== pedido.id
            )
          : false;
        await runTransaction(db, async (tx) => {
          const pSnap = await tx.get(pedidoRef);
          const freshP = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
          if (
            freshP.status === 'CANCELADO' ||
            freshP.status === 'DEVOLVIDO' ||
            freshP.status === 'NAO_DEVOLVIDO'
          ) {
            throw new Error(
              `Este pedido já foi encerrado (${freshP.status}) e não pode ser marcado como entregue.`
            );
          }
          if (isLojaAction && isPedidoLockedByAppDriver(freshP)) {
            throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
          }
          const lojaRef = lojaDoc ? doc(db, 'lojas', lojaDoc.docId) : null;
          const entRef = entDoc ? doc(db, 'entregadores', entDoc.docId) : null;
          const [lSnap, eSnap] = await Promise.all([
            lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
            entRef ? tx.get(entRef) : Promise.resolve(null),
          ]);
          const txPedidoPatch: Record<string, unknown> = { ...patch };

          // Taxa de espera na loja (15 min grátis, R$ 0,40/min extra, máximo R$ 10,00)
          // Em rota múltipla (2º e 3º pedido da mesma loja), não cobra espera duplicada mesmo após reindexação de rotaOrdem.
          const isSecondaryBatchOrder = isSecondaryBatchPedido(freshP);
          const savedWaitCents = isSecondaryBatchOrder
            ? 0
            : Math.min(
                STORE_WAIT_FEE_MAX_CENTS,
                Math.max(0, toCents(freshP.taxaEsperaLoja))
              );
          const computedWait = isSecondaryBatchOrder
            ? { feeCents: 0, totalMinutes: 0 }
            : savedWaitCents > 0
            ? {
                feeCents: savedWaitCents,
                totalMinutes: Number(freshP.esperaLojaMinutos ?? 0),
              }
            : freshP.chegouLojaEm && freshP.coletadoLojaEm
            ? calculateStoreWaitFee(freshP.chegouLojaEm, freshP.coletadoLojaEm)
            : { feeCents: 0, totalMinutes: 0 };
          const waitFeeCents =
            !isSecondaryBatchOrder &&
            freshP.entregadorId &&
            freshP.entregadorOrigem !== 'PROPRIO'
              ? Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, computedWait.feeCents))
              : 0;
          if (isSecondaryBatchOrder) {
            txPedidoPatch.taxaEsperaLoja = '0.00';
            patch.taxaEsperaLoja = '0.00';
          } else if (waitFeeCents > 0) {
            txPedidoPatch.taxaEsperaLoja = fromCents(waitFeeCents).toFixed(2);
            txPedidoPatch.esperaLojaMinutos =
              freshP.esperaLojaMinutos ?? computedWait.totalMinutes;
            patch.taxaEsperaLoja = fromCents(waitFeeCents).toFixed(2);
            patch.esperaLojaMinutos =
              freshP.esperaLojaMinutos ?? computedWait.totalMinutes;
          }

          const cashCollectedCents = getPedidoCashDueCents(freshP);
          const isStoreDirectCash =
            cashCollectedCents > 0 &&
            (freshP.tipoEntrega === 'RETIRADA' ||
              freshP.entregadorOrigem === 'PROPRIO' ||
              !freshP.entregadorId);

          if (!freshP.pagoLoja && lojaRef && lSnap?.exists()) {
            const lData = lSnap.data() as Loja;
            const curLojaReceber = Math.max(0, toCents(lData.saldoReceber));
            const curLojaDevedor = Math.max(0, toCents(lData.saldoDevedor));
            const valorLojaCents = Math.max(0, toCents(freshP.valorLoja));
            // Loja recebeu dinheiro direto na retirada/balcão: desconta a taxa do saldoReceber primeiro;
            // se não houver saldo suficiente, o excedente fica em saldoDevedor e é abatido automaticamente no próximo pedido online.
            const netStoreDeltaCents = isStoreDirectCash
              ? valorLojaCents - cashCollectedCents - waitFeeCents
              : valorLojaCents - waitFeeCents;
            const settledStore = applySignedDeltaToReceberDevedor(
              curLojaReceber,
              curLojaDevedor,
              netStoreDeltaCents
            );
            const tsDeliverSettle = nowIso();
            tx.set(
              lojaRef,
              {
                saldoReceber: fromCents(settledStore.nextReceberCents).toFixed(2),
                saldoDevedor: fromCents(settledStore.nextDevedorCents).toFixed(2),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: tsDeliverSettle,
              },
              { merge: true }
            );
            txPedidoPatch.pagoLoja = true;
            patch.pagoLoja = true;
          }
          if (freshP.entregadorId && !freshP.pagoEntregador && entRef && eSnap?.exists()) {
            const eData = eSnap.data() as Entregador;
            const driverStillOnlineAfterDeliver =
              eData.status === 'RESERVA'
                ? 'RESERVA'
                : hasOtherActiveAfterDeliver
                ? 'EM_ROTA'
                : Boolean(eData.gpsAtivo) &&
                  (isOfflineVerifiedDelivery ||
                    isDriverHeartbeatFresh(
                      eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null
                    ))
                ? 'ONLINE'
                : 'OFFLINE';
            const driverGpsPatchAfterDeliver =
              driverStillOnlineAfterDeliver === 'OFFLINE'
                ? { gpsAtivo: false }
                : driverStillOnlineAfterDeliver === 'ONLINE'
                ? { gpsAtivo: true, gpsUpdatedAt: nowIso(), ultimaAtividadeEm: nowIso() }
                : {};
            const curEntReceber = Math.max(0, toCents(eData.saldoReceber));
            const curEntDevedor = Math.max(0, toCents(eData.saldoDevedor));
            const valorEntCents = Math.max(0, toCents(freshP.valorEntregador)) + waitFeeCents;
            const netDriverDeltaCents =
              cashCollectedCents > 0 && !isStoreDirectCash
                ? valorEntCents - cashCollectedCents
                : valorEntCents;
            const settledDriver = applySignedDeltaToReceberDevedor(
              curEntReceber,
              curEntDevedor,
              netDriverDeltaCents
            );
            tx.set(
              entRef,
              {
                status: driverStillOnlineAfterDeliver,
                ...driverGpsPatchAfterDeliver,
                saldoReceber: fromCents(settledDriver.nextReceberCents).toFixed(2),
                saldoDevedor: fromCents(settledDriver.nextDevedorCents).toFixed(2),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: nowIso(),
              },
              { merge: true }
            );
            txPedidoPatch.pagoEntregador = true;
            patch.pagoEntregador = true;
          } else if (freshP.entregadorId && entRef && eSnap?.exists()) {
            const eData = eSnap.data() as Entregador;
            const driverStillOnlineAfterDeliver =
              eData.status === 'RESERVA'
                ? 'RESERVA'
                : hasOtherActiveAfterDeliver
                ? 'EM_ROTA'
                : Boolean(eData.gpsAtivo) &&
                  (isOfflineVerifiedDelivery ||
                    isDriverHeartbeatFresh(
                      eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null
                    ))
                ? 'ONLINE'
                : 'OFFLINE';
            tx.set(
              entRef,
              {
                status: driverStillOnlineAfterDeliver,
                ...(driverStillOnlineAfterDeliver === 'OFFLINE'
                  ? { gpsAtivo: false }
                  : driverStillOnlineAfterDeliver === 'ONLINE'
                  ? { gpsAtivo: true, gpsUpdatedAt: nowIso(), ultimaAtividadeEm: nowIso() }
                  : {}),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: nowIso(),
              },
              { merge: true }
            );
          }
          tx.set(pedidoRef, txPedidoPatch, { merge: true });
        });

        // Em rota múltipla (2 ou 3 pedidos), reindexa as paradas restantes para manter 1/2, 2/2 sempre corretas
        if (pedido.entregadorId && hasOtherActiveAfterDeliver) {
          const remainingBatch = getDriverActiveBatchOrders(
            pedido.entregadorId,
            allPedidosDeliver
          ).filter((o) => o.id !== pedido.id);
          const reorderedRemaining = orderBatchDeliveriesByProximity(
            remainingBatch,
            lojaDoc?.data ?? null
          );
          const tsReindex = nowIso();
          await Promise.all(
            reorderedRemaining.map(async (stop) => {
              const remDoc = await findDocById<Pedido>('pedidos', stop.pedido.id);
              if (!remDoc) return;
              await putDoc('pedidos', remDoc.docId, {
                rotaOrdem: stop.stopNumber,
                rotaTotalPedidos: reorderedRemaining.length,
                updatedAt: tsReindex,
              }).catch(() => {});
            })
          );
        }

        const updatedPedido = { ...pedido, ...patch } as Pedido;
        if (!updatedPedido.isBrindeBtm && isPedidoConfirmedPaid(updatedPedido)) {
          await ensurePedidoCaixaEntradaFirestore(updatedPedido).catch(() => false);
        }
        return updatedPedido as T;
      }
      await putDoc('pedidos', found.docId, patch);
      const updatedPedido = { ...pedido, ...patch } as Pedido;
      if (!updatedPedido.isBrindeBtm && isPedidoConfirmedPaid(updatedPedido)) {
        await ensurePedidoCaixaEntradaFirestore(updatedPedido).catch(() => false);
      }
      return updatedPedido as T;
    }

    if (action === 'chamar-entregador' && method === 'POST') {
      const callerCall = await resolveCallerAuthContext();
      const ownsStoreForCall =
        callerCall.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerCall.colaboradorLojaId === Number(pedido.lojaId);
      if (!callerCall.authenticated || (!callerCall.isAdm && !ownsStoreForCall)) {
        throw new Error('Acesso negado: apenas a loja titular ou o ADM pode chamar entregador.');
      }
      if (
        !callerCall.isAdm &&
        !callerCall.ownedLojaIds.has(Number(pedido.lojaId)) &&
        callerCall.colaboradorLojaId === Number(pedido.lojaId)
      ) {
        assertColabPerm(
          callerCall,
          'gerenciarPedidos',
          'Você não tem permissão para gerenciar pedidos.'
        );
      }
      if (!callerCall.isAdm && isPedidoLockedByAppDriver(pedido)) {
        throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
      }
      if (pedido.status === 'AGUARDANDO_CONFIRMACAO' || !isPedidoConfirmedPaid(pedido)) {
        throw new Error(
          'Pagamento ainda não confirmado pelo cliente. Não é possível chamar entregador para este pedido.'
        );
      }
      const [entregadores, loja, cfgs, allPedidosCall] = await Promise.all([
        listCollection<Entregador>('entregadores', 200),
        findDocById<Loja>('lojas', pedido.lojaId),
        getConfiguracoesFirestore(),
        callerCall.isAdm
          ? listCollection<Pedido>('pedidos', 500)
          : listPedidosScoped('lojaId', pedido.lojaId, 200),
      ]);
      const platformRules = parseGfoodPlatformRules(cfgs);
      const avail = getProximityDispatchQueue(
        pedido,
        loja?.data,
        entregadores,
        platformRules,
        allPedidosCall
      );
      const nextDriverId = body.entregadorId
        ? Number(body.entregadorId)
        : avail[0]?.entregador.id ?? null;
      const patch = {
        status: 'AGUARDANDO_ENTREGADOR' as const,
        entregadorOrigem: 'APP' as const,
        disponivelEntregadorApp: pedido.tipoEntrega === 'ENTREGA' && !pedido.entregadorId,
        chamadaEntregadorId: nextDriverId,
        chamadaIniciadaEm: nowIso(),
        updatedAt: nowIso(),
      };
      await putDoc('pedidos', found.docId, patch);
      return { ...pedido, ...patch } as T;
    }

    if (
      (action === 'expirar-chamada' ||
        action === 'recusar' ||
        action === 'timeout-aceite') &&
      method === 'POST'
    ) {
      const callerDisp = await resolveCallerAuthContext();
      const driverId = Number(body.entregadorId ?? pedido.chamadaEntregadorId ?? 0);
      const ownsLojaDisp =
        callerDisp.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerDisp.colaboradorLojaId === Number(pedido.lojaId);
      const ownsDriverDisp =
        (driverId > 0 && callerDisp.ownedEntregadorIds.has(driverId)) ||
        (pedido.chamadaEntregadorId != null &&
          callerDisp.ownedEntregadorIds.has(Number(pedido.chamadaEntregadorId)));
      if (action === 'expirar-chamada') {
        if (!callerDisp.authenticated || (!callerDisp.isAdm && !ownsLojaDisp)) {
          throw new Error('Acesso negado: apenas a loja do pedido ou ADM pode expirar a chamada.');
        }
        if (
          !callerDisp.isAdm &&
          !callerDisp.ownedLojaIds.has(Number(pedido.lojaId)) &&
          callerDisp.colaboradorLojaId === Number(pedido.lojaId)
        ) {
          assertColabPerm(
            callerDisp,
            'gerenciarPedidos',
            'Você não tem permissão para gerenciar pedidos.'
          );
        }
        if (isPedidoLockedByAppDriver(pedido)) {
          throw new Error(LOJA_LOCKED_BY_DRIVER_ERROR);
        }
      } else {
        if (!callerDisp.authenticated || (!callerDisp.isAdm && !ownsLojaDisp && !ownsDriverDisp)) {
          throw new Error('Acesso negado: você não tem permissão para recusar esta chamada.');
        }
        if (
          !callerDisp.isAdm &&
          !ownsDriverDisp &&
          !callerDisp.ownedLojaIds.has(Number(pedido.lojaId)) &&
          callerDisp.colaboradorLojaId === Number(pedido.lojaId)
        ) {
          assertColabPerm(
            callerDisp,
            'gerenciarPedidos',
            'Você não tem permissão para gerenciar pedidos.'
          );
        }
      }
      const recusados =
        action === 'expirar-chamada'
          ? []
          : driverId
          ? Array.from(new Set([...(pedido.recusadoPorIds || []), driverId]))
          : pedido.recusadoPorIds || [];

      const [entregadores, loja, cfgs, allPedidosNext] = await Promise.all([
        listCollection<Entregador>('entregadores', 200),
        findDocById<Loja>('lojas', pedido.lojaId),
        getConfiguracoesFirestore(),
        callerDisp.isAdm
          ? listCollection<Pedido>('pedidos', 500)
          : ownsLojaDisp
          ? listPedidosScoped('lojaId', pedido.lojaId, 200)
          : listPedidosScoped('status', 'AGUARDANDO_ENTREGADOR', 200),
      ]);
      const platformRules = parseGfoodPlatformRules(cfgs);
      const nextQueue = getProximityDispatchQueue(
        { ...pedido, recusadoPorIds: recusados },
        loja?.data,
        entregadores,
        platformRules,
        allPedidosNext
      );
      const nextDriver = nextQueue[0]?.entregador ?? null;
      const shouldRevertToPronto =
        pedido.status === 'AGUARDANDO_ENTREGADOR' && !pedido.entregadorId && !nextDriver;
      const nowStamp = nowIso();
      const proximaTentativaEm =
        action !== 'expirar-chamada' && !nextDriver && recusados.length > 0
          ? new Date(Date.now() + 60 * 1000).toISOString()
          : null;

      const patch = {
        ...(shouldRevertToPronto ? { status: 'PRONTO' as const } : {}),
        disponivelEntregadorApp:
          pedido.tipoEntrega === 'ENTREGA' &&
          pedido.entregadorOrigem !== 'PROPRIO' &&
          !pedido.entregadorId,
        recusadoPorIds: recusados,
        chamadaEntregadorId: nextDriver ? nextDriver.id : null,
        chamadaIniciadaEm: nextDriver ? nowStamp : null,
        proximaTentativaEm,
        updatedAt: nowStamp,
      };
      await putDoc('pedidos', found.docId, patch);
      return { ...pedido, ...patch } as T;
    }

    if (action === 'reconvocar-entregador' && method === 'POST') {
      const callerRetry = await resolveCallerAuthContext();
      const requestedDriverId = Number(body.entregadorId ?? 0);
      const ownsRequested =
        requestedDriverId > 0 && callerRetry.ownedEntregadorIds.has(requestedDriverId);
      if (
        !callerRetry.authenticated ||
        (!callerRetry.isAdm && !ownsRequested && callerRetry.ownedEntregadorIds.size === 0)
      ) {
        throw new Error('Acesso negado para reconvocar entregador.');
      }
      if (
        pedido.entregadorId !== null ||
        (pedido.status !== 'PRONTO' && pedido.status !== 'AGUARDANDO_ENTREGADOR')
      ) {
        return pedido as T;
      }

      const retrySourceIso = pedido.proximaTentativaEm ?? null;
      const retryTargetMs = retrySourceIso
        ? new Date(retrySourceIso).getTime()
        : new Date(pedido.updatedAt ?? pedido.createdAt).getTime() + 60 * 1000;
      if (Number.isFinite(retryTargetMs) && Date.now() + 1500 < retryTargetMs) {
        return pedido as T;
      }

      const [entregadores, loja, cfgs, allPedidosRetry] = await Promise.all([
        listCollection<Entregador>('entregadores', 200),
        findDocById<Loja>('lojas', pedido.lojaId),
        getConfiguracoesFirestore(),
        callerRetry.isAdm
          ? listCollection<Pedido>('pedidos', 500)
          : listPedidosScoped('status', 'AGUARDANDO_ENTREGADOR', 200),
      ]);
      const platformRules = parseGfoodPlatformRules(cfgs);
      const otherAvail = getProximityDispatchQueue(
        pedido,
        loja?.data,
        entregadores,
        platformRules,
        allPedidosRetry
      );
      if (otherAvail.length > 0) {
        const nowStamp = nowIso();
        const patch = {
          chamadaEntregadorId: otherAvail[0].entregador.id,
          chamadaIniciadaEm: nowStamp,
          proximaTentativaEm: null,
          updatedAt: nowStamp,
        };
        await putDoc('pedidos', found.docId, patch);
        return { ...pedido, ...patch } as T;
      }

      const freshQueue = getProximityDispatchQueue(
        { ...pedido, recusadoPorIds: [] },
        loja?.data,
        entregadores,
        platformRules,
        allPedidosRetry
      );
      const targetDriverId =
        freshQueue[0]?.entregador.id ?? (requestedDriverId > 0 ? requestedDriverId : null);
      const nowStamp = nowIso();
      const patch = {
        recusadoPorIds: [] as number[],
        chamadaEntregadorId: targetDriverId,
        chamadaIniciadaEm: targetDriverId ? nowStamp : null,
        proximaTentativaEm: null,
        updatedAt: nowStamp,
      };
      await putDoc('pedidos', found.docId, patch);
      return { ...pedido, ...patch } as T;
    }

    if (action === 'coletado' && method === 'POST') {
      const callerCol = await resolveCallerAuthContext();
      const ownsAssigned =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerCol.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (!callerCol.authenticated || (!callerCol.isAdm && !ownsAssigned)) {
        throw new Error('Acesso negado: apenas o entregador designado pode confirmar a coleta.');
      }
      if (pedido.status === 'AGUARDANDO_CONFIRMACAO' || !isPedidoConfirmedPaid(pedido)) {
        throw new Error(
          'Pagamento ainda não confirmado pelo cliente. Não é possível coletar este pedido.'
        );
      }
      if (pedido.status !== 'EM_ENTREGA') {
        throw new Error(`Pedido em status ${pedido.status} não pode ser coletado.`);
      }
      const coletadoTs = nowIso();
      const effectiveColetadoTs = pedido.coletadoLojaEm || coletadoTs;
      const isSecondaryBatchPickup = isSecondaryBatchPedido(pedido);
      const shouldComputeWait =
        !isSecondaryBatchPickup &&
        Boolean(pedido.chegouLojaEm) &&
        (!pedido.coletadoLojaEm || pedido.taxaEsperaLoja == null);
      const waitCalc = shouldComputeWait && pedido.chegouLojaEm
        ? calculateStoreWaitFee(pedido.chegouLojaEm, effectiveColetadoTs)
        : null;
      const patch = {
        status: 'EM_ENTREGA' as const,
        coletadoLojaEm: effectiveColetadoTs,
        ...(isSecondaryBatchPickup
          ? { taxaEsperaLoja: '0.00' }
          : waitCalc
          ? {
              esperaLojaMinutos: waitCalc.totalMinutes,
              taxaEsperaLoja: waitCalc.feeStr,
            }
          : {}),
        updatedAt: coletadoTs,
      };
      await putDoc('pedidos', found.docId, patch);
      const updatedColPedido = { ...pedido, ...patch } as Pedido;
      return (
        callerCol.isAdm
          ? updatedColPedido
          : sanitizePedidoForDriver(updatedColPedido)
      ) as T;
    }

    if (action === 'cheguei-loja' && method === 'POST') {
      const callerArr = await resolveCallerAuthContext();
      const ownsAssigned =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerArr.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (!callerArr.authenticated || (!callerArr.isAdm && !ownsAssigned)) {
        throw new Error('Acesso negado: apenas o entregador designado pode informar chegada na loja.');
      }
      if (pedido.status !== 'EM_ENTREGA') {
        throw new Error('O pedido precisa estar ativo com entregador para informar chegada na loja.');
      }
      if (!isPedidoConfirmedPaid(pedido)) {
        throw new Error('Pagamento ainda não confirmado pelo cliente.');
      }
      const lojaDoc = await findDocById<Loja>('lojas', pedido.lojaId);
      const lojaData = lojaDoc?.data;
      let distMeters: number | null = null;
      if (lojaData && isValidRouteCoord(lojaData.lat, lojaData.lng)) {
        const dLat =
          typeof body.lat === 'number' && Number.isFinite(body.lat) ? body.lat : null;
        const dLng =
          typeof body.lng === 'number' && Number.isFinite(body.lng) ? body.lng : null;
        if (dLat === null || dLng === null || !isValidRouteCoord(dLat, dLng)) {
          throw new Error(DRIVER_GPS_STORE_BLOCKED_MSG);
        }
        distMeters = Math.round(haversineKm(lojaData.lat, lojaData.lng, dLat, dLng) * 1000);
        if (distMeters > DRIVER_GPS_ACTION_RADIUS_METERS) {
          throw new Error(DRIVER_GPS_STORE_BLOCKED_MSG);
        }
      }
      const tsArr = nowIso();
      const chegouLojaEm = pedido.chegouLojaEm || tsArr;
      await putDoc('pedidos', found.docId, {
        chegouLojaEm,
        updatedAt: tsArr,
      });
      // Sincroniza chegada na loja em outros pedidos do mesmo lote (mesmo entregador + mesma loja)
      if (pedido.entregadorId) {
        const allPedidosArr = await listPedidosScoped('entregadorId', pedido.entregadorId, 100);
        const siblingOrders = getDriverActiveBatchOrders(
          pedido.entregadorId,
          allPedidosArr
        ).filter(
          (o) =>
            o.id !== pedido.id &&
            o.lojaId === pedido.lojaId &&
            !o.coletadoLojaEm &&
            !o.chegouLojaEm
        );
        if (siblingOrders.length > 0) {
          await Promise.all(
            siblingOrders.map(async (sib) => {
              const sibDoc = await findDocById<Pedido>('pedidos', sib.id);
              if (sibDoc) {
                await putDoc('pedidos', sibDoc.docId, {
                  chegouLojaEm,
                  updatedAt: tsArr,
                }).catch(() => {});
              }
            })
          );
        }
      }
      return {
        ok: true,
        arrived: true,
        chegou: true,
        pedidoId: pedido.id,
        clienteNome: pedido.clienteNome,
        lojaNome: lojaData?.nome ?? '',
        distanciaMetros: distMeters,
        chegouLojaEm,
      } as T;
    }

    if (action === 'chegou-cliente' && method === 'POST') {
      const callerCli = await resolveCallerAuthContext();
      const ownsAssigned =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerCli.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (!callerCli.authenticated || (!callerCli.isAdm && !ownsAssigned)) {
        throw new Error('Acesso negado: apenas o entregador designado pode informar chegada no cliente.');
      }
      if (pedido.status !== 'EM_ENTREGA') {
        throw new Error('O pedido precisa estar em entrega para informar chegada no cliente.');
      }
      if (!pedido.coletadoLojaEm) {
        throw new Error('Confirme primeiro a retirada do pedido na loja antes de informar chegada no cliente.');
      }
      if (!isPedidoConfirmedPaid(pedido)) {
        throw new Error('Pagamento ainda não confirmado pelo cliente.');
      }
      if (isValidRouteCoord(pedido.destinoLat, pedido.destinoLng)) {
        const dLat =
          typeof body.lat === 'number' && Number.isFinite(body.lat) ? body.lat : null;
        const dLng =
          typeof body.lng === 'number' && Number.isFinite(body.lng) ? body.lng : null;
        if (dLat === null || dLng === null || !isValidRouteCoord(dLat, dLng)) {
          throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
        }
        const distMeters = Math.round(
          haversineKm(pedido.destinoLat, pedido.destinoLng, dLat, dLng) * 1000
        );
        if (distMeters > DRIVER_GPS_ACTION_RADIUS_METERS) {
          throw new Error(DRIVER_GPS_CUSTOMER_BLOCKED_MSG);
        }
      }
      await putDoc('pedidos', found.docId, {
        chegouClienteEm: pedido.chegouClienteEm || nowIso(),
        updatedAt: nowIso(),
      });
      return { ok: true } as T;
    }

    if (action === 'iniciar-devolucao' && method === 'POST') {
      const callerDev = await resolveCallerAuthContext();
      const ownsAssigned =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerDev.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (!callerDev.authenticated || (!callerDev.isAdm && !ownsAssigned)) {
        throw new Error('Acesso negado: apenas o entregador designado pode iniciar devolução.');
      }
      if (pedido.status !== 'EM_ENTREGA' || !pedido.coletadoLojaEm) {
        throw new Error('O pedido precisa ter sido retirado na loja antes de iniciar uma devolução.');
      }
      if (!pedido.chegouClienteEm) {
        throw new Error('Informe primeiro a chegada no endereço do cliente antes de iniciar a devolução.');
      }
      await putDoc('pedidos', found.docId, {
        devolucaoStatus: 'AGUARDANDO_DEVOLUCAO',
        devolucaoIniciadaEm: nowIso(),
        updatedAt: nowIso(),
      });
      return { ok: true } as T;
    }

    if (action === 'gerar-codigo-devolucao' && method === 'POST') {
      const callerGenDev = await resolveCallerAuthContext();
      const ownsStoreGenDev =
        callerGenDev.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerGenDev.colaboradorLojaId === Number(pedido.lojaId);
      if (!callerGenDev.authenticated || (!callerGenDev.isAdm && !ownsStoreGenDev)) {
        throw new Error('Acesso negado: apenas a loja titular ou o ADM pode gerar o código de devolução.');
      }
      if (
        !callerGenDev.isAdm &&
        !callerGenDev.ownedLojaIds.has(Number(pedido.lojaId)) &&
        callerGenDev.colaboradorLojaId === Number(pedido.lojaId)
      ) {
        assertColabPerm(
          callerGenDev,
          'gerenciarPedidos',
          'Você não tem permissão para gerenciar pedidos.'
        );
      }
      const code = String(Math.floor(1000 + Math.random() * 9000));
      await putDoc('pedidos', found.docId, {
        codigoDevolucaoLoja: code,
        updatedAt: nowIso(),
      });
      return { ok: true, codigoDevolucaoLoja: code } as T;
    }

    if (
      (action === 'devolver-com-codigo' || action === 'resolver-devolucao') &&
      method === 'POST'
    ) {
      const callerDevRes = await resolveCallerAuthContext();
      const ownsStoreDev =
        callerDevRes.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerDevRes.colaboradorLojaId === Number(pedido.lojaId);
      const ownsDriverDev =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerDevRes.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (action === 'resolver-devolucao') {
        if (!callerDevRes.authenticated || (!callerDevRes.isAdm && !ownsStoreDev)) {
          throw new Error('Acesso negado: apenas a loja titular ou o ADM pode resolver devolução.');
        }
        if (
          !callerDevRes.isAdm &&
          !callerDevRes.ownedLojaIds.has(Number(pedido.lojaId)) &&
          callerDevRes.colaboradorLojaId === Number(pedido.lojaId)
        ) {
          assertColabPerm(
            callerDevRes,
            'gerenciarPedidos',
            'Você não tem permissão para gerenciar pedidos.'
          );
        }
      } else if (
        !callerDevRes.authenticated ||
        (!callerDevRes.isAdm && !ownsStoreDev && !ownsDriverDev)
      ) {
        throw new Error('Acesso negado: você não tem permissão para confirmar esta devolução.');
      } else if (
        !callerDevRes.isAdm &&
        !ownsDriverDev &&
        !callerDevRes.ownedLojaIds.has(Number(pedido.lojaId)) &&
        callerDevRes.colaboradorLojaId === Number(pedido.lojaId)
      ) {
        assertColabPerm(
          callerDevRes,
          'gerenciarPedidos',
          'Você não tem permissão para gerenciar pedidos.'
        );
      }
      if (
        action === 'devolver-com-codigo' &&
        pedido.codigoDevolucaoLoja &&
        String(body.codigo ?? '').trim() !== String(pedido.codigoDevolucaoLoja).trim()
      ) {
        throw new Error('Código de devolução da loja incorreto.');
      }
      const rawOutcome = String(
        body.resultado ?? body.status ?? 'DEVOLVIDO'
      ).trim().toUpperCase();
      const nextStatus =
        rawOutcome === 'NAO_DEVOLVIDO' ? 'NAO_DEVOLVIDO' : 'DEVOLVIDO';
      const ts = nowIso();
      const pedidoRef = doc(db, 'pedidos', found.docId);
      const [entDoc, allPedidosDev] = await Promise.all([
        pedido.entregadorId
          ? findDocById<Entregador>('entregadores', pedido.entregadorId)
          : Promise.resolve(null),
        pedido.entregadorId
          ? listPedidosScoped('entregadorId', pedido.entregadorId, 100)
          : Promise.resolve([] as Pedido[]),
      ]);
      const hasOtherActiveAfterDev = pedido.entregadorId
        ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosDev).some(
            (o) => o.id !== pedido.id
          )
        : false;
      const entRef = entDoc ? doc(db, 'entregadores', entDoc.docId) : null;

      await runTransaction(db, async (tx) => {
        const [pSnap, eSnap] = await Promise.all([
          tx.get(pedidoRef),
          entRef ? tx.get(entRef) : Promise.resolve(null),
        ]);
        const freshP = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
        if (freshP.status !== 'EM_ENTREGA') {
          throw new Error(`Este pedido já foi encerrado (${freshP.status}) e não pode ser devolvido.`);
        }
        if (!freshP.coletadoLojaEm) {
          throw new Error('O pedido ainda não foi retirado na loja — devolução indisponível.');
        }
        const baseDriverCents = Math.max(0, toCents(freshP.valorEntregador));
        const txPedidoPatch: Record<string, unknown> = {
          status: nextStatus,
          devolucaoStatus: nextStatus,
          devolucaoResolvidaEm: ts,
          disponivelEntregadorApp: false,
          updatedAt: ts,
        };

        if (nextStatus === 'DEVOLVIDO') {
          // Regra BTM: devolução confirmada na loja paga 75% do repasse do entregador (sem duplicar)
          const payout75Cents = Math.round(baseDriverCents * 0.75);
          txPedidoPatch.valorLoja = '0.00';
          txPedidoPatch.valorApp = '0.00';
          txPedidoPatch.valorEntregador = fromCents(payout75Cents).toFixed(2);
          if (freshP.entregadorId && entRef && eSnap?.exists()) {
            const eDataDev = eSnap.data() as Entregador;
            const resolvedDevStatus =
              eDataDev.status === 'RESERVA'
                ? 'RESERVA'
                : hasOtherActiveAfterDev
                ? 'EM_ROTA'
                : Boolean(eDataDev.gpsAtivo) &&
                  isDriverHeartbeatFresh(
                    eDataDev.gpsUpdatedAt ?? eDataDev.ultimaAtividadeEm ?? null
                  )
                ? 'ONLINE'
                : 'OFFLINE';
            const devGpsPatch =
              resolvedDevStatus === 'OFFLINE' ? { gpsAtivo: false } : {};
            const curEntReceber = Math.max(0, toCents(eDataDev.saldoReceber));
            const curEntDevedor = Math.max(0, toCents(eDataDev.saldoDevedor));
            if (!freshP.pagoEntregador && payout75Cents > 0) {
              const settledReturnDriver = applySignedDeltaToReceberDevedor(
                curEntReceber,
                curEntDevedor,
                payout75Cents
              );
              tx.set(
                entRef,
                {
                  status: resolvedDevStatus,
                  ...devGpsPatch,
                  saldoReceber: fromCents(settledReturnDriver.nextReceberCents).toFixed(2),
                  saldoDevedor: fromCents(settledReturnDriver.nextDevedorCents).toFixed(2),
                  ultimoPedidoLiquidadoId: pedido.id,
                  updatedAt: ts,
                },
                { merge: true }
              );
              txPedidoPatch.pagoEntregador = true;
            } else {
              tx.set(
                entRef,
                {
                  status: resolvedDevStatus,
                  ...devGpsPatch,
                  ultimoPedidoLiquidadoId: pedido.id,
                  updatedAt: ts,
                },
                { merge: true }
              );
            }
          }
        } else {
          // NAO_DEVOLVIDO: entregador não recebe pela corrida e fica livre (se não houver outra parada ativa)
          txPedidoPatch.valorEntregador = '0.00';
          txPedidoPatch.pagoEntregador = false;
          if (freshP.entregadorId && entRef && eSnap?.exists()) {
            const eDataDev = eSnap.data() as Entregador;
            const resolvedDevStatus =
              eDataDev.status === 'RESERVA'
                ? 'RESERVA'
                : hasOtherActiveAfterDev
                ? 'EM_ROTA'
                : Boolean(eDataDev.gpsAtivo) &&
                  isDriverHeartbeatFresh(
                    eDataDev.gpsUpdatedAt ?? eDataDev.ultimaAtividadeEm ?? null
                  )
                ? 'ONLINE'
                : 'OFFLINE';
            tx.set(
              entRef,
              {
                status: resolvedDevStatus,
                ...(resolvedDevStatus === 'OFFLINE' ? { gpsAtivo: false } : {}),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: ts,
              },
              { merge: true }
            );
          }
        }

        tx.set(pedidoRef, txPedidoPatch, { merge: true });
      });

      if (pedido.isBrindeBtm) {
        const isReturned = nextStatus === 'DEVOLVIDO';
        const custoStr = String(
          pedido.brindeCustoBtm ||
            fromCents(toCents(pedido.subtotal) + toCents(pedido.taxaEntrega)).toFixed(2)
        );
        const custoBr = custoStr.replace('.', ',');
        const reasonDesc = isReturned
          ? `Cliente ausente: o brinde #${pedido.id} (${pedido.clienteNome}) voltou à loja. O custo de R$ ${custoBr} saiu do total de brindes do mês e não houve cobrança ao cliente.`
          : `O brinde #${pedido.id} (${pedido.clienteNome}) foi encerrado como não devolvido. O custo de R$ ${custoBr} saiu do total de brindes do mês.`;
        await Promise.all([
          createSystemNotificacao({
            portal: 'ADM',
            targetId: null,
            titulo: isReturned
              ? `Brinde #${pedido.id} devolvido`
              : `Brinde #${pedido.id} não devolvido`,
            mensagem: reasonDesc,
          }).catch(() => {}),
          appendRegistro(
            isReturned ? 'BRINDE_DEVOLVIDO' : 'BRINDE_NAO_DEVOLVIDO',
            reasonDesc,
            custoStr
          ).catch(() => {}),
        ]);
      }

      return { ok: true } as T;
    }

    if (action === 'solicitar-troca-veiculo' && method === 'POST') {
      const callerSwap = await resolveCallerAuthContext();
      const ownsAssignedSwap =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerSwap.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (!callerSwap.authenticated || (!callerSwap.isAdm && !ownsAssignedSwap)) {
        throw new Error('Acesso negado: apenas o entregador designado pode solicitar troca de veículo.');
      }
      if (pedido.status !== 'EM_ENTREGA') {
        throw new Error('Troca de veículo só pode ser solicitada para pedidos em andamento.');
      }
      await putDoc('pedidos', found.docId, {
        trocaVeiculoStatus: 'PENDENTE',
        trocaVeiculoMotivo: String(body.motivo ?? '').slice(0, 300),
        trocaVeiculoSolicitadaEm: nowIso(),
        trocaVeiculoEntregadorId: pedido.entregadorId,
        updatedAt: nowIso(),
      });
      return { ok: true } as T;
    }

    if (action === 'incidente-barro' && method === 'POST') {
      const callerMud = await resolveCallerAuthContext();
      const ownsAssignedMud =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerMud.ownedEntregadorIds.has(Number(pedido.entregadorId));
      if (!callerMud.authenticated || (!callerMud.isAdm && !ownsAssignedMud)) {
        throw new Error('Acesso negado: apenas o entregador designado pode registrar este incidente.');
      }
      await putDoc('pedidos', found.docId, { updatedAt: nowIso() });
      return { ok: true, mensagem: 'Incidente registrado no Firestore.' } as T;
    }

    if (action === 'receber-avaliar-gorjeta' && method === 'POST') {
      const callerTip = await resolveCallerAuthContext();
      const ownsTipPedido =
        pedido.clienteId !== null &&
        pedido.clienteId !== undefined &&
        callerTip.ownedClienteIds.has(Number(pedido.clienteId));
      if (!callerTip.authenticated || (!callerTip.isAdm && !ownsTipPedido)) {
        throw new Error(
          'Acesso negado: apenas o cliente titular do pedido pode avaliar e enviar gorjeta.'
        );
      }
      const isRetirada = pedido.tipoEntrega === 'RETIRADA';
      const rawStore = body.avaliacaoLoja;
      const storeStars =
        rawStore !== undefined && rawStore !== null
          ? Math.round(Number(rawStore))
          : pedido.avaliacaoLoja ?? null;
      if (storeStars === null || !Number.isFinite(storeStars) || storeStars < 1 || storeStars > 5) {
        throw new Error('Dê de 1 a 5 estrelas para a loja para concluir a avaliação.');
      }

      const rawDriver = body.avaliacaoEntregador ?? body.avaliacao;
      let driverStars: number | null = isRetirada
        ? null
        : pedido.avaliacaoEntregador ?? null;
      if (!isRetirada) {
        if (rawDriver !== undefined && rawDriver !== null) {
          const n = Math.round(Number(rawDriver));
          if (!Number.isFinite(n) || n < 1 || n > 5) {
            throw new Error('Dê de 1 a 5 estrelas para o entregador.');
          }
          driverStars = n;
        } else if (driverStars === null || driverStars < 1) {
          throw new Error('Dê de 1 a 5 estrelas para o entregador.');
        }
      }

      const rawTip = Number(String(body.gorjetaValor ?? body.gorjeta ?? 0).replace(',', '.'));
      const tipCents =
        !isRetirada && Number.isFinite(rawTip) && rawTip > 0 ? toCents(rawTip) : 0;
      const gorjetaForma = String(body.gorjetaForma ?? '').trim().toUpperCase();

      if (tipCents > 0) {
        if (!pedido.entregadorId) {
          throw new Error('Este pedido não possui entregador vinculado para receber gorjeta.');
        }
        // Trava de segurança: gorjeta só pode ser enviada se houver débito real do Saldo da Carteira BTM
        // (nunca credita o entregador de graça sem cobrar do cliente!).
        if (gorjetaForma !== 'SALDO') {
          throw new Error(
            'A gorjeta é descontada do seu Saldo da Carteira BTM. Adicione saldo via Pix ou Cartão na carteira para enviar gorjeta.'
          );
        }
      }

      const targetClienteIdForTip = callerTip.isAdm
        ? body.clienteId ?? pedido.clienteId
        : pedido.clienteId;
      const [cliFound, entFound] = await Promise.all([
        tipCents > 0
          ? resolveClienteDocForSaldo(targetClienteIdForTip)
          : Promise.resolve(null),
        tipCents > 0 && pedido.entregadorId
          ? findDocById<Entregador>('entregadores', pedido.entregadorId)
          : Promise.resolve(null),
      ]);

      if (tipCents > 0 && !cliFound) {
        throw new Error('Cliente não identificado para descontar gorjeta do saldo.');
      }

      const pedidoRef = doc(db, 'pedidos', found.docId);
      const tipLockRef = doc(db, 'transacoesSaldo', `gorjeta_${pedido.id}`);
      const cliRef = cliFound ? doc(db, 'clientes', cliFound.docId) : null;
      const resolvedUserUid = String(
        cliFound?.data.uid ||
          cliFound?.data.authUid ||
          auth.currentUser?.uid ||
          ''
      ).trim();
      const userRef = resolvedUserUid ? doc(db, 'users', resolvedUserUid) : null;
      const entRef = entFound ? doc(db, 'entregadores', entFound.docId) : null;
      const ts = nowIso();

      const txResult = await runTransaction(db, async (tx) => {
        const [pSnap, lockSnap, cliSnap, entSnap] = await Promise.all([
          tx.get(pedidoRef),
          tx.get(tipLockRef),
          cliRef ? tx.get(cliRef) : Promise.resolve(null),
          entRef ? tx.get(entRef) : Promise.resolve(null),
        ]);

        if (!pSnap.exists()) {
          throw new Error('Pedido não encontrado.');
        }
        const freshP = pSnap.data() as Pedido;
        const prevTipCents = Math.max(0, toCents(freshP.gorjetaEntregador));

        if (tipCents > 0 && (lockSnap.exists() || freshP.gorjetaPaga || prevTipCents > 0)) {
          throw new Error(
            'A gorjeta deste pedido já foi registrada e descontada. Não é possível descontar novamente.'
          );
        }

        let saldoAntesNum: number | undefined;
        let saldoDepoisNum: number | undefined;

        if (tipCents > 0) {
          if (!cliRef || !cliSnap?.exists()) {
            throw new Error('Conta de cliente não encontrada para descontar a gorjeta.');
          }
          const saldoAntesCents = readSaldoCentsFromClienteDoc(
            cliSnap.data() as Partial<Cliente & { saldoBTM?: number | string }>
          );
          if (saldoAntesCents < tipCents) {
            throw new Error(
              `Saldo insuficiente na carteira (disponível: R$ ${fromCents(saldoAntesCents)
                .toFixed(2)
                .replace('.', ',')}). Adicione saldo via Pix ou Cartão para deixar gorjeta.`
            );
          }

          const saldoDepoisCents = saldoAntesCents - tipCents;
          saldoAntesNum = fromCents(saldoAntesCents);
          saldoDepoisNum = fromCents(saldoDepoisCents);
          const saldoDepoisStr = saldoDepoisNum.toFixed(2);
          const tipNum = fromCents(tipCents);
          const tipBr = tipNum.toFixed(2).replace('.', ',');
          const saldoDepoisBr = saldoDepoisStr.replace('.', ',');

          // 1. Debita saldo do cliente em `clientes/{docId}` e `users/{uid}`
          tx.set(
            cliRef,
            {
              saldoCreditos: saldoDepoisStr,
              saldoBTM: saldoDepoisNum,
              updatedAt: ts,
            },
            { merge: true }
          );
          if (userRef) {
            tx.set(
              userRef,
              {
                saldoCreditos: saldoDepoisStr,
                saldoBTM: saldoDepoisNum,
                updatedAt: ts,
              },
              { merge: true }
            );
          }

          // 2. Credita 100% da gorjeta no saldoReceber do entregador
          if (entRef && entSnap?.exists()) {
            const curEntCents = Math.max(
              0,
              toCents((entSnap.data() as Entregador).saldoReceber)
            );
            tx.set(
              entRef,
              {
                saldoReceber: fromCents(curEntCents + tipCents).toFixed(2),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: ts,
              },
              { merge: true }
            );
          }

          // 3. Registra no extrato do cliente (transacoesSaldo + users/{uid}/extratoSaldo)
          const descricaoExtrato = `Gorjeta - Pedido #${pedido.id} - R$ ${tipBr} - Saldo restante R$ ${saldoDepoisBr}`;
          const ledgerPayload = {
            id: `gorjeta_${pedido.id}`,
            tipo: 'gorjeta',
            clienteId: cliFound!.data.id ?? freshP.clienteId ?? null,
            clienteDocId: cliFound!.docId,
            userId: resolvedUserUid || null,
            pedidoId: pedido.id,
            entregadorId: freshP.entregadorId ?? null,
            valorUsado: tipNum,
            saldoAntes: saldoAntesNum,
            saldoDepois: saldoDepoisNum,
            descricao: descricaoExtrato,
            data: ts,
            createdAt: ts,
          };
          tx.set(tipLockRef, ledgerPayload);
          if (resolvedUserUid) {
            tx.set(
              doc(db, 'users', resolvedUserUid, 'extratoSaldo', `gorjeta_${pedido.id}`),
              ledgerPayload
            );
          }
        }

        const nextTipStr =
          tipCents > 0
            ? toFixedMoney(fromCents(tipCents))
            : toFixedMoney(fromCents(prevTipCents));

        const patch: Record<string, unknown> = {
          clienteConfirmouRecebimento: true,
          confirmadoAutomaticamenteApp: false,
          avaliacaoLoja: storeStars,
          avaliacaoEntregador: driverStars,
          avaliadoEm: ts,
          gorjetaEntregador: nextTipStr,
          gorjetaForma: tipCents > 0 ? 'SALDO' : freshP.gorjetaForma || '',
          ...(tipCents > 0
            ? {
                gorjetaPaga: true,
                saldoAntesGorjeta: saldoAntesNum!.toFixed(2),
                saldoDepoisGorjeta: saldoDepoisNum!.toFixed(2),
              }
            : {}),
          updatedAt: ts,
        };
        tx.set(pedidoRef, patch, { merge: true });
        return {
          updatedPedido: { ...freshP, ...patch } as Pedido,
          saldoAntesNum,
          saldoDepoisNum,
        };
      });

      // Registra a entrada da gorjeta no Caixa ADM para cobrir exatamente o repasse da gorjeta ao entregador
      if (tipCents > 0) {
        try {
          const cfgs = await getConfiguracoesFirestore();
          const existingMovs = parseCaixaMovimentacoes(cfgs);
          const gorjetaMovId = `cx-gorjeta-${pedido.id}`;
          if (!existingMovs.some((m) => m.id === gorjetaMovId)) {
            const tipStr = fromCents(tipCents).toFixed(2);
            const tipBr = tipStr.replace('.', ',');
            const entNome = entFound?.data.nome || `Entregador #${pedido.entregadorId}`;
            const clienteNome = String(pedido.clienteNome || 'Cliente').trim() || 'Cliente';
            const movGorjeta: CaixaMovimentacao = {
              id: gorjetaMovId,
              tipo: 'ENTRADA_GORJETA',
              direcao: 'ENTRADA',
              valor: tipStr,
              dataHora: ts,
              quemFez: clienteNome,
              paraQuem: `Gorjeta → ${entNome}`,
              motivo: `Gorjeta - Pedido #${pedido.id} - Cliente ${clienteNome} para ${entNome} - R$ ${tipBr}`,
              formaPagamento: 'Saldo',
              status: 'RECEBIDO',
              alvoId: pedido.entregadorId ?? null,
              alvoTipo: 'ENTREGADOR',
              pedidoId: pedido.id,
              lojaId: pedido.lojaId,
              cidade: entFound?.data.cidade || '',
              clienteNome,
              valorClientePago: tipStr,
            };
            await upsertConfiguracoesFirestore([
              {
                chave: CAIXA_MOVIMENTACOES_CONFIG_KEY,
                valor: JSON.stringify([movGorjeta, ...existingMovs].slice(0, 1500)),
              },
            ]);
          }
        } catch {
          // Não bloqueia a resposta caso o log de caixa secundário falhe
        }
      }

      return txResult.updatedPedido as T;
    }

    if (action === 'auto-confirmar-entrega' && method === 'POST') {
      if (pedido.status !== 'ENTREGUE') {
        return pedido as T;
      }
      if (pedido.clienteConfirmouRecebimento) {
        return pedido as T;
      }
      const refIso = pedido.entregueEm || pedido.updatedAt;
      const refMs = refIso ? Date.parse(String(refIso)) : NaN;
      const elapsed = Number.isFinite(refMs) ? Date.now() - refMs : 0;
      if (elapsed < 3 * 60 * 60 * 1000) {
        return pedido as T;
      }
      const patch = {
        clienteConfirmouRecebimento: true,
        confirmadoAutomaticamenteApp: true,
        updatedAt: nowIso(),
      };
      await putDoc('pedidos', found.docId, patch);
      return { ...pedido, ...patch } as T;
    }

    if (action === 'adm-finalizar' && method === 'POST') {
      await requireAdmCaller('Apenas o ADM pode finalizar pedidos manualmente.');
      if (pedido.status === 'AGUARDANDO_CONFIRMACAO' || !isPedidoConfirmedPaid(pedido)) {
        throw new Error(
          'Não é possível finalizar e creditar repasses de um pedido com pagamento pendente.'
        );
      }
      const ts = nowIso();
      const rawAdmNome = String(body.admNome ?? '').trim();
      const admNomeFinalizador = (
        rawAdmNome ||
        auth.currentUser?.displayName ||
        auth.currentUser?.email ||
        'ADM'
      ).slice(0, 80);
      const pedidoRef = doc(db, 'pedidos', found.docId);
      const [lojaDoc, entDoc, allPedidosAdmFin] = await Promise.all([
        findDocById<Loja>('lojas', pedido.lojaId),
        pedido.entregadorId
          ? findDocById<Entregador>('entregadores', pedido.entregadorId)
          : Promise.resolve(null),
        pedido.entregadorId
          ? listCollection<Pedido>('pedidos', 500)
          : Promise.resolve([] as Pedido[]),
      ]);
      const hasOtherActiveAfterAdmFin = pedido.entregadorId
        ? getDriverActiveBatchOrders(pedido.entregadorId, allPedidosAdmFin).some(
            (o) => o.id !== pedido.id
          )
        : false;
      const basePatch: Record<string, unknown> = {
        status: 'ENTREGUE',
        entregueEm: pedido.entregueEm || ts,
        finalizadoPorAdm: true,
        finalizadoPorAdmNome: admNomeFinalizador,
        finalizadoPorAdmEm: ts,
        updatedAt: ts,
      };
      await runTransaction(db, async (tx) => {
        const pSnap = await tx.get(pedidoRef);
        const freshP = (pSnap.exists() ? pSnap.data() : pedido) as Pedido;
        if (freshP.status === 'AGUARDANDO_CONFIRMACAO' || !isPedidoConfirmedPaid(freshP)) {
          throw new Error(
            'Não é possível finalizar e creditar repasses de um pedido com pagamento pendente.'
          );
        }
        const lojaRef = lojaDoc ? doc(db, 'lojas', lojaDoc.docId) : null;
        const entRef = entDoc ? doc(db, 'entregadores', entDoc.docId) : null;
        const [lSnap, eSnap] = await Promise.all([
          lojaRef ? tx.get(lojaRef) : Promise.resolve(null),
          entRef ? tx.get(entRef) : Promise.resolve(null),
        ]);
        const txPedidoPatch: Record<string, unknown> = { ...basePatch };
        const isSecondaryBatchOrderAdm = isSecondaryBatchPedido(freshP);
        const savedWaitCentsAdm = isSecondaryBatchOrderAdm
          ? 0
          : Math.min(
              STORE_WAIT_FEE_MAX_CENTS,
              Math.max(0, toCents(freshP.taxaEsperaLoja))
            );
        const computedWaitAdm = isSecondaryBatchOrderAdm
          ? { feeCents: 0, totalMinutes: 0 }
          : savedWaitCentsAdm > 0
          ? {
              feeCents: savedWaitCentsAdm,
              totalMinutes: Number(freshP.esperaLojaMinutos ?? 0),
            }
          : freshP.chegouLojaEm && freshP.coletadoLojaEm
          ? calculateStoreWaitFee(freshP.chegouLojaEm, freshP.coletadoLojaEm)
          : { feeCents: 0, totalMinutes: 0 };
        const waitFeeCentsAdm =
          !isSecondaryBatchOrderAdm &&
          freshP.entregadorId &&
          freshP.entregadorOrigem !== 'PROPRIO'
            ? Math.min(STORE_WAIT_FEE_MAX_CENTS, Math.max(0, computedWaitAdm.feeCents))
            : 0;
        if (isSecondaryBatchOrderAdm) {
          txPedidoPatch.taxaEsperaLoja = '0.00';
          basePatch.taxaEsperaLoja = '0.00';
        } else if (waitFeeCentsAdm > 0) {
          txPedidoPatch.taxaEsperaLoja = fromCents(waitFeeCentsAdm).toFixed(2);
          txPedidoPatch.esperaLojaMinutos =
            freshP.esperaLojaMinutos ?? computedWaitAdm.totalMinutes;
          basePatch.taxaEsperaLoja = fromCents(waitFeeCentsAdm).toFixed(2);
          basePatch.esperaLojaMinutos =
            freshP.esperaLojaMinutos ?? computedWaitAdm.totalMinutes;
        }

        const cashCollectedCents = getPedidoCashDueCents(freshP);
        const isStoreDirectCash =
          cashCollectedCents > 0 &&
          (freshP.tipoEntrega === 'RETIRADA' ||
            freshP.entregadorOrigem === 'PROPRIO' ||
            !freshP.entregadorId);

        if (!freshP.pagoLoja && lojaRef && lSnap?.exists()) {
          const lData = lSnap.data() as Loja;
          const curLojaReceber = Math.max(0, toCents(lData.saldoReceber));
          const curLojaDevedor = Math.max(0, toCents(lData.saldoDevedor));
          const valorLojaCents = Math.max(0, toCents(freshP.valorLoja));
          const netStoreDeltaCents = isStoreDirectCash
            ? valorLojaCents - cashCollectedCents - waitFeeCentsAdm
            : valorLojaCents - waitFeeCentsAdm;
          const settledStore = applySignedDeltaToReceberDevedor(
            curLojaReceber,
            curLojaDevedor,
            netStoreDeltaCents
          );
          tx.set(
            lojaRef,
            {
              saldoReceber: fromCents(settledStore.nextReceberCents).toFixed(2),
              saldoDevedor: fromCents(settledStore.nextDevedorCents).toFixed(2),
              ultimoPedidoLiquidadoId: pedido.id,
              updatedAt: nowIso(),
            },
            { merge: true }
          );
          txPedidoPatch.pagoLoja = true;
          basePatch.pagoLoja = true;
        }
        if (freshP.entregadorId && entRef && eSnap?.exists()) {
          const eData = eSnap.data() as Entregador;
          const resolvedAdmFinDriverStatus =
            eData.status === 'RESERVA'
              ? 'RESERVA'
              : hasOtherActiveAfterAdmFin
              ? 'EM_ROTA'
              : Boolean(eData.gpsAtivo) &&
                isDriverHeartbeatFresh(
                  eData.gpsUpdatedAt ?? eData.ultimaAtividadeEm ?? null
                )
              ? 'ONLINE'
              : 'OFFLINE';
          const admFinGpsPatch =
            resolvedAdmFinDriverStatus === 'OFFLINE' ? { gpsAtivo: false } : {};
          if (!freshP.pagoEntregador) {
            const curEntReceber = Math.max(0, toCents(eData.saldoReceber));
            const curEntDevedor = Math.max(0, toCents(eData.saldoDevedor));
            const valorEntCents = Math.max(0, toCents(freshP.valorEntregador)) + waitFeeCentsAdm;
            const netDriverDeltaCents =
              cashCollectedCents > 0 && !isStoreDirectCash
                ? valorEntCents - cashCollectedCents
                : valorEntCents;
            const settledDriver = applySignedDeltaToReceberDevedor(
              curEntReceber,
              curEntDevedor,
              netDriverDeltaCents
            );
            tx.set(
              entRef,
              {
                status: resolvedAdmFinDriverStatus,
                ...admFinGpsPatch,
                saldoReceber: fromCents(settledDriver.nextReceberCents).toFixed(2),
                saldoDevedor: fromCents(settledDriver.nextDevedorCents).toFixed(2),
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: nowIso(),
              },
              { merge: true }
            );
            txPedidoPatch.pagoEntregador = true;
            basePatch.pagoEntregador = true;
          } else {
            tx.set(
              entRef,
              {
                status: resolvedAdmFinDriverStatus,
                ...admFinGpsPatch,
                ultimoPedidoLiquidadoId: pedido.id,
                updatedAt: nowIso(),
              },
              { merge: true }
            );
          }
        }
        txPedidoPatch.disponivelEntregadorApp = false;
        tx.set(pedidoRef, txPedidoPatch, { merge: true });
      });

      const updatedPedido = { ...pedido, ...basePatch } as Pedido;
      if (isPedidoConfirmedPaid(updatedPedido)) {
        await ensurePedidoCaixaEntradaFirestore(updatedPedido);
      }
      await appendRegistro(
        'PEDIDO_FINALIZADO_ADM',
        `Pedido #${pedido.id} finalizado manualmente pelo ADM (${admNomeFinalizador}) com repasses contabilizados atomicamente.`
      );
      return { ok: true, pedido: updatedPedido } as T;
    }

    if (action === 'mensagens' && method === 'POST') {
      const callerMsg = await resolveCallerAuthContext();
      const isParticipant =
        callerMsg.isAdm ||
        callerMsg.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerMsg.colaboradorLojaId === Number(pedido.lojaId) ||
        (pedido.clienteId !== null &&
          pedido.clienteId !== undefined &&
          callerMsg.ownedClienteIds.has(Number(pedido.clienteId))) ||
        (pedido.entregadorId !== null &&
          pedido.entregadorId !== undefined &&
          callerMsg.ownedEntregadorIds.has(Number(pedido.entregadorId)));
      if (!callerMsg.authenticated || !isParticipant) {
        throw new Error('Acesso negado: você não participa do chat deste pedido.');
      }
      if (
        !callerMsg.isAdm &&
        !callerMsg.ownedLojaIds.has(Number(pedido.lojaId)) &&
        callerMsg.colaboradorLojaId === Number(pedido.lojaId)
      ) {
        assertColabPerm(
          callerMsg,
          'usarChat',
          'Você não tem permissão para usar o chat do pedido.'
        );
      }
      const cleanMsg = String(body.mensagem ?? '').trim();
      if (!cleanMsg) {
        throw new Error('Digite uma mensagem antes de enviar.');
      }
      const ownsLojaMsg =
        callerMsg.ownedLojaIds.has(Number(pedido.lojaId)) ||
        callerMsg.colaboradorLojaId === Number(pedido.lojaId);
      const ownsClienteMsg =
        pedido.clienteId !== null &&
        pedido.clienteId !== undefined &&
        callerMsg.ownedClienteIds.has(Number(pedido.clienteId));
      const ownsEntregadorMsg =
        pedido.entregadorId !== null &&
        pedido.entregadorId !== undefined &&
        callerMsg.ownedEntregadorIds.has(Number(pedido.entregadorId));
      const requestedTipo = String(body.remetenteTipo ?? '').toUpperCase();
      let resolvedTipo: PedidoMensagem['remetenteTipo'];
      if (callerMsg.isAdm) {
        resolvedTipo =
          requestedTipo === 'CLIENTE' ||
          requestedTipo === 'ENTREGADOR' ||
          requestedTipo === 'LOJA' ||
          requestedTipo === 'ADM'
            ? requestedTipo
            : 'ADM';
      } else if (requestedTipo === 'LOJA' && ownsLojaMsg) {
        resolvedTipo = 'LOJA';
      } else if (requestedTipo === 'ENTREGADOR' && ownsEntregadorMsg) {
        resolvedTipo = 'ENTREGADOR';
      } else if (requestedTipo === 'CLIENTE' && ownsClienteMsg) {
        resolvedTipo = 'CLIENTE';
      } else if (ownsLojaMsg) {
        resolvedTipo = 'LOJA';
      } else if (ownsEntregadorMsg) {
        resolvedTipo = 'ENTREGADOR';
      } else {
        resolvedTipo = 'CLIENTE';
      }
      const msgId = generateNumericId();
      const msg: PedidoMensagem = {
        id: msgId,
        pedidoId,
        remetenteTipo: resolvedTipo,
        remetenteNome: String(
          body.remetenteNome || auth.currentUser?.displayName || 'Usuário'
        )
          .trim()
          .slice(0, 80),
        remetenteUid: auth.currentUser?.uid?.trim() || '',
        clienteUid: pedido.clienteUid ? String(pedido.clienteUid).trim() : null,
        lojaUid: pedido.lojaUid ? String(pedido.lojaUid).trim() : null,
        lojaId: Number.isFinite(Number(pedido.lojaId)) ? Number(pedido.lojaId) : null,
        entregadorUid: pedido.entregadorUid ? String(pedido.entregadorUid).trim() : null,
        mensagem: cleanMsg.slice(0, 1000),
        createdAt: nowIso(),
      };
      await putDoc(
        'pedidoMensagens',
        String(msgId),
        msg as unknown as Record<string, unknown>
      );
      return msg as T;
    }
  }

  // ------------------------------------------
  // 13. SIGNATURE REVIEWS (Firestore `signatureReviews`)
  // ------------------------------------------
  if (pathname === '/api/signature-review/me' && method === 'GET') {
    const callerMe = await resolveCallerAuthContext();
    if (!callerMe.authenticated) {
      return { status: 'APROVADO' } as T;
    }
    const qPortalRaw = String(parsedUrl.searchParams.get('portal') || '').toUpperCase();
    const qTargetId = Number(parsedUrl.searchParams.get('targetId') || 0);

    let resolvedPortal: SignatureReviewPortal | null =
      qPortalRaw === 'LOJA' || qPortalRaw === 'ENTREGADOR' ? qPortalRaw : null;
    let resolvedTargetId = Number.isFinite(qTargetId) && qTargetId > 0 ? qTargetId : 0;

    if (resolvedPortal === 'LOJA') {
      if (!resolvedTargetId || (!callerMe.isAdm && !callerMe.ownedLojaIds.has(resolvedTargetId))) {
        resolvedTargetId = Array.from(callerMe.ownedLojaIds)[0] ?? 0;
      }
    } else if (resolvedPortal === 'ENTREGADOR') {
      if (
        !resolvedTargetId ||
        (!callerMe.isAdm && !callerMe.ownedEntregadorIds.has(resolvedTargetId))
      ) {
        resolvedTargetId = Array.from(callerMe.ownedEntregadorIds)[0] ?? 0;
      }
    } else if (callerMe.ownedLojaIds.size > 0) {
      resolvedPortal = 'LOJA';
      resolvedTargetId = Array.from(callerMe.ownedLojaIds)[0] ?? 0;
    } else if (callerMe.ownedEntregadorIds.size > 0) {
      resolvedPortal = 'ENTREGADOR';
      resolvedTargetId = Array.from(callerMe.ownedEntregadorIds)[0] ?? 0;
    }

    let foundReview: SignatureReviewRecord | null = null;
    if (resolvedPortal && resolvedTargetId > 0) {
      try {
        const directSnap = await getDoc(
          doc(db, 'signatureReviews', `${resolvedPortal}_${resolvedTargetId}`)
        );
        if (directSnap.exists() && !isSentinelData(directSnap.id, directSnap.data())) {
          foundReview = directSnap.data() as SignatureReviewRecord;
        }
      } catch {
        // fallback below
      }
    }

    if (!foundReview && callerMe.uid) {
      try {
        const uidSnap = await getDocs(
          query(collection(db, 'signatureReviews'), where('uid', '==', callerMe.uid), limit(10))
        );
        const docs = uidSnap.docs
          .filter((d) => !isSentinelData(d.id, d.data()))
          .map((d) => d.data() as SignatureReviewRecord);
        foundReview =
          (resolvedPortal
            ? docs.find((r) => r.portal === resolvedPortal)
            : docs[0]) ?? null;
      } catch {
        // fallback below
      }
    }

    if (!foundReview && callerMe.email) {
      try {
        const emailSnap = await getDocs(
          query(collection(db, 'signatureReviews'), where('email', '==', callerMe.email), limit(10))
        );
        const docs = emailSnap.docs
          .filter((d) => !isSentinelData(d.id, d.data()))
          .map((d) => d.data() as SignatureReviewRecord);
        foundReview =
          (resolvedPortal
            ? docs.find((r) => r.portal === resolvedPortal)
            : docs[0]) ?? null;
      } catch {
        // fallback below
      }
    }

    // Enriquece / sincroniza com a entidade para nunca liberar automaticamente quem tem aprovadoAdm === false
    if (resolvedPortal === 'LOJA' && resolvedTargetId > 0) {
      const lojaDoc = await findDocById<Loja>('lojas', resolvedTargetId);
      if (foundReview) {
        const syncedStatus: SignatureReviewStatus =
          foundReview.status === 'PENDENCIA_ASSINATURA'
            ? 'PENDENCIA_ASSINATURA'
            : lojaDoc?.data.aprovadoAdm === false
            ? 'EM_ANALISE'
            : foundReview.status;
        return {
          ...foundReview,
          status: syncedStatus,
          logoDataUrl: foundReview.logoDataUrl || lojaDoc?.data.imagemUrl || undefined,
          nome: foundReview.nome || lojaDoc?.data.nome,
          proprietarioNome: foundReview.proprietarioNome || lojaDoc?.data.proprietarioNome,
          documento: foundReview.documento || lojaDoc?.data.documento,
          telefone: foundReview.telefone || lojaDoc?.data.telefone,
          cidade: foundReview.cidade || lojaDoc?.data.cidade,
          estado: foundReview.estado || lojaDoc?.data.estado,
          endereco: foundReview.endereco || lojaDoc?.data.endereco,
        } as T;
      }
      if (lojaDoc?.data.aprovadoAdm === false) {
        return {
          portal: 'LOJA',
          targetId: resolvedTargetId,
          status: 'EM_ANALISE',
          nome: lojaDoc.data.nome,
          proprietarioNome: lojaDoc.data.proprietarioNome,
          email: lojaDoc.data.email,
          documento: lojaDoc.data.documento,
          telefone: lojaDoc.data.telefone,
          cidade: lojaDoc.data.cidade,
          estado: lojaDoc.data.estado,
          endereco: lojaDoc.data.endereco,
          logoDataUrl: lojaDoc.data.imagemUrl,
          submittedAt: lojaDoc.data.createdAt || nowIso(),
          updatedAt: lojaDoc.data.createdAt || nowIso(),
        } as T;
      }
    } else if (resolvedPortal === 'ENTREGADOR' && resolvedTargetId > 0) {
      const entDoc = await findDocById<Entregador>('entregadores', resolvedTargetId);
      if (foundReview) {
        const syncedStatus: SignatureReviewStatus =
          foundReview.status === 'PENDENCIA_ASSINATURA'
            ? 'PENDENCIA_ASSINATURA'
            : entDoc?.data.aprovadoAdm === false
            ? 'EM_ANALISE'
            : foundReview.status;
        return {
          ...foundReview,
          status: syncedStatus,
          fotoRosto: foundReview.fotoRosto || entDoc?.data.fotoRosto || undefined,
          nome: foundReview.nome || entDoc?.data.nome,
          documento: foundReview.documento || entDoc?.data.cpf,
          telefone: foundReview.telefone || entDoc?.data.telefone,
          cidade: foundReview.cidade || entDoc?.data.cidade,
          estado: foundReview.estado || entDoc?.data.estado,
          endereco: foundReview.endereco || entDoc?.data.endereco,
          tipoVeiculo: foundReview.tipoVeiculo || String(entDoc?.data.tipoVeiculo || ''),
        } as T;
      }
      if (entDoc?.data.aprovadoAdm === false) {
        return {
          portal: 'ENTREGADOR',
          targetId: resolvedTargetId,
          status: 'EM_ANALISE',
          nome: entDoc.data.nome,
          email: entDoc.data.email,
          documento: entDoc.data.cpf,
          telefone: entDoc.data.telefone,
          cidade: entDoc.data.cidade,
          estado: entDoc.data.estado,
          endereco: entDoc.data.endereco,
          tipoVeiculo: String(entDoc.data.tipoVeiculo || ''),
          fotoRosto: entDoc.data.fotoRosto,
          submittedAt: entDoc.data.createdAt || nowIso(),
          updatedAt: entDoc.data.createdAt || nowIso(),
        } as T;
      }
    }

    return (foundReview ?? { status: 'APROVADO' }) as T;
  }

  if (pathname === '/api/signature-review/resubmit' && method === 'POST') {
    const callerResub = await resolveCallerAuthContext();
    if (!callerResub.authenticated) {
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    const bodyPortalRaw = String(body.portal ?? '').toUpperCase();
    let portal: SignatureReviewPortal =
      bodyPortalRaw === 'LOJA' || bodyPortalRaw === 'ENTREGADOR'
        ? bodyPortalRaw
        : callerResub.ownedEntregadorIds.size > 0 && callerResub.ownedLojaIds.size === 0
        ? 'ENTREGADOR'
        : 'LOJA';

    const rawTargetId = Number(body.targetId ?? 0);
    let targetId = Number.isFinite(rawTargetId) && rawTargetId > 0 ? rawTargetId : 0;
    if (!targetId) {
      targetId =
        portal === 'LOJA'
          ? Array.from(callerResub.ownedLojaIds)[0] ?? 0
          : Array.from(callerResub.ownedEntregadorIds)[0] ?? 0;
    }

    const ownsTarget =
      callerResub.isAdm ||
      (portal === 'LOJA' && callerResub.ownedLojaIds.has(targetId)) ||
      (portal === 'ENTREGADOR' && callerResub.ownedEntregadorIds.has(targetId));
    if (!ownsTarget || !targetId) {
      throw new Error('Acesso negado ao reenvio de documentos deste cadastro.');
    }

    const docId = `${portal}_${targetId}`;
    const existingSnap = await getDoc(doc(db, 'signatureReviews', docId)).catch(() => null);
    const existingReview =
      existingSnap?.exists() && !isSentinelData(existingSnap.id, existingSnap.data())
        ? (existingSnap.data() as SignatureReviewRecord)
        : null;

    const entityLoja =
      portal === 'LOJA' ? await findDocById<Loja>('lojas', targetId) : null;
    const entityEnt =
      portal === 'ENTREGADOR'
        ? await findDocById<Entregador>('entregadores', targetId)
        : null;

    const nextTermo =
      String(body.termoAssinadoDataUrl ?? body.termoAssinadoBase64 ?? '').trim() ||
      existingReview?.termoAssinadoDataUrl ||
      '';
    const nextRg =
      String(body.rgIdentidadeDataUrl ?? '').trim() ||
      existingReview?.rgIdentidadeDataUrl ||
      '';
    const nextCnh =
      String(body.cnhArquivoDataUrl ?? '').trim() ||
      existingReview?.cnhArquivoDataUrl ||
      '';
    const nextCrlv =
      String(body.crlvArquivoDataUrl ?? '').trim() ||
      existingReview?.crlvArquivoDataUrl ||
      '';

    if (
      !String(body.termoAssinadoDataUrl ?? body.termoAssinadoBase64 ?? '').trim() &&
      !String(body.rgIdentidadeDataUrl ?? '').trim() &&
      !String(body.cnhArquivoDataUrl ?? '').trim() &&
      !String(body.crlvArquivoDataUrl ?? '').trim()
    ) {
      throw new Error('Envie pelo menos um documento atualizado para nova conferência.');
    }

    const stamp = nowIso();
    const realEmail =
      existingReview?.email ||
      entityLoja?.data.email ||
      entityEnt?.data.email ||
      callerResub.email;
    const realNome =
      String(body.nome ?? '').trim() ||
      existingReview?.nome ||
      entityLoja?.data.nome ||
      entityEnt?.data.nome ||
      auth.currentUser?.displayName ||
      '';

    const record: SignatureReviewRecord = {
      ...(existingReview ?? {}),
      portal,
      targetId,
      uid: callerResub.uid || existingReview?.uid,
      email: realEmail,
      authEmail: auth.currentUser?.email || existingReview?.authEmail || realEmail,
      nome: realNome,
      proprietarioNome:
        existingReview?.proprietarioNome || entityLoja?.data.proprietarioNome || undefined,
      documento:
        existingReview?.documento ||
        entityLoja?.data.documento ||
        entityEnt?.data.cpf ||
        undefined,
      telefone:
        existingReview?.telefone ||
        entityLoja?.data.telefone ||
        entityEnt?.data.telefone ||
        undefined,
      cidade:
        existingReview?.cidade ||
        entityLoja?.data.cidade ||
        entityEnt?.data.cidade ||
        undefined,
      estado:
        existingReview?.estado ||
        entityLoja?.data.estado ||
        entityEnt?.data.estado ||
        undefined,
      endereco:
        existingReview?.endereco ||
        entityLoja?.data.endereco ||
        entityEnt?.data.endereco ||
        undefined,
      tipoVeiculo:
        existingReview?.tipoVeiculo ||
        (entityEnt?.data.tipoVeiculo ? String(entityEnt.data.tipoVeiculo) : undefined),
      status: 'EM_ANALISE',
      termoAssinadoDataUrl: nextTermo || undefined,
      termoAssinadoNome:
        String(body.termoAssinadoNome ?? '').trim() ||
        existingReview?.termoAssinadoNome ||
        (nextTermo ? 'termo_assinado.pdf' : undefined),
      rgIdentidadeDataUrl: nextRg || undefined,
      rgIdentidadeNome:
        String(body.rgIdentidadeNome ?? '').trim() ||
        existingReview?.rgIdentidadeNome ||
        (nextRg ? 'rg_identidade.jpg' : undefined),
      cnhArquivoDataUrl: nextCnh || undefined,
      cnhArquivoNome:
        String(body.cnhArquivoNome ?? '').trim() ||
        existingReview?.cnhArquivoNome ||
        (nextCnh ? 'cnh.jpg' : undefined),
      crlvArquivoDataUrl: nextCrlv || undefined,
      crlvArquivoNome:
        String(body.crlvArquivoNome ?? '').trim() ||
        existingReview?.crlvArquivoNome ||
        (nextCrlv ? 'crlv.jpg' : undefined),
      motivoPendencia: '',
      submittedAt: existingReview?.submittedAt || stamp,
      reenviadoEm: stamp,
      updatedAt: stamp,
    };

    await putDoc(
      'signatureReviews',
      docId,
      record as unknown as Record<string, unknown>
    );

    await createSystemNotificacao({
      portal: 'ADM',
      cidade: record.cidade || undefined,
      titulo: `Documentos reenviados (${portal === 'LOJA' ? 'Loja' : 'Entregador'})`,
      mensagem: `${record.nome || portal} reenviou documentos corrigidos e voltou para a fila de aprovação na aba Cadastros.`,
    });

    return {
      ...record,
      logoDataUrl: entityLoja?.data.imagemUrl || record.logoDataUrl,
      fotoRosto: entityEnt?.data.fotoRosto || record.fotoRosto,
    } as T;
  }

  if (pathname === '/api/adm/signature-reviews' && method === 'GET') {
    await requireAdmCaller('Apenas administradores podem visualizar revisões de cadastro.');
    const [reviews, allLojas, allEnts] = await Promise.all([
      listCollection<SignatureReviewRecord>('signatureReviews', 500),
      listCollection<Loja>('lojas', 500),
      listCollection<Entregador>('entregadores', 500),
    ]);
    const lojasById = new Map<number, Loja>(allLojas.map((l) => [l.id, l]));
    const entsById = new Map<number, Entregador>(allEnts.map((e) => [e.id, e]));
    const seenKeys = new Set<string>();
    const merged: SignatureReviewRecord[] = [];

    for (const raw of reviews) {
      const portalNorm = String(raw.portal || '').toUpperCase();
      if (portalNorm !== 'LOJA' && portalNorm !== 'ENTREGADOR') continue;
      const tid = Number(raw.targetId || 0);
      const key = `${portalNorm}_${tid}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      if (portalNorm === 'LOJA') {
        const l = lojasById.get(tid);
        merged.push({
          ...raw,
          portal: 'LOJA',
          targetId: tid,
          nome: raw.nome || l?.nome || `Loja #${tid}`,
          proprietarioNome: raw.proprietarioNome || l?.proprietarioNome,
          email: raw.email || l?.email || '',
          documento: raw.documento || l?.documento || '',
          telefone: raw.telefone || l?.telefone || '',
          cidade: raw.cidade || l?.cidade || '',
          estado: raw.estado || l?.estado || '',
          endereco: raw.endereco || l?.endereco || '',
          logoDataUrl: raw.logoDataUrl || l?.imagemUrl || undefined,
          submittedAt: raw.submittedAt || l?.createdAt || raw.updatedAt || nowIso(),
          updatedAt: raw.updatedAt || raw.submittedAt || l?.createdAt || nowIso(),
        });
      } else {
        const e = entsById.get(tid);
        merged.push({
          ...raw,
          portal: 'ENTREGADOR',
          targetId: tid,
          nome: raw.nome || e?.nome || `Entregador #${tid}`,
          email: raw.email || e?.email || '',
          documento: raw.documento || e?.cpf || '',
          telefone: raw.telefone || e?.telefone || '',
          cidade: raw.cidade || e?.cidade || '',
          estado: raw.estado || e?.estado || '',
          endereco: raw.endereco || e?.endereco || '',
          tipoVeiculo: raw.tipoVeiculo || String(e?.tipoVeiculo || ''),
          fotoRosto: raw.fotoRosto || e?.fotoRosto || undefined,
          submittedAt: raw.submittedAt || e?.createdAt || raw.updatedAt || nowIso(),
          updatedAt: raw.updatedAt || raw.submittedAt || e?.createdAt || nowIso(),
        });
      }
    }

    // Garante que nenhuma loja ou entregador pendente (`aprovadoAdm === false`) fique fora da fila
    for (const l of allLojas) {
      if (l.aprovadoAdm === false && !seenKeys.has(`LOJA_${l.id}`)) {
        merged.push({
          portal: 'LOJA',
          targetId: l.id,
          status: 'EM_ANALISE',
          motivoPendencia: '',
          nome: l.nome,
          proprietarioNome: l.proprietarioNome,
          email: l.email,
          documento: l.documento,
          telefone: l.telefone,
          cidade: l.cidade,
          estado: l.estado,
          endereco: l.endereco,
          logoDataUrl: l.imagemUrl,
          submittedAt: l.createdAt || nowIso(),
          updatedAt: l.createdAt || nowIso(),
        });
      }
    }
    for (const e of allEnts) {
      if (e.aprovadoAdm === false && !seenKeys.has(`ENTREGADOR_${e.id}`)) {
        merged.push({
          portal: 'ENTREGADOR',
          targetId: e.id,
          status: 'EM_ANALISE',
          motivoPendencia: '',
          nome: e.nome,
          email: e.email,
          documento: e.cpf,
          telefone: e.telefone,
          cidade: e.cidade,
          estado: e.estado,
          endereco: e.endereco,
          tipoVeiculo: String(e.tipoVeiculo || ''),
          fotoRosto: e.fotoRosto,
          submittedAt: e.createdAt || nowIso(),
          updatedAt: e.createdAt || nowIso(),
        });
      }
    }

    merged.sort((a, b) => {
      const rank = (s: SignatureReviewStatus) =>
        s === 'EM_ANALISE' ? 0 : s === 'PENDENCIA_ASSINATURA' ? 1 : 2;
      const diff = rank(a.status) - rank(b.status);
      if (diff !== 0) return diff;
      return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
    });

    return merged as T;
  }

  const sigAdmMatch = pathname.match(
    /^\/api\/adm\/signature-reviews\/([^/]+)\/([^/]+)$/
  );
  if (sigAdmMatch && method === 'PATCH') {
    const admCaller = await requireAdmCaller(
      'Apenas administradores podem aprovar ou recusar cadastros.'
    );
    const portalRaw = decodeURIComponent(sigAdmMatch[1]).toUpperCase();
    if (portalRaw !== 'LOJA' && portalRaw !== 'ENTREGADOR') {
      throw new Error('Portal inválido para decisão de cadastro.');
    }
    const portal: SignatureReviewPortal = portalRaw;
    const targetId = Number(decodeURIComponent(sigAdmMatch[2]));
    if (!Number.isFinite(targetId) || targetId <= 0) {
      throw new Error('ID do cadastro inválido.');
    }
    const nextStatusRaw = String(body.status ?? 'APROVADO').toUpperCase();
    if (
      nextStatusRaw !== 'APROVADO' &&
      nextStatusRaw !== 'PENDENCIA_ASSINATURA' &&
      nextStatusRaw !== 'EM_ANALISE'
    ) {
      throw new Error('Status de decisão inválido.');
    }
    const nextStatus: SignatureReviewStatus = nextStatusRaw;
    const motivoClean =
      nextStatus === 'PENDENCIA_ASSINATURA'
        ? String(body.motivoPendencia ?? '').trim().slice(0, 900)
        : '';
    if (nextStatus === 'PENDENCIA_ASSINATURA' && !motivoClean) {
      throw new Error('Escreva o motivo da recusa ou correção para o parceiro.');
    }

    const docId = `${portal}_${targetId}`;
    const existingSnap = await getDoc(doc(db, 'signatureReviews', docId)).catch(() => null);
    const existingReview =
      existingSnap?.exists() && !isSentinelData(existingSnap.id, existingSnap.data())
        ? (existingSnap.data() as SignatureReviewRecord)
        : null;

    const entityLoja =
      portal === 'LOJA' ? await findDocById<Loja>('lojas', targetId) : null;
    const entityEnt =
      portal === 'ENTREGADOR'
        ? await findDocById<Entregador>('entregadores', targetId)
        : null;

    const stamp = nowIso();
    const reviewerLabel =
      auth.currentUser?.displayName || admCaller.email || 'Administrador BTMFood';
    const resolvedName =
      existingReview?.nome ||
      entityLoja?.data.nome ||
      entityEnt?.data.nome ||
      `${portal} #${targetId}`;
    const resolvedEmail =
      existingReview?.email ||
      entityLoja?.data.email ||
      entityEnt?.data.email ||
      `cadastro_${targetId}@btmfood.local`;

    const updatedRecord: SignatureReviewRecord = {
      ...(existingReview ?? {}),
      portal,
      targetId,
      email: resolvedEmail,
      nome: resolvedName,
      proprietarioNome:
        existingReview?.proprietarioNome || entityLoja?.data.proprietarioNome || undefined,
      documento:
        existingReview?.documento ||
        entityLoja?.data.documento ||
        entityEnt?.data.cpf ||
        undefined,
      telefone:
        existingReview?.telefone ||
        entityLoja?.data.telefone ||
        entityEnt?.data.telefone ||
        undefined,
      cidade:
        existingReview?.cidade ||
        entityLoja?.data.cidade ||
        entityEnt?.data.cidade ||
        undefined,
      estado:
        existingReview?.estado ||
        entityLoja?.data.estado ||
        entityEnt?.data.estado ||
        undefined,
      endereco:
        existingReview?.endereco ||
        entityLoja?.data.endereco ||
        entityEnt?.data.endereco ||
        undefined,
      tipoVeiculo:
        existingReview?.tipoVeiculo ||
        (entityEnt?.data.tipoVeiculo ? String(entityEnt.data.tipoVeiculo) : undefined),
      status: nextStatus,
      motivoPendencia: motivoClean,
      submittedAt: existingReview?.submittedAt || stamp,
      reviewedAt: stamp,
      reviewedBy: reviewerLabel,
      updatedAt: stamp,
    };

    await putDoc(
      'signatureReviews',
      docId,
      updatedRecord as unknown as Record<string, unknown>
    );

    const isApproved = nextStatus === 'APROVADO';
    if (portal === 'LOJA' && entityLoja) {
      await putDoc('lojas', entityLoja.docId, {
        aprovadoAdm: isApproved,
        ...(!isApproved ? { ativa: false, onlineHeartbeatMs: null } : {}),
      });
    } else if (portal === 'ENTREGADOR' && entityEnt) {
      await putDoc('entregadores', entityEnt.docId, {
        aprovadoAdm: isApproved,
        ...(!isApproved ? { status: 'OFFLINE', gpsAtivo: false } : {}),
      });
    }

    await createSystemNotificacao({
      portal,
      targetId,
      cidade: updatedRecord.cidade || undefined,
      titulo: isApproved
        ? 'Cadastro aprovado — Pronto para uso!'
        : nextStatus === 'PENDENCIA_ASSINATURA'
        ? 'Ajuste necessário no seu cadastro'
        : 'Cadastro em análise',
      mensagem: isApproved
        ? 'Seus dados e documentos assinados foram conferidos e aprovados pelo ADM. Seu aplicativo já está liberado!'
        : nextStatus === 'PENDENCIA_ASSINATURA'
        ? `${motivoClean} — Envie novamente os documentos corrigidos no aplicativo.`
        : 'Seu cadastro voltou para análise da equipe ADM.',
    });

    await appendRegistro(
      'ANALISE_CADASTRO',
      `ADM ${reviewerLabel} definiu ${portal} #${targetId} (${resolvedName}) como ${
        isApproved
          ? 'APROVADO'
          : nextStatus === 'PENDENCIA_ASSINATURA'
          ? 'PENDÊNCIA / AGUARDANDO REENVIO'
          : 'EM ANÁLISE'
      }.${motivoClean ? ` Motivo: ${motivoClean}` : ''}`
    ).catch(() => {});

    return updatedRecord as T;
  }

  // ------------------------------------------
  // 14. PUSH PREFERENCES (Firestore `users/{uid}/pushDevices/{deviceId}`)
  // ------------------------------------------
  if (pathname === '/api/push/config' && method === 'GET') {
    return { webPushPublicKey: '', fcmVapidKey: '' } as T;
  }

  if (
    (pathname === '/api/push/subscribe' || pathname === '/api/push/preference') &&
    method === 'POST'
  ) {
    const uid = auth.currentUser?.uid;
    const deviceId = sanitizeConfigDocId(String(body.deviceId || 'default'));
    if (uid) {
      await setDoc(
        doc(db, 'users', uid, 'pushDevices', deviceId),
        {
          enabled: body.enabled !== false,
          fcmToken: body.fcmToken ?? null,
          updatedAt: nowIso(),
        },
        { merge: true }
      ).catch(() => {});
    }
    return { ok: true, enabled: body.enabled !== false } as T;
  }

  if (pathname === '/api/push/preference' && method === 'GET') {
    const uid = auth.currentUser?.uid;
    const deviceId = sanitizeConfigDocId(
      parsedUrl.searchParams.get('deviceId') || 'default'
    );
    if (uid) {
      try {
        const snap = await getDoc(doc(db, 'users', uid, 'pushDevices', deviceId));
        if (snap.exists()) {
          const d = snap.data() as Record<string, unknown>;
          return {
            enabled: Boolean(d.enabled),
            hasSubscription: Boolean(d.fcmToken),
          } as T;
        }
      } catch {
        // fallback below
      }
    }
    return { enabled: false, hasSubscription: false } as T;
  }

  // ------------------------------------------
  // 15. CLIMA (Direct browser Open-Meteo API — zero server API)
  // ------------------------------------------
  if (pathname === '/api/clima' && method === 'GET') {
    const lat = Number(parsedUrl.searchParams.get('lat') || ALEGRE_ES_CENTER.lat);
    const lng = Number(parsedUrl.searchParams.get('lng') || ALEGRE_ES_CENTER.lng);
    try {
      const resp = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
          String(lat)
        )}&longitude=${encodeURIComponent(
          String(lng)
        )}&current=temperature_2m,precipitation,rain,weather_code&timezone=America%2FSao_Paulo`
      );
      if (resp.ok) {
        const data = (await resp.json()) as {
          current?: {
            temperature_2m?: number;
            precipitation?: number;
            rain?: number;
            weather_code?: number;
          };
        };
        const rainMm = Number(data.current?.rain ?? data.current?.precipitation ?? 0);
        const wCode = Number(data.current?.weather_code ?? 0);
        const chuvaForte = rainMm >= 4 || [65, 82, 95, 96, 99].includes(wCode);
        return {
          chuvaForte,
          resumo: chuvaForte
            ? `Chuva forte (${rainMm.toFixed(1)} mm/h)`
            : rainMm > 0
            ? `Chuva leve (${rainMm.toFixed(1)} mm/h)`
            : 'Tempo estável',
          fonte: 'open-meteo',
          temperatura: data.current?.temperature_2m ?? null,
        } as T;
      }
    } catch {
      // non-blocking fallback
    }
    return {
      chuvaForte: false,
      resumo: 'Tempo estável',
      fonte: 'fallback',
    } as T;
  }

  // Any unrecognized endpoint returns clean empty object without ever calling server /api
  console.warn(`Operação Firestore não mapeada ignorada: ${method} ${pathname}`);
  return { ok: true } as T;
}
