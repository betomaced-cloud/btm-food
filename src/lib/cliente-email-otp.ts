import crypto from 'node:crypto';
import {
  generateSixDigitCode,
  hashOtpCode,
  isSmtpConfigured,
  sendClienteEmailOtpCode,
  verifyOtpCode,
} from './mailer.ts';

export type ClienteOtpPurpose =
  | 'SIGNUP'
  | 'PASSWORD_RESET'
  | 'ENTREGADOR_LOGIN';

export const CLIENTE_OTP_TTL_MS = 10 * 60 * 1000; // 10 minutos
export const CLIENTE_OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 segundos
export const CLIENTE_OTP_MAX_ATTEMPTS = 3; // Máximo 3 tentativas erradas
const CLIENTE_VERIFIED_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutos após confirmar o código
const IP_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutos
const IP_RATE_LIMIT_MAX_SENDS = 15; // Máximo de envios por IP na janela de 15 minutos

export function normalizeOtpPurpose(raw: unknown): ClienteOtpPurpose {
  const upper = String(raw ?? 'SIGNUP').trim().toUpperCase();
  if (upper === 'PASSWORD_RESET') return 'PASSWORD_RESET';
  if (upper === 'ENTREGADOR_LOGIN') return 'ENTREGADOR_LOGIN';
  return 'SIGNUP';
}

interface StoredOtpRecord {
  key: string;
  email: string;
  purpose: ClienteOtpPurpose;
  codeHash: string;
  createdAt: number;
  lastSentAt: number;
  expiresAt: number;
  attempts: number;
  used: boolean;
}

interface StoredVerificationToken {
  tokenHash: string;
  email: string;
  purpose: ClienteOtpPurpose;
  expiresAt: number;
  used: boolean;
}

const otpMemoryStore = new Map<string, StoredOtpRecord>();
const verifiedTokenStore = new Map<string, StoredVerificationToken>();
const ipSendWindowStore = new Map<string, number[]>();

let firestoreAdminDbPromise: Promise<FirebaseFirestore.Firestore | null> | null =
  null;

async function getOptionalAdminFirestore(): Promise<FirebaseFirestore.Firestore | null> {
  if (!firestoreAdminDbPromise) {
    firestoreAdminDbPromise = (async () => {
      try {
        // Ensure admin app is initialized
        await import('./firebase-admin.ts');
        const { getFirestore } = await import('firebase-admin/firestore');
        return getFirestore();
      } catch {
        return null;
      }
    })();
  }
  return firestoreAdminDbPromise;
}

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

function buildFirestoreDocId(email: string, purpose: ClienteOtpPurpose): string {
  return crypto
    .createHash('sha256')
    .update(buildOtpKey(email, purpose))
    .digest('hex')
    .slice(0, 40);
}

function hashTokenSha256(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function pruneExpiredStores(now: number): void {
  for (const [k, rec] of otpMemoryStore.entries()) {
    if (now > rec.expiresAt + 60_000) {
      otpMemoryStore.delete(k);
    }
  }
  for (const [k, tok] of verifiedTokenStore.entries()) {
    if (now > tok.expiresAt || tok.used) {
      verifiedTokenStore.delete(k);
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

async function persistOtpRecordToFirestore(
  rec: StoredOtpRecord
): Promise<void> {
  try {
    const adminDb = await getOptionalAdminFirestore();
    if (!adminDb) return;
    const docId = buildFirestoreDocId(rec.email, rec.purpose);
    await adminDb
      .collection('email_otp_codes')
      .doc(docId)
      .set(
        {
          email: rec.email,
          purpose: rec.purpose,
          codeHash: rec.codeHash,
          createdAt: rec.createdAt,
          lastSentAt: rec.lastSentAt,
          expiresAt: rec.expiresAt,
          attempts: rec.attempts,
          maxAttempts: CLIENTE_OTP_MAX_ATTEMPTS,
          used: rec.used,
        },
        { merge: true }
      );
  } catch {
    // Fallback silencioso quando Admin SDK não possui credenciais IAM no ambiente local
  }
}

async function loadOtpRecord(
  email: string,
  purpose: ClienteOtpPurpose
): Promise<StoredOtpRecord | null> {
  const key = buildOtpKey(email, purpose);
  const inMem = otpMemoryStore.get(key);
  if (inMem) return inMem;

  try {
    const adminDb = await getOptionalAdminFirestore();
    if (!adminDb) return null;
    const docId = buildFirestoreDocId(email, purpose);
    const snap = await adminDb.collection('email_otp_codes').doc(docId).get();
    if (!snap.exists) return null;
    const data = snap.data();
    if (!data || typeof data.codeHash !== 'string') return null;
    const hydrated: StoredOtpRecord = {
      key,
      email: normalizeEmail(String(data.email ?? email)),
      purpose,
      codeHash: String(data.codeHash),
      createdAt: Number(data.createdAt || 0),
      lastSentAt: Number(data.lastSentAt || 0),
      expiresAt: Number(data.expiresAt || 0),
      attempts: Number(data.attempts || 0),
      used: Boolean(data.used),
    };
    otpMemoryStore.set(key, hydrated);
    return hydrated;
  } catch {
    return null;
  }
}

export interface SendClienteOtpResult {
  ok: boolean;
  status: number;
  sent: boolean;
  smtpConfigured: boolean;
  smtpFallbackAllowed?: boolean;
  smtpErrorCode?: string;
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

  if (!isValidClienteOtpEmail(email)) {
    return {
      ok: false,
      status: 400,
      sent: false,
      smtpConfigured: isSmtpConfigured(),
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
        smtpConfigured: isSmtpConfigured(),
        retryAfterSeconds,
        error:
          'Muitas solicitações de código em sequência. Aguarde alguns minutos para tentar novamente.',
      };
    }
  }

  const existing = await loadOtpRecord(email, purpose);
  if (existing && !existing.used && existing.attempts < CLIENTE_OTP_MAX_ATTEMPTS) {
    const elapsed = now - existing.lastSentAt;
    if (elapsed < CLIENTE_OTP_RESEND_COOLDOWN_MS) {
      const retryAfterSeconds = Math.ceil(
        (CLIENTE_OTP_RESEND_COOLDOWN_MS - elapsed) / 1000
      );
      return {
        ok: false,
        status: 429,
        sent: false,
        smtpConfigured: isSmtpConfigured(),
        retryAfterSeconds,
        error: `Aguarde ${retryAfterSeconds}s para reenviar um novo código.`,
      };
    }
  }

  const code = generateSixDigitCode();
  const codeHash = hashOtpCode(code);
  const key = buildOtpKey(email, purpose);

  const record: StoredOtpRecord = {
    key,
    email,
    purpose,
    codeHash,
    createdAt: now,
    lastSentAt: now,
    expiresAt: now + CLIENTE_OTP_TTL_MS,
    attempts: 0,
    used: false,
  };

  otpMemoryStore.set(key, record);
  await persistOtpRecordToFirestore(record);

  const mailRes = await sendClienteEmailOtpCode({
    to: email,
    code,
    purpose,
    portalLabel: params.portalLabel,
  });

  if (!mailRes.smtpConfigured) {
    otpMemoryStore.delete(key);
    return {
      ok: false,
      status: 503,
      sent: false,
      smtpConfigured: false,
      smtpFallbackAllowed: true,
      smtpErrorCode: mailRes.errorCode || 'SMTP_NOT_CONFIGURED',
      error:
        mailRes.errorMessage ||
        'O envio de e-mail SMTP ainda não está configurado no servidor (configure SMTP_USER e SMTP_PASS nas Secrets).',
    };
  }

  if (!mailRes.sent) {
    otpMemoryStore.delete(key);
    return {
      ok: false,
      status: 502,
      sent: false,
      smtpConfigured: true,
      smtpFallbackAllowed: true,
      smtpErrorCode: mailRes.errorCode || 'SMTP_SEND_FAILED',
      error:
        mailRes.errorMessage ||
        'Falha ao enviar o e-mail pelo servidor SMTP. Verifique as credenciais em Secrets.',
    };
  }

  if (cleanIp) {
    const recentForIp = (ipSendWindowStore.get(cleanIp) ?? []).filter(
      (t) => now - t < IP_RATE_LIMIT_WINDOW_MS
    );
    recentForIp.push(now);
    ipSendWindowStore.set(cleanIp, recentForIp);
  }

  return {
    ok: true,
    status: 200,
    sent: true,
    smtpConfigured: true,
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
  remainingAttempts?: number;
  locked?: boolean;
  expired?: boolean;
  error?: string;
}

export async function verifyClienteEmailOtp(params: {
  email: string;
  purpose: ClienteOtpPurpose;
  code: string;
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
  if (cleanCode.length !== 6) {
    return {
      ok: false,
      status: 400,
      error: 'Digite os 6 números do código enviado para seu e-mail.',
    };
  }

  const now = Date.now();
  pruneExpiredStores(now);

  const record = await loadOtpRecord(email, purpose);
  if (!record || record.used) {
    return {
      ok: false,
      status: 400,
      expired: true,
      error: 'Nenhum código ativo encontrado. Peça um novo código.',
    };
  }

  if (now > record.expiresAt) {
    record.used = true;
    otpMemoryStore.set(record.key, record);
    await persistOtpRecordToFirestore(record);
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
    await persistOtpRecordToFirestore(record);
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
    }
    otpMemoryStore.set(record.key, record);
    await persistOtpRecordToFirestore(record);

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

  // Código válido: invalida o OTP (uso único) e emite token de verificação assinado
  record.used = true;
  otpMemoryStore.set(record.key, record);
  await persistOtpRecordToFirestore(record);

  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashTokenSha256(rawToken);
  verifiedTokenStore.set(tokenHash, {
    tokenHash,
    email,
    purpose,
    expiresAt: now + CLIENTE_VERIFIED_TOKEN_TTL_MS,
    used: false,
  });

  return {
    ok: true,
    status: 200,
    verificationToken: rawToken,
    email,
    purpose,
  };
}

export function consumeClienteVerifiedToken(params: {
  email: string;
  purpose: ClienteOtpPurpose;
  token: string;
}): { ok: boolean; error?: string } {
  const email = normalizeEmail(params.email);
  const rawToken = String(params.token ?? '').trim();
  if (!email || !rawToken) {
    return {
      ok: false,
      error: 'Confirme o código de 6 números enviado ao seu e-mail primeiro.',
    };
  }

  const now = Date.now();
  pruneExpiredStores(now);

  const tokenHash = hashTokenSha256(rawToken);
  const stored = verifiedTokenStore.get(tokenHash);
  if (!stored || stored.used) {
    return {
      ok: false,
      error: 'Confirmação de e-mail inválida ou já utilizada. Peça um novo código.',
    };
  }
  if (now > stored.expiresAt) {
    verifiedTokenStore.delete(tokenHash);
    return {
      ok: false,
      error: 'A confirmação expirou. Peça um novo código por e-mail.',
    };
  }
  if (stored.email !== email || stored.purpose !== params.purpose) {
    return {
      ok: false,
      error: 'O e-mail informado não corresponde ao e-mail verificado.',
    };
  }

  stored.used = true;
  verifiedTokenStore.delete(tokenHash);
  return { ok: true };
}
