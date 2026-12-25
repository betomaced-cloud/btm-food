import crypto from 'node:crypto';
import { eq } from 'drizzle-orm';
import { db, isSqlProxySocketReady } from '../db/index.ts';
import { configuracoes } from '../db/schema.ts';
import {
  generateFourDigitCode,
  hashOtpCode,
  isResendConfigured,
  isSmtpConfigured,
  sendClienteEmailOtpCode,
  verifyOtpCode,
} from './mailer.ts';

export type ClienteOtpPurpose =
  | 'CLIENTE_LOGIN'
  | 'SIGNUP'
  | 'PASSWORD_RESET'
  | 'ENTREGADOR_LOGIN'
  | 'EMAIL_CHANGE';

export const CLIENTE_OTP_LENGTH = 4;
export const CLIENTE_OTP_TTL_MS = 10 * 60 * 1000; // 10 minutos
export const CLIENTE_OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 segundos
export const CLIENTE_OTP_MAX_ATTEMPTS = 3; // Máximo 3 tentativas erradas
const CLIENTE_VERIFIED_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutos após confirmar o código
const IP_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutos
const IP_RATE_LIMIT_MAX_SENDS = 15; // Máximo de envios por IP na janela de 15 minutos

const EPHEMERAL_OTP_SECRET = crypto.randomBytes(32).toString('hex');

/**
 * Chave HMAC estável entre instâncias Cloud Run (preview e publicado) derivada exclusivamente
 * de segredos de servidor em process.env (nunca exposta ao cliente nem fixa em código).
 */
function getServerOtpSigningSecret(): string {
  const explicit = process.env.SESSION_SECRET?.trim();
  if (explicit) return explicit;

  const resendKey = String(process.env.RESEND_API_KEY ?? '').trim();
  if (resendKey) {
    return crypto
      .createHash('sha256')
      .update(`btmfood-email-otp-resend-v1:${resendKey}`)
      .digest('hex');
  }

  const smtpPass = String(process.env.SMTP_PASS ?? '')
    .trim()
    .replace(/[\s\u00A0]+/g, '');
  if (smtpPass) {
    return crypto
      .createHash('sha256')
      .update(`btmfood-email-otp-signing-v1:${smtpPass}`)
      .digest('hex');
  }

  if (process.env.SQL_DB_NAME && process.env.SQL_PASSWORD) {
    return crypto
      .createHash('sha256')
      .update(
        `btmfood-email-otp-sql-v1:${process.env.SQL_DB_NAME}:${process.env.SQL_USER || ''}:${process.env.SQL_PASSWORD}`
      )
      .digest('hex');
  }

  return EPHEMERAL_OTP_SECRET;
}

export function normalizeOtpPurpose(raw: unknown): ClienteOtpPurpose {
  const upper = String(raw ?? 'CLIENTE_LOGIN').trim().toUpperCase();
  if (upper === 'CLIENTE_LOGIN' || upper === 'LOGIN') return 'CLIENTE_LOGIN';
  if (upper === 'PASSWORD_RESET') return 'PASSWORD_RESET';
  if (upper === 'ENTREGADOR_LOGIN') return 'ENTREGADOR_LOGIN';
  if (upper === 'EMAIL_CHANGE') return 'EMAIL_CHANGE';
  return 'SIGNUP';
}

interface StoredOtpRecord {
  key: string;
  nonce: string;
  email: string;
  purpose: ClienteOtpPurpose;
  codeHash: string;
  createdAt: number;
  lastSentAt: number;
  expiresAt: number;
  attempts: number;
  used: boolean;
}

interface ChallengePayload {
  v: 2;
  nonce: string;
  email: string;
  purpose: ClienteOtpPurpose;
  codeMac: string;
  iat: number;
  exp: number;
}

interface VerifiedTokenPayload {
  v: 2;
  jti: string;
  email: string;
  purpose: ClienteOtpPurpose;
  exp: number;
}

export interface ClienteOtpFirebaseBridge {
  authEmail: string;
  authCredential: string;
}

const otpMemoryStore = new Map<string, StoredOtpRecord>();
const consumedNoncesMemory = new Map<string, number>();
const failedNonceAttemptsMemory = new Map<string, number>();
const consumedVerifiedJtiMemory = new Map<string, number>();
const ipSendWindowStore = new Map<string, number[]>();

function normalizeEmail(raw: string): string {
  return String(raw ?? '').trim().toLowerCase();
}

export function isValidClienteOtpEmail(raw: string): boolean {
  const clean = normalizeEmail(raw);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

function buildOtpKey(email: string, purpose: ClienteOtpPurpose): string {
  return `${purpose}:${normalizeEmail(email)}`;
}

function buildSqlConfigKey(email: string, purpose: ClienteOtpPurpose): string {
  const digest = crypto
    .createHash('sha256')
    .update(buildOtpKey(email, purpose))
    .digest('hex')
    .slice(0, 36);
  return `btm_email_otp_v2_${digest}`;
}

function buildSqlNonceKey(nonce: string): string {
  const digest = crypto
    .createHash('sha256')
    .update(nonce)
    .digest('hex')
    .slice(0, 32);
  return `btm_email_otp_nonce_${digest}`;
}

function computeHmacHex(data: string): string {
  return crypto
    .createHmac('sha256', getServerOtpSigningSecret())
    .update(data)
    .digest('hex');
}

function computeHmacBase64Url(data: string): string {
  return crypto
    .createHmac('sha256', getServerOtpSigningSecret())
    .update(data)
    .digest('base64url');
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function computeChallengeCodeMac(
  nonce: string,
  email: string,
  purpose: ClienteOtpPurpose,
  code: string
): string {
  return computeHmacHex(`otp-code-v2:${nonce}:${email}:${purpose}:${code}`);
}

function signChallengeToken(payload: ChallengePayload): string {
  const b64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = computeHmacBase64Url(`otp-challenge-v2:${b64}`);
  return `${b64}.${sig}`;
}

function verifyChallengeToken(
  token: string | undefined | null
): ChallengePayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.trim().split('.');
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  if (!b64 || !sig) return null;
  const expectedSig = computeHmacBase64Url(`otp-challenge-v2:${b64}`);
  if (!timingSafeStringEqual(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(b64, 'base64url').toString('utf8')
    ) as ChallengePayload;
    if (
      !parsed ||
      parsed.v !== 2 ||
      typeof parsed.nonce !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.codeMac !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function signVerifiedToken(payload: VerifiedTokenPayload): string {
  const b64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = computeHmacBase64Url(`otp-verified-v2:${b64}`);
  return `${b64}.${sig}`;
}

function verifySignedVerifiedToken(
  token: string | undefined | null
): VerifiedTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.trim().split('.');
  if (parts.length !== 2) return null;
  const [b64, sig] = parts;
  if (!b64 || !sig) return null;
  const expectedSig = computeHmacBase64Url(`otp-verified-v2:${b64}`);
  if (!timingSafeStringEqual(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(b64, 'base64url').toString('utf8')
    ) as VerifiedTokenPayload;
    if (
      !parsed ||
      parsed.v !== 2 ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Gera credencial técnica determinística para autenticar o cliente no Firebase Auth
 * já existente do projeto (btm21-a163c) exclusivamente após confirmação do código de 4 dígitos
 * enviado para o e-mail real. Nunca expõe a chave secreta do servidor.
 */
export function buildClienteOtpFirebaseBridge(
  email: string
): ClienteOtpFirebaseBridge {
  const clean = normalizeEmail(email);
  const atIdx = clean.lastIndexOf('@');
  const local =
    atIdx > 0
      ? clean.slice(0, atIdx).replace(/[^a-z0-9._+-]/g, '_')
      : clean.replace(/[^a-z0-9._+-]/g, '_');
  const domain =
    atIdx > 0
      ? clean.slice(atIdx + 1).replace(/[^a-z0-9.-]/g, '_')
      : 'btmfood.local';
  const authEmail = `${local}__${domain}.otp@portal.btmfood.app`;
  const mac = computeHmacHex(`btmfood-cliente-otp-fb-v1:${clean}`).slice(0, 32);
  const authCredential = `BtmOtp!9${mac}`;
  return { authEmail, authCredential };
}

function canUseSqlPersistence(): boolean {
  return Boolean(
    process.env.SQL_HOST &&
      process.env.SQL_DB_NAME &&
      isSqlProxySocketReady()
  );
}

function pruneExpiredStores(now: number): void {
  for (const [k, rec] of otpMemoryStore.entries()) {
    if (now > rec.expiresAt + 60_000) {
      otpMemoryStore.delete(k);
    }
  }
  for (const [nonce, exp] of consumedNoncesMemory.entries()) {
    if (now > exp) {
      consumedNoncesMemory.delete(nonce);
      failedNonceAttemptsMemory.delete(nonce);
    }
  }
  for (const [jti, exp] of consumedVerifiedJtiMemory.entries()) {
    if (now > exp) {
      consumedVerifiedJtiMemory.delete(jti);
    }
  }
  for (const [ipKey, timestamps] of ipSendWindowStore.entries()) {
    const fresh = timestamps.filter((t) => now - t < IP_RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) {
      ipSendWindowStore.delete(ipKey);
    } else if (fresh.length !== timestamps.length) {
      ipSendWindowStore.set(ipKey, fresh);
    }
  }
}

async function persistOtpRecordToSql(rec: StoredOtpRecord): Promise<void> {
  if (!canUseSqlPersistence()) return;
  try {
    const chave = buildSqlConfigKey(rec.email, rec.purpose);
    const valor = JSON.stringify({
      nonce: rec.nonce,
      email: rec.email,
      purpose: rec.purpose,
      codeHash: rec.codeHash,
      createdAt: rec.createdAt,
      lastSentAt: rec.lastSentAt,
      expiresAt: rec.expiresAt,
      attempts: rec.attempts,
      used: rec.used,
    });
    await db
      .insert(configuracoes)
      .values({ chave, valor, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: configuracoes.chave,
        set: { valor, updatedAt: new Date() },
      });
  } catch {
    // Fallback silencioso caso o banco SQL esteja temporariamente indisponível
  }
}

async function loadOtpRecord(
  email: string,
  purpose: ClienteOtpPurpose
): Promise<StoredOtpRecord | null> {
  const key = buildOtpKey(email, purpose);
  const inMem = otpMemoryStore.get(key);

  if (canUseSqlPersistence()) {
    try {
      const chave = buildSqlConfigKey(email, purpose);
      const [row] = await db
        .select({ valor: configuracoes.valor })
        .from(configuracoes)
        .where(eq(configuracoes.chave, chave))
        .limit(1);
      if (row?.valor) {
        const parsed = JSON.parse(row.valor) as Partial<StoredOtpRecord>;
        if (parsed && typeof parsed.codeHash === 'string') {
          const fromSql: StoredOtpRecord = {
            key,
            nonce: String(parsed.nonce || ''),
            email: normalizeEmail(String(parsed.email ?? email)),
            purpose,
            codeHash: String(parsed.codeHash),
            createdAt: Number(parsed.createdAt || 0),
            lastSentAt: Number(parsed.lastSentAt || 0),
            expiresAt: Number(parsed.expiresAt || 0),
            attempts: Number(parsed.attempts || 0),
            used: Boolean(parsed.used),
          };
          // Mantém o registro mais recente entre memória e SQL
          if (!inMem || fromSql.lastSentAt >= inMem.lastSentAt) {
            otpMemoryStore.set(key, fromSql);
            return fromSql;
          }
        }
      }
    } catch {
      // Usa cache em memória se SQL falhar
    }
  }

  return inMem ?? null;
}

async function isNonceConsumed(nonce: string): Promise<boolean> {
  if (!nonce) return false;
  if (consumedNoncesMemory.has(nonce)) return true;
  if (!canUseSqlPersistence()) return false;
  try {
    const [row] = await db
      .select({ valor: configuracoes.valor })
      .from(configuracoes)
      .where(eq(configuracoes.chave, buildSqlNonceKey(nonce)))
      .limit(1);
    if (row?.valor) {
      const parsed = JSON.parse(row.valor) as { used?: boolean; exp?: number };
      if (parsed?.used) {
        consumedNoncesMemory.set(nonce, Number(parsed.exp || Date.now() + 600_000));
        return true;
      }
    }
  } catch {
    // ignora
  }
  return false;
}

async function markNonceConsumed(nonce: string, exp: number): Promise<void> {
  if (!nonce) return;
  consumedNoncesMemory.set(nonce, Math.max(exp, Date.now() + 60_000));
  if (!canUseSqlPersistence()) return;
  try {
    const chave = buildSqlNonceKey(nonce);
    const valor = JSON.stringify({ used: true, exp });
    await db
      .insert(configuracoes)
      .values({ chave, valor, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: configuracoes.chave,
        set: { valor, updatedAt: new Date() },
      });
  } catch {
    // ignora
  }
}

export interface SendClienteOtpResult {
  ok: boolean;
  status: number;
  sent: boolean;
  provider?: 'resend' | 'smtp';
  resendConfigured?: boolean;
  smtpConfigured: boolean;
  smtpFallbackAllowed?: boolean;
  errorCode?: string;
  smtpErrorCode?: string;
  challengeToken?: string;
  codeLength?: number;
  expiresInSeconds?: number;
  resendCooldownSeconds?: number;
  retryAfterSeconds?: number;
  error?: string;
}

export async function requestClienteEmailOtp(params: {
  email: string;
  purpose: ClienteOtpPurpose;
  portalLabel?: string;
  clientIp?: string;
}): Promise<SendClienteOtpResult> {
  const email = normalizeEmail(params.email);
  const purpose: ClienteOtpPurpose = normalizeOtpPurpose(params.purpose);
  const smtpReady = isSmtpConfigured();
  const resendReady = isResendConfigured();
  const activeProvider: 'smtp' | 'resend' = smtpReady ? 'smtp' : 'resend';

  if (!isValidClienteOtpEmail(email)) {
    return {
      ok: false,
      status: 400,
      sent: false,
      provider: activeProvider,
      resendConfigured: resendReady,
      smtpConfigured: smtpReady,
      error: 'Informe um endereço de e-mail válido.',
    };
  }

  const now = Date.now();
  pruneExpiredStores(now);

  const cleanIp = String(params.clientIp ?? '').trim();
  if (cleanIp) {
    const recentForIp = (ipSendWindowStore.get(cleanIp) ?? []).filter(
      (t) => now - t < IP_RATE_LIMIT_WINDOW_MS
    );
    if (recentForIp.length >= IP_RATE_LIMIT_MAX_SENDS) {
      const oldest = recentForIp[0] ?? now;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((IP_RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
      );
      return {
        ok: false,
        status: 429,
        sent: false,
        provider: activeProvider,
        resendConfigured: resendReady,
        smtpConfigured: smtpReady,
        retryAfterSeconds,
        error:
          'Muitas solicitações de código em sequência. Aguarde alguns minutos para tentar novamente.',
      };
    }
  }

  const existing = await loadOtpRecord(email, purpose);
  if (existing && !existing.used && existing.attempts < CLIENTE_OTP_MAX_ATTEMPTS) {
    const elapsed = now - existing.lastSentAt;
    if (elapsed >= 0 && elapsed < CLIENTE_OTP_RESEND_COOLDOWN_MS) {
      const retryAfterSeconds = Math.ceil(
        (CLIENTE_OTP_RESEND_COOLDOWN_MS - elapsed) / 1000
      );
      return {
        ok: false,
        status: 429,
        sent: false,
        provider: activeProvider,
        resendConfigured: resendReady,
        smtpConfigured: smtpReady,
        retryAfterSeconds,
        error: `Aguarde ${retryAfterSeconds}s para reenviar um novo código.`,
      };
    }
  }

  const code = generateFourDigitCode();
  const codeHash = hashOtpCode(code);
  const nonce = crypto.randomBytes(16).toString('hex');
  const expiresAt = now + CLIENTE_OTP_TTL_MS;
  const key = buildOtpKey(email, purpose);

  const record: StoredOtpRecord = {
    key,
    nonce,
    email,
    purpose,
    codeHash,
    createdAt: now,
    lastSentAt: now,
    expiresAt,
    attempts: 0,
    used: false,
  };

  otpMemoryStore.set(key, record);
  await persistOtpRecordToSql(record);

  const mailRes = await sendClienteEmailOtpCode({
    to: email,
    code,
    purpose,
    portalLabel: params.portalLabel,
  });

  if (!mailRes.resendConfigured && !mailRes.smtpConfigured) {
    otpMemoryStore.delete(key);
    return {
      ok: false,
      status: 503,
      sent: false,
      provider: mailRes.provider,
      resendConfigured: false,
      smtpConfigured: false,
      errorCode: mailRes.errorCode || 'MAIL_NOT_CONFIGURED',
      smtpErrorCode: mailRes.errorCode || 'MAIL_NOT_CONFIGURED',
      error: 'Não foi possível enviar agora, tente novamente',
    };
  }

  if (!mailRes.sent) {
    otpMemoryStore.delete(key);
    return {
      ok: false,
      status: 502,
      sent: false,
      provider: mailRes.provider,
      resendConfigured: mailRes.resendConfigured,
      smtpConfigured: mailRes.smtpConfigured,
      errorCode: mailRes.errorCode || 'MAIL_SEND_FAILED',
      smtpErrorCode: mailRes.errorCode || 'MAIL_SEND_FAILED',
      error: 'Não foi possível enviar agora, tente novamente',
    };
  }

  if (cleanIp) {
    const recentForIp = (ipSendWindowStore.get(cleanIp) ?? []).filter(
      (t) => now - t < IP_RATE_LIMIT_WINDOW_MS
    );
    recentForIp.push(now);
    ipSendWindowStore.set(cleanIp, recentForIp);
  }

  const challengeToken = signChallengeToken({
    v: 2,
    nonce,
    email,
    purpose,
    codeMac: computeChallengeCodeMac(nonce, email, purpose, code),
    iat: now,
    exp: expiresAt,
  });

  return {
    ok: true,
    status: 200,
    sent: true,
    provider: mailRes.provider,
    resendConfigured: mailRes.resendConfigured,
    smtpConfigured: mailRes.smtpConfigured,
    challengeToken,
    codeLength: CLIENTE_OTP_LENGTH,
    expiresInSeconds: Math.round(CLIENTE_OTP_TTL_MS / 1000),
    resendCooldownSeconds: Math.round(CLIENTE_OTP_RESEND_COOLDOWN_MS / 1000),
  };
}

export interface VerifyClienteOtpResult {
  ok: boolean;
  status: number;
  verificationToken?: string;
  email?: string;
  purpose?: ClienteOtpPurpose;
  firebaseBridge?: ClienteOtpFirebaseBridge;
  remainingAttempts?: number;
  locked?: boolean;
  expired?: boolean;
  error?: string;
}

export async function verifyClienteEmailOtp(params: {
  email: string;
  purpose: ClienteOtpPurpose;
  code: string;
  challengeToken?: string;
}): Promise<VerifyClienteOtpResult> {
  const email = normalizeEmail(params.email);
  const purpose: ClienteOtpPurpose = normalizeOtpPurpose(params.purpose);
  const cleanCode = String(params.code ?? '').replace(/\D/g, '');

  if (!isValidClienteOtpEmail(email)) {
    return {
      ok: false,
      status: 400,
      error: 'E-mail inválido.',
    };
  }
  if (cleanCode.length !== CLIENTE_OTP_LENGTH) {
    return {
      ok: false,
      status: 400,
      error: `Digite os ${CLIENTE_OTP_LENGTH} dígitos do código enviado para seu e-mail.`,
    };
  }

  const now = Date.now();
  pruneExpiredStores(now);

  const record = await loadOtpRecord(email, purpose);
  const parsedChallenge = verifyChallengeToken(params.challengeToken);
  const challengeMatchesEmailAndPurpose = Boolean(
    parsedChallenge &&
      normalizeEmail(parsedChallenge.email) === email &&
      parsedChallenge.purpose === purpose
  );

  // 1) Se temos o registro em memória ou SQL para o último código (ou sem challengeToken):
  if (
    record &&
    (!challengeMatchesEmailAndPurpose ||
      !record.nonce ||
      record.nonce === parsedChallenge?.nonce)
  ) {
    if (record.used) {
      return {
        ok: false,
        status: 400,
        expired: true,
        error: 'Este código já foi utilizado. Peça um novo código.',
      };
    }

    if (now > record.expiresAt) {
      record.used = true;
      otpMemoryStore.set(record.key, record);
      await persistOtpRecordToSql(record);
      return {
        ok: false,
        status: 400,
        expired: true,
        error: 'Este código expirou (validade de 10 minutos). Peça um novo código.',
      };
    }

    if (record.attempts >= CLIENTE_OTP_MAX_ATTEMPTS) {
      record.used = true;
      otpMemoryStore.set(record.key, record);
      await persistOtpRecordToSql(record);
      return {
        ok: false,
        status: 400,
        locked: true,
        remainingAttempts: 0,
        error:
          'Você atingiu o limite de 3 tentativas erradas. Peça um novo código.',
      };
    }

    const valid = verifyOtpCode(cleanCode, record.codeHash);
    if (!valid) {
      record.attempts += 1;
      const remaining = Math.max(0, CLIENTE_OTP_MAX_ATTEMPTS - record.attempts);
      if (remaining === 0) {
        record.used = true;
        if (record.nonce) {
          await markNonceConsumed(record.nonce, record.expiresAt);
        }
      }
      otpMemoryStore.set(record.key, record);
      await persistOtpRecordToSql(record);

      if (remaining === 0) {
        return {
          ok: false,
          status: 400,
          locked: true,
          remainingAttempts: 0,
          error:
            'Código incorreto. Limite de 3 tentativas atingido — peça um novo código.',
        };
      }

      return {
        ok: false,
        status: 400,
        locked: false,
        remainingAttempts: remaining,
        error: `Código incorreto. Você ainda tem ${remaining} ${
          remaining === 1 ? 'tentativa' : 'tentativas'
        }.`,
      };
    }

    // Código válido: invalida o OTP (uso único) e emite token assinado
    record.used = true;
    otpMemoryStore.set(record.key, record);
    await persistOtpRecordToSql(record);
    if (record.nonce) {
      await markNonceConsumed(record.nonce, record.expiresAt);
    }

    const verificationToken = signVerifiedToken({
      v: 2,
      jti: crypto.randomBytes(16).toString('hex'),
      email,
      purpose,
      exp: now + CLIENTE_VERIFIED_TOKEN_TTL_MS,
    });

    return {
      ok: true,
      status: 200,
      verificationToken,
      email,
      purpose,
      ...(purpose === 'CLIENTE_LOGIN' || purpose === 'SIGNUP'
        ? { firebaseBridge: buildClienteOtpFirebaseBridge(email) }
        : {}),
    };
  }

  // 2) Fallback multi-instância Cloud Run via challengeToken assinado com HMAC do servidor
  if (challengeMatchesEmailAndPurpose && parsedChallenge) {
    if (now > parsedChallenge.exp) {
      return {
        ok: false,
        status: 400,
        expired: true,
        error: 'Este código expirou (validade de 10 minutos). Peça um novo código.',
      };
    }

    if (await isNonceConsumed(parsedChallenge.nonce)) {
      return {
        ok: false,
        status: 400,
        expired: true,
        error: 'Este código já foi utilizado ou bloqueado. Peça um novo código.',
      };
    }

    const prevAttempts = failedNonceAttemptsMemory.get(parsedChallenge.nonce) ?? 0;
    if (prevAttempts >= CLIENTE_OTP_MAX_ATTEMPTS) {
      await markNonceConsumed(parsedChallenge.nonce, parsedChallenge.exp);
      return {
        ok: false,
        status: 400,
        locked: true,
        remainingAttempts: 0,
        error:
          'Você atingiu o limite de 3 tentativas erradas. Peça um novo código.',
      };
    }

    const expectedMac = computeChallengeCodeMac(
      parsedChallenge.nonce,
      email,
      purpose,
      cleanCode
    );
    if (!timingSafeStringEqual(expectedMac, parsedChallenge.codeMac)) {
      const nextAttempts = prevAttempts + 1;
      failedNonceAttemptsMemory.set(parsedChallenge.nonce, nextAttempts);
      const remaining = Math.max(0, CLIENTE_OTP_MAX_ATTEMPTS - nextAttempts);
      if (remaining === 0) {
        await markNonceConsumed(parsedChallenge.nonce, parsedChallenge.exp);
        return {
          ok: false,
          status: 400,
          locked: true,
          remainingAttempts: 0,
          error:
            'Código incorreto. Limite de 3 tentativas atingido — peça um novo código.',
        };
      }
      return {
        ok: false,
        status: 400,
        locked: false,
        remainingAttempts: remaining,
        error: `Código incorreto. Você ainda tem ${remaining} ${
          remaining === 1 ? 'tentativa' : 'tentativas'
        }.`,
      };
    }

    await markNonceConsumed(parsedChallenge.nonce, parsedChallenge.exp);

    const verificationToken = signVerifiedToken({
      v: 2,
      jti: crypto.randomBytes(16).toString('hex'),
      email,
      purpose,
      exp: now + CLIENTE_VERIFIED_TOKEN_TTL_MS,
    });

    return {
      ok: true,
      status: 200,
      verificationToken,
      email,
      purpose,
      ...(purpose === 'CLIENTE_LOGIN' || purpose === 'SIGNUP'
        ? { firebaseBridge: buildClienteOtpFirebaseBridge(email) }
        : {}),
    };
  }

  return {
    ok: false,
    status: 400,
    expired: true,
    error: 'Nenhum código ativo encontrado. Peça um novo código.',
  };
}

export function verifyClienteVerifiedToken(params: {
  email: string;
  purpose: ClienteOtpPurpose;
  token: string;
}): { ok: boolean; error?: string; jti?: string; exp?: number } {
  const email = normalizeEmail(params.email);
  const rawToken = String(params.token ?? '').trim();
  if (!email || !rawToken) {
    return {
      ok: false,
      error: `Confirme o código de ${CLIENTE_OTP_LENGTH} dígitos enviado ao seu e-mail primeiro.`,
    };
  }

  const now = Date.now();
  pruneExpiredStores(now);

  const parsed = verifySignedVerifiedToken(rawToken);
  if (!parsed) {
    return {
      ok: false,
      error: 'Confirmação de e-mail inválida ou expirada. Peça um novo código.',
    };
  }
  if (consumedVerifiedJtiMemory.has(parsed.jti)) {
    return {
      ok: false,
      error: 'Confirmação de e-mail já utilizada. Peça um novo código.',
    };
  }
  if (now > parsed.exp) {
    return {
      ok: false,
      error: 'A confirmação expirou. Peça um novo código por e-mail.',
    };
  }
  if (normalizeEmail(parsed.email) !== email || parsed.purpose !== params.purpose) {
    return {
      ok: false,
      error: 'O e-mail informado não corresponde ao e-mail verificado.',
    };
  }

  return { ok: true, jti: parsed.jti, exp: parsed.exp };
}

export function consumeClienteVerifiedToken(params: {
  email: string;
  purpose: ClienteOtpPurpose;
  token: string;
}): { ok: boolean; error?: string } {
  const check = verifyClienteVerifiedToken(params);
  if (!check.ok || !check.jti || typeof check.exp !== 'number') {
    return { ok: false, error: check.error };
  }

  consumedVerifiedJtiMemory.set(check.jti, check.exp);
  return { ok: true };
}
