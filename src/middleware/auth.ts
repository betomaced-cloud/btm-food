import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { db } from '../db/index.ts';
import { colaboradores, configuracoes, socios } from '../db/schema.ts';
import { getOrCreateUser } from '../db/users.ts';

export const CLIENTE_ACTIVE_SESSION_KEY_PREFIX = 'cliente_active_session_v1_';

export async function issueClienteSingleDeviceSessionNonce(
  clienteId: number
): Promise<string> {
  const nonce = crypto.randomUUID();
  const chave = `${CLIENTE_ACTIVE_SESSION_KEY_PREFIX}${clienteId}`;
  await db
    .insert(configuracoes)
    .values({
      chave,
      valor: nonce,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: configuracoes.chave,
      set: {
        valor: nonce,
        updatedAt: new Date(),
      },
    });
  return nonce;
}

export async function verifyClienteSingleDeviceSessionNonce(
  clienteId: number,
  nonce?: string | null
): Promise<boolean> {
  if (!Number.isInteger(clienteId) || clienteId <= 0) return false;
  const chave = `${CLIENTE_ACTIVE_SESSION_KEY_PREFIX}${clienteId}`;
  const [row] = await db
    .select()
    .from(configuracoes)
    .where(eq(configuracoes.chave, chave))
    .limit(1);
  if (!row || !row.valor) {
    return true;
  }
  if (!nonce || typeof nonce !== 'string') {
    return false;
  }
  const a = Buffer.from(nonce.trim());
  const b = Buffer.from(row.valor.trim());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export interface CustomPortalSession {
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  targetId: number | null;
  email: string;
  nome: string;
  isAdmin: boolean;
  isSocio?: boolean;
  cidadeTravada?: string;
  username?: string;
  permissoes?: string[];
  emailVerificado: boolean;
  canManageMaintenance?: boolean;
  dispensaReconhecimentoFacial?: boolean;
  senhaNumeric6Changed?: boolean;
  sessionNonce?: string;
  exp: number;
}

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  dbUser?: Awaited<ReturnType<typeof getOrCreateUser>>;
  customSession?: CustomPortalSession;
}

const SESSION_COOKIE_NAME = 'btmfood_session';
const PORTAL_COOKIE_NAMES: Record<'CLIENTE' | 'LOJA' | 'ADM', string> = {
  CLIENTE: 'btmfood_session_cliente',
  LOJA: 'btmfood_session_loja',
  ADM: 'btmfood_session_adm',
};

export function resolveRequestedPortal(
  req: Request
): CustomPortalSession['portal'] | null {
  const headerVal = req.headers['x-btm-portal'];
  const raw = Array.isArray(headerVal)
    ? headerVal[0]
    : typeof headerVal === 'string'
    ? headerVal
    : typeof req.query?.portal === 'string'
    ? req.query.portal
    : '';
  const norm = raw.trim().toUpperCase();
  if (
    norm === 'CLIENTE' ||
    norm === 'LOJA' ||
    norm === 'ENTREGADOR' ||
    norm === 'ADM'
  ) {
    return norm;
  }
  return null;
}

const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() ||
  (process.env.SQL_DB_NAME && process.env.SQL_PASSWORD
    ? crypto
        .createHash('sha256')
        .update(
          `${process.env.SQL_DB_NAME}:${process.env.SQL_USER || ''}:${process.env.SQL_PASSWORD}:btmfood_portal_key`
        )
        .digest('hex')
    : EPHEMERAL_SESSION_SECRET);

function deriveCipherKeyFromSecret(secret: string): Buffer {
  return crypto.createHash('sha256').update(`${secret}:adm_master_cipher`).digest();
}

function getAdmCipherKey(): Buffer {
  return deriveCipherKeyFromSecret(SESSION_SECRET);
}

function getCandidateAdmCipherKeys(): Buffer[] {
  const secrets = new Set<string>([SESSION_SECRET]);
  const cwdHash = crypto
    .createHash('sha256')
    .update(process.cwd() + ':btmfood_portal_key')
    .digest('hex');
  secrets.add(cwdHash);
  // Fallbacks determinísticos para manter compatibilidade entre containers Dev (/app/applet) e Shared (/app)
  for (const legacyPath of ['/app/applet', '/app', '/workspace']) {
    secrets.add(
      crypto
        .createHash('sha256')
        .update(`${legacyPath}:btmfood_portal_key`)
        .digest('hex')
    );
  }
  return Array.from(secrets).map((s) => deriveCipherKeyFromSecret(s));
}

export function encryptAdmSecret(plaintext: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getAdmCipherKey(), iv);
  const enc = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${enc.toString('hex')}`;
}

export function decryptAdmSecret(ciphertext: string | null | undefined): string | null {
  if (!ciphertext || typeof ciphertext !== 'string') return null;
  const parts = ciphertext.split(':');
  if (parts.length !== 3) return null;
  const [ivHex, tagHex, encHex] = parts;
  let ivBuf: Buffer;
  let tagBuf: Buffer;
  let encBuf: Buffer;
  try {
    ivBuf = Buffer.from(ivHex, 'hex');
    tagBuf = Buffer.from(tagHex, 'hex');
    encBuf = Buffer.from(encHex, 'hex');
  } catch {
    return null;
  }

  for (const key of getCandidateAdmCipherKeys()) {
    try {
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, ivBuf);
      decipher.setAuthTag(tagBuf);
      const dec = Buffer.concat([decipher.update(encBuf), decipher.final()]);
      return dec.toString('utf8');
    } catch {
      // Tenta próxima chave candidata
    }
  }
  return null;
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
}

export function createPortalSessionCookieValue(
  session: Omit<CustomPortalSession, 'exp'>,
  ttlSeconds = 60 * 60 * 24 * 7
): string {
  const full: CustomPortalSession = {
    ...session,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const payloadB64 = Buffer.from(JSON.stringify(full), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyPortalSessionCookieValue(
  token: string | undefined | null
): CustomPortalSession | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;
  try {
    const expectedSig = signPayload(payloadB64);
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as CustomPortalSession;
    if (!parsed || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface EmailVerificationTokenPayload {
  vid: number;
  email: string;
  tipo: string;
  exp: number;
}

export function createEmailVerificationToken(
  payload: Omit<EmailVerificationTokenPayload, 'exp'>,
  ttlSeconds = 60 * 60 * 24
): string {
  const full: EmailVerificationTokenPayload = {
    vid: payload.vid,
    email: payload.email.trim().toLowerCase(),
    tipo: payload.tipo,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const payloadB64 = Buffer.from(JSON.stringify(full), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyEmailVerificationToken(
  token: string | undefined | null
): EmailVerificationTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;
  try {
    const expectedSig = signPayload(payloadB64);
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as EmailVerificationTokenPayload;
    if (
      !parsed ||
      typeof parsed.vid !== 'number' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface WhatsappResetTokenPayload {
  cid: number;
  cpf: string;
  exp: number;
}

export function createWhatsappResetToken(
  payload: { clienteId: number; cpfDigits: string },
  ttlSeconds = 600
): string {
  const full: WhatsappResetTokenPayload = {
    cid: payload.clienteId,
    cpf: payload.cpfDigits,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const payloadB64 = Buffer.from(JSON.stringify(full), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyWhatsappResetToken(
  token: string | undefined | null
): WhatsappResetTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;
  try {
    const expectedSig = signPayload(payloadB64);
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as WhatsappResetTokenPayload;
    if (
      !parsed ||
      typeof parsed.cid !== 'number' ||
      typeof parsed.cpf !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface ClienteEmailResetTokenPayload {
  cid: number;
  cpf: string;
  email: string;
  purpose: 'CLIENTE_EMAIL_RESET';
  exp: number;
}

export function createClienteEmailResetToken(
  payload: { clienteId: number; cpfDigits: string; email: string },
  ttlSeconds = 600
): string {
  const full: ClienteEmailResetTokenPayload = {
    cid: payload.clienteId,
    cpf: payload.cpfDigits,
    email: payload.email.trim().toLowerCase(),
    purpose: 'CLIENTE_EMAIL_RESET',
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const payloadB64 = Buffer.from(JSON.stringify(full), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyClienteEmailResetToken(
  token: string | undefined | null
): ClienteEmailResetTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;
  try {
    const expectedSig = signPayload(payloadB64);
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as ClienteEmailResetTokenPayload;
    if (
      !parsed ||
      parsed.purpose !== 'CLIENTE_EMAIL_RESET' ||
      typeof parsed.cid !== 'number' ||
      typeof parsed.cpf !== 'string' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface PasswordResetLinkTokenPayload {
  vid: number;
  portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
  targetId: number | null;
  email: string;
  purpose: 'PASSWORD_RESET_LINK';
  exp: number;
}

export function createPasswordResetLinkToken(
  payload: {
    vid: number;
    portal: 'CLIENTE' | 'LOJA' | 'ENTREGADOR' | 'ADM';
    targetId: number | null;
    email: string;
  },
  ttlSeconds = 60 * 30
): string {
  const full: PasswordResetLinkTokenPayload = {
    vid: payload.vid,
    portal: payload.portal,
    targetId: payload.targetId ?? null,
    email: payload.email.trim().toLowerCase(),
    purpose: 'PASSWORD_RESET_LINK',
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const payloadB64 = Buffer.from(JSON.stringify(full), 'utf8').toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyPasswordResetLinkToken(
  token: string | undefined | null
): PasswordResetLinkTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;
  try {
    const expectedSig = signPayload(payloadB64);
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as PasswordResetLinkTokenPayload;
    if (
      !parsed ||
      parsed.purpose !== 'PASSWORD_RESET_LINK' ||
      typeof parsed.vid !== 'number' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookiesHeader(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}

export function extractBearerToken(req: Request): string | null {
  const raw = req.headers.authorization;
  if (!raw || typeof raw !== 'string') return null;
  const match = /^Bearer\s+(.+)$/i.exec(raw.trim());
  if (!match || !match[1]) return null;
  const token = match[1].trim();
  return token || null;
}

function appendSetCookie(res: Response, cookieStr: string) {
  const existing = res.getHeader('Set-Cookie');
  if (!existing) {
    res.setHeader('Set-Cookie', cookieStr);
  } else if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing, cookieStr]);
  } else {
    res.setHeader('Set-Cookie', [String(existing), cookieStr]);
  }
}

function buildCookieString(
  name: string,
  value: string,
  maxAgeSeconds: number,
  isHttps: boolean
): string {
  const parts = [
    `${name}=${value ? encodeURIComponent(value) : ''}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${maxAgeSeconds}`,
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
    ...(isHttps ? ['Secure', 'Partitioned'] : []),
  ];
  return parts.join('; ');
}

export function readPortalSessionFromRequest(req: Request): CustomPortalSession | null {
  const requestedPortal = resolveRequestedPortal(req);
  const bearer = extractBearerToken(req);
  if (bearer) {
    const fromBearer = verifyPortalSessionCookieValue(bearer);
    if (fromBearer && (!requestedPortal || fromBearer.portal === requestedPortal)) {
      return fromBearer;
    }
  }
  if (requestedPortal === 'ENTREGADOR') {
    return null;
  }
  const cookies = parseCookiesHeader(req.headers.cookie);

  if (requestedPortal) {
    const portalCookieName = PORTAL_COOKIE_NAMES[requestedPortal];
    const scopedRaw = cookies[portalCookieName];
    if (scopedRaw) {
      const fromScoped = verifyPortalSessionCookieValue(scopedRaw);
      if (fromScoped && fromScoped.portal === requestedPortal) {
        return fromScoped;
      }
    }
    // Compatibilidade controlada: só aceita o cookie legado se pertencer EXATAMENTE ao app atual
    const legacyRaw = cookies[SESSION_COOKIE_NAME];
    if (legacyRaw) {
      const fromLegacy = verifyPortalSessionCookieValue(legacyRaw);
      if (fromLegacy && fromLegacy.portal === requestedPortal) {
        return fromLegacy;
      }
    }
    return null;
  }

  for (const portalKey of ['CLIENTE', 'LOJA', 'ADM'] as const) {
    const raw = cookies[PORTAL_COOKIE_NAMES[portalKey]];
    if (raw) {
      const parsed = verifyPortalSessionCookieValue(raw);
      if (parsed && parsed.portal === portalKey) {
        return parsed;
      }
    }
  }
  const rawCookie = cookies[SESSION_COOKIE_NAME];
  if (rawCookie) {
    const fromCookie = verifyPortalSessionCookieValue(rawCookie);
    if (fromCookie && fromCookie.portal === 'ENTREGADOR') {
      return null;
    }
    return fromCookie;
  }
  return null;
}

export function setPortalSessionCookie(
  req: Request,
  res: Response,
  session: Omit<CustomPortalSession, 'exp'>
): string {
  const isHttps =
    req.secure ||
    String(req.headers['x-forwarded-proto'] ?? '').includes('https');
  // Limpa sempre o cookie legado compartilhado para que um app nunca redirecione/invada outro
  appendSetCookie(res, buildCookieString(SESSION_COOKIE_NAME, '', 0, isHttps));

  // App Entregador NUNCA fica logado em cookie persistente — token efêmero apenas em memória
  if (session.portal === 'ENTREGADOR') {
    return createPortalSessionCookieValue(session, 60 * 60 * 8);
  }
  const ttlSeconds =
    session.portal === 'CLIENTE' ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7;
  const value = createPortalSessionCookieValue(session, ttlSeconds);
  const cookieName = PORTAL_COOKIE_NAMES[session.portal];
  appendSetCookie(res, buildCookieString(cookieName, value, ttlSeconds, isHttps));
  return value;
}

export function clearPortalSessionCookie(
  req: Request,
  res: Response,
  portal?: CustomPortalSession['portal'] | null
) {
  const isHttps =
    req.secure ||
    String(req.headers['x-forwarded-proto'] ?? '').includes('https');
  const targetPortal = portal ?? resolveRequestedPortal(req);
  // Sempre limpa o cookie legado compartilhado
  appendSetCookie(res, buildCookieString(SESSION_COOKIE_NAME, '', 0, isHttps));
  if (targetPortal === 'CLIENTE' || targetPortal === 'LOJA' || targetPortal === 'ADM') {
    appendSetCookie(
      res,
      buildCookieString(PORTAL_COOKIE_NAMES[targetPortal], '', 0, isHttps)
    );
  } else if (!targetPortal) {
    for (const cookieName of Object.values(PORTAL_COOKIE_NAMES)) {
      appendSetCookie(res, buildCookieString(cookieName, '', 0, isHttps));
    }
  }
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const custom = readPortalSessionFromRequest(req);

  if (custom) {
    if (custom.portal === 'CLIENTE' && custom.targetId) {
      const validDevice = await verifyClienteSingleDeviceSessionNonce(
        custom.targetId,
        custom.sessionNonce
      );
      if (!validDevice) {
        clearPortalSessionCookie(req, res, 'CLIENTE');
        res.status(401).json({
          error:
            'Sua conta foi conectada em outro dispositivo. Faça login novamente.',
          code: 'SESSION_REPLACED_OTHER_DEVICE',
        });
        return;
      }
    }
    req.customSession = custom;
    const syntheticUid = `portal:${custom.portal}:${custom.targetId ?? custom.email}`;
    const dbUser = await getOrCreateUser(
      syntheticUid,
      custom.email,
      custom.nome,
      custom.emailVerificado
    );
    req.dbUser = {
      ...dbUser,
      portal: custom.portal,
      emailVerificado:
        custom.emailVerificado || (custom.portal === 'ADM' && custom.isAdmin),
      role: custom.portal === 'ADM' && custom.isAdmin ? 'admin' : 'user',
    };
    req.user = {
      uid: syntheticUid,
      email: custom.email,
      email_verified:
        custom.emailVerificado || (custom.portal === 'ADM' && custom.isAdmin),
      name: custom.nome,
    } as unknown as DecodedIdToken;
    next();
    return;
  }

  const requestedPortal = resolveRequestedPortal(req);
  const bearerToken = extractBearerToken(req);

  // Suporte nativo a Firebase ID Token (JWT de 3 partes) no cabeçalho Authorization: Bearer
  if (bearerToken && bearerToken.split('.').length === 3) {
    try {
      const decoded = await adminAuth.verifyIdToken(bearerToken);
      const emailNorm = String(decoded.email ?? '').trim().toLowerCase();
      if (emailNorm) {
        const portal = requestedPortal ?? 'CLIENTE';
        const isEmailVerified = decoded.email_verified === true;
        let isAdminClaim = false;
        let isSocioClaim = false;
        let canManageMaintenance = false;
        let resolvedTargetId: number | null = null;
        let resolvedCidadeTravada: string | undefined;
        let resolvedPermissoes: string[] | undefined;

        if (portal === 'ADM') {
          if (!isEmailVerified) {
            res.status(403).json({
              error: 'Acesso negado. Esta conta não é administradora.',
              code: 'ADMIN_ACCESS_DENIED',
            });
            return;
          }
          const [admEmailCfg] = await db
            .select({ valor: configuracoes.valor })
            .from(configuracoes)
            .where(eq(configuracoes.chave, 'adm_master_email'))
            .limit(1);
          const masterEmail = String(admEmailCfg?.valor || 'beto.maced@gmail.com')
            .trim()
            .toLowerCase();

          if (emailNorm === masterEmail || emailNorm === 'beto.maced@gmail.com') {
            isAdminClaim = true;
            canManageMaintenance = true;
          } else {
            const allColabs = await db.select().from(colaboradores);
            const matchedColab = allColabs.find(
              (c) => (c.email || '').trim().toLowerCase() === emailNorm && c.ativo
            );
            if (matchedColab) {
              resolvedTargetId = matchedColab.id;
              isAdminClaim = Boolean(matchedColab.isAdmin);
              canManageMaintenance = Boolean(matchedColab.ativo);
              resolvedPermissoes = Array.isArray(matchedColab.permissoes)
                ? matchedColab.permissoes
                : [];
            } else {
              const allSocios = await db.select().from(socios);
              const matchedSocio = allSocios.find(
                (s) => (s.email || '').trim().toLowerCase() === emailNorm && s.ativo
              );
              const lockedCity = String(
                matchedSocio?.cidadeTravada ||
                  matchedSocio?.cidadesRegras?.[0]?.cidade ||
                  ''
              ).trim();
              if (
                matchedSocio &&
                lockedCity &&
                Array.isArray(matchedSocio.permissoes) &&
                matchedSocio.permissoes.length > 0
              ) {
                resolvedTargetId = matchedSocio.id;
                isSocioClaim = true;
                resolvedCidadeTravada = lockedCity;
                resolvedPermissoes = matchedSocio.permissoes;
              } else {
                res.status(403).json({
                  error: 'Acesso negado. Esta conta não é administradora.',
                  code: 'ADMIN_ACCESS_DENIED',
                });
                return;
              }
            }
          }
        }

        const fbCustomSession: CustomPortalSession = {
          portal,
          targetId: resolvedTargetId,
          email: emailNorm,
          nome: String(decoded.name || emailNorm.split('@')[0] || 'Usuário BTMFood'),
          isAdmin: isAdminClaim,
          isSocio: isSocioClaim,
          canManageMaintenance,
          cidadeTravada: resolvedCidadeTravada,
          permissoes: resolvedPermissoes,
          emailVerificado: isEmailVerified || isAdminClaim,
          exp: decoded.exp || Math.floor(Date.now() / 1000) + 3600,
        };
        const dbUser = await getOrCreateUser(
          decoded.uid,
          emailNorm,
          fbCustomSession.nome,
          fbCustomSession.emailVerificado
        );
        req.customSession = fbCustomSession;
        req.dbUser = {
          ...dbUser,
          portal,
          emailVerificado: fbCustomSession.emailVerificado,
          role: isAdminClaim ? 'admin' : 'user',
        };
        req.user = decoded;
        next();
        return;
      }
    } catch {
      // Token Firebase inválido ou expirado — segue para resposta 401
    }
  }

  const cookies = parseCookiesHeader(req.headers.cookie);
  const scopedCookie =
    requestedPortal && requestedPortal !== 'ENTREGADOR'
      ? cookies[PORTAL_COOKIE_NAMES[requestedPortal]]
      : !requestedPortal
      ? cookies[SESSION_COOKIE_NAME]
      : undefined;

  if (bearerToken || scopedCookie) {
    res.status(401).json({
      error: 'Sessão expirada, entre novamente',
      code: 'SESSION_EXPIRED',
    });
    return;
  }

  res.status(401).json({
    error: 'Não autorizado: faça login com E-mail e Senha cadastrados.',
    code: 'UNAUTHORIZED',
  });
};

export const requireVerifiedEmail = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.customSession) {
    res.status(401).json({
      error: 'Sessão expirada, entre novamente',
      code: 'SESSION_EXPIRED',
    });
    return;
  }

  const verified = Boolean(
    req.customSession.emailVerificado ||
      req.dbUser?.emailVerificado ||
      (req.customSession.portal === 'ADM' && req.customSession.isAdmin)
  );

  if (!verified) {
    res.status(403).json({
      error: 'Verifique seu e-mail e clique no link para confirmar',
      code: 'EMAIL_NOT_VERIFIED',
    });
    return;
  }

  next();
};
