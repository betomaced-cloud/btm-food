import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { auth, db } from './firebase.ts';
import { hashPasswordForHistory } from './firestore-password-history.ts';

export const LOJA_COLAB_AUTH_SUFFIX = '.loja-colab@portal.btmfood.app';
export const LOJA_COLAB_PIN_MAX_ATTEMPTS = 3;
export const LOJA_COLAB_PIN_LOCKOUT_MS = 10 * 60 * 1000;

export const COLAB_USERNAME_TOO_SHORT_MSG =
  'usuário muito curto, use pelo menos 8 caracteres';
export const COLAB_USERNAME_TAKEN_MSG =
  'esse usuário já existe, escolha outro';
export const COLAB_USERNAME_AT_MSG =
  'Não use @ no nome de usuário. Use apenas letras minúsculas, números, ponto e underline.';
export const COLAB_USERNAME_SPACE_MSG =
  'Não use espaços no nome de usuário.';
export const COLAB_USERNAME_CHARS_MSG =
  'Use apenas letras minúsculas, números, ponto e underline.';
export const COLAB_PIN_NOT_CONFIGURED_MSG =
  'O dono da loja ainda não criou um PIN de colaborador. Peça para ele configurar em Perfil → Colaboradores.';
export const COLAB_USER_PIN_NOT_CONFIGURED_MSG =
  'Seu PIN individual ainda não foi cadastrado pelo dono da loja. Peça para ele cadastrar em Perfil → Colaboradores.';

export type LojaColaboradorPermissaoKey =
  | 'abrirFecharLoja'
  | 'pausarLoja'
  | 'pausarProdutos'
  | 'gerenciarPedidos'
  | 'usarChat'
  | 'verNotificacoes';

export type LojaColaboradorPermissoes = Record<
  LojaColaboradorPermissaoKey,
  boolean
>;

export const DEFAULT_LOJA_COLABORADOR_PERMISSOES: LojaColaboradorPermissoes = {
  abrirFecharLoja: true,
  pausarLoja: true,
  pausarProdutos: true,
  gerenciarPedidos: true,
  usarChat: true,
  verNotificacoes: true,
};

export const LOJA_COLABORADOR_PERMISSOES_LIST: Array<{
  key: LojaColaboradorPermissaoKey;
  label: string;
  description: string;
}> = [
  {
    key: 'abrirFecharLoja',
    label: 'Abrir e fechar a loja',
    description: 'Permite abrir a loja no início do turno, declarar clima e salvar horário.',
  },
  {
    key: 'pausarLoja',
    label: 'Pausar e despausar a loja',
    description: 'Permite pausar temporariamente e retomar a loja quando pausada.',
  },
  {
    key: 'pausarProdutos',
    label: 'Pausar e despausar produtos do cardápio',
    description: 'Permite ocultar ou reativar produtos sem precisar editar o preço.',
  },
  {
    key: 'gerenciarPedidos',
    label: 'Gerenciar pedidos',
    description: 'Aceitar, preparar, marcar pronto, chamar entregador e concluir pedidos.',
  },
  {
    key: 'usarChat',
    label: 'Usar o chat do pedido',
    description: 'Ler e enviar mensagens no chat com cliente e entregador.',
  },
  {
    key: 'verNotificacoes',
    label: 'Ver e marcar notificações da loja',
    description: 'Visualizar o sininho de avisos e marcar ou limpar notificações.',
  },
];

export function normalizeLojaColaboradorPermissoes(
  raw?: Partial<Record<string, unknown>> | null
): LojaColaboradorPermissoes {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    abrirFecharLoja: src.abrirFecharLoja !== false,
    pausarLoja: src.pausarLoja !== false,
    pausarProdutos: src.pausarProdutos !== false,
    gerenciarPedidos: src.gerenciarPedidos !== false,
    usarChat: src.usarChat !== false,
    verNotificacoes: src.verNotificacoes !== false,
  };
}

export function getLojaColaboradorPermissaoLabel(
  key: LojaColaboradorPermissaoKey
): string {
  return (
    LOJA_COLABORADOR_PERMISSOES_LIST.find((p) => p.key === key)?.label || key
  );
}

export interface LojaColaboradorRecord {
  id: string;
  lojaId: number;
  nome: string;
  username: string;
  authUid: string;
  authEmail: string;
  credVersion: number;
  passwordHash: string;
  passwordSalt: string;
  ativo: boolean;
  permissoes?: LojaColaboradorPermissoes;
  createdAt: string;
  updatedAt: string;
}

export interface LojaColaboradorPublic {
  id: string;
  lojaId: number;
  nome: string;
  username: string;
  authUid: string;
  authEmail: string;
  credVersion: number;
  ativo: boolean;
  permissoes: LojaColaboradorPermissoes;
  createdAt: string;
  updatedAt: string;
}

export interface LojaColaboradorPinStatus {
  hasPin: boolean;
  failedAttempts: number;
  locked: boolean;
  lockedUntil: string | null;
  remainingLockMs: number;
}

export interface LojaColaboradorPinVerifyResult {
  ok: boolean;
  verified: boolean;
  hasPin?: boolean;
  locked?: boolean;
  lockedUntil?: string | null;
  remainingLockMs?: number;
  attemptsLeft?: number;
  error?: string;
}

export interface LojaHistoricoEntry {
  id: string;
  lojaId: number;
  actorTipo: 'DONO' | 'LOJA' | 'ADM' | 'COLABORADOR';
  actorNome: string;
  actorUsername?: string;
  acao: string;
  descricao: string;
  horaLabel: string;
  dataLabel: string;
  createdAt: string;
  createdAtMs: number;
}

export interface LojaActorIdentity {
  tipo: 'DONO' | 'LOJA' | 'ADM' | 'COLABORADOR';
  nome: string;
  username?: string;
}

export function isLojaColaboradorAuthEmail(email: string | null | undefined): boolean {
  const clean = String(email ?? '').trim().toLowerCase();
  return clean.endsWith(LOJA_COLAB_AUTH_SUFFIX);
}

export function normalizeLojaColaboradorUsername(raw: string): string {
  return String(raw ?? '').trim().toLowerCase();
}

export function validateLojaColaboradorUsername(raw: string): {
  valid: boolean;
  username: string;
  error: string | null;
} {
  const rawStr = String(raw ?? '');
  if (!rawStr.trim()) {
    return { valid: false, username: '', error: 'Informe um nome de usuário.' };
  }
  if (rawStr.includes('@')) {
    return {
      valid: false,
      username: rawStr.trim().toLowerCase(),
      error: COLAB_USERNAME_AT_MSG,
    };
  }
  if (/\s/.test(rawStr)) {
    return {
      valid: false,
      username: rawStr.trim().toLowerCase(),
      error: COLAB_USERNAME_SPACE_MSG,
    };
  }
  if (!/^[a-z0-9._]+$/.test(rawStr)) {
    return {
      valid: false,
      username: rawStr.trim().toLowerCase(),
      error: COLAB_USERNAME_CHARS_MSG,
    };
  }
  if (rawStr.length < 8) {
    return {
      valid: false,
      username: rawStr,
      error: COLAB_USERNAME_TOO_SHORT_MSG,
    };
  }
  if (rawStr.length > 40) {
    return {
      valid: false,
      username: rawStr,
      error: 'Nome de usuário muito longo (máximo 40 caracteres).',
    };
  }
  return { valid: true, username: rawStr, error: null };
}

export const COLAB_PASSWORD_SIMILAR_MSG =
  'Essa senha é muito fácil de adivinhar. Não use o nome nem o usuário na senha.';

export interface LojaColaboradorPasswordContext {
  nome?: string;
  username?: string;
  lojaNome?: string;
}

function normalizeForSimilarity(raw: string): string {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\s._-]+/g, '');
}

function collectForbiddenPasswordTerms(
  context?: LojaColaboradorPasswordContext
): string[] {
  if (!context) return [];
  const terms = new Set<string>();
  const sources = [context.nome, context.username, context.lojaNome];

  for (const source of sources) {
    const raw = String(source ?? '').trim();
    if (!raw) continue;

    const fullNorm = normalizeForSimilarity(raw);
    if (fullNorm.length >= 3) {
      terms.add(fullNorm);
    }

    const parts = raw.split(/[\s._-]+/);
    for (const part of parts) {
      const partNorm = normalizeForSimilarity(part);
      if (partNorm.length >= 3) {
        terms.add(partNorm);
      }
    }
  }

  return Array.from(terms);
}

export function validateLojaColaboradorPassword(
  raw: string,
  context?: LojaColaboradorPasswordContext
): {
  valid: boolean;
  hasMinLength: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
  isTooSimilar: boolean;
  missing: string[];
  error: string | null;
} {
  const value = String(raw ?? '');
  const hasMinLength = value.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(value);
  const hasNumber = /\d/.test(value);

  const normPassword = normalizeForSimilarity(value);
  const forbiddenTerms = collectForbiddenPasswordTerms(context);
  const isTooSimilar =
    normPassword.length > 0 &&
    forbiddenTerms.some((term) => normPassword.includes(term));

  const missing: string[] = [];
  if (!hasMinLength) missing.push('mínimo 8 caracteres');
  if (!hasLetter) missing.push('pelo menos 1 letra');
  if (!hasNumber) missing.push('pelo menos 1 número');

  const valid = hasMinLength && hasLetter && hasNumber && !isTooSimilar;
  const error = valid
    ? null
    : isTooSimilar
    ? COLAB_PASSWORD_SIMILAR_MSG
    : `Falta: ${missing.join(', ')}.`;

  return {
    valid,
    hasMinLength,
    hasLetter,
    hasNumber,
    isTooSimilar,
    missing,
    error,
  };
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateRandomHex(byteCount = 16): string {
  const arr = new Uint8Array(byteCount);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < byteCount; i++) {
      arr[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytesToHex(arr);
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Gera hash seguro PBKDF2-SHA256 com salt aleatório (nunca armazena senha ou PIN em texto puro).
 */
export async function hashColabSecret(
  secret: string,
  saltHex: string
): Promise<string> {
  const normalized = String(secret ?? '');
  try {
    if (
      typeof crypto !== 'undefined' &&
      crypto.subtle &&
      typeof TextEncoder !== 'undefined'
    ) {
      const enc = new TextEncoder();
      const keyMaterial = await crypto.subtle.importKey(
        'raw',
        enc.encode(normalized),
        'PBKDF2',
        false,
        ['deriveBits']
      );
      const saltBytes = new Uint8Array(
        (saltHex.match(/.{1,2}/g) || []).map((h) => parseInt(h, 16))
      );
      const bits = await crypto.subtle.deriveBits(
        {
          name: 'PBKDF2',
          salt: saltBytes,
          iterations: 100000,
          hash: 'SHA-256',
        },
        keyMaterial,
        256
      );
      return `pbkdf2_v1$${bytesToHex(new Uint8Array(bits))}`;
    }
  } catch {
    // fallback abaixo se Web Crypto PBKDF2 não estiver disponível
  }
  const fallback = await hashPasswordForHistory(`btm-colab:${saltHex}`, normalized);
  return `sha256_v1$${fallback}`;
}

export async function verifyColabSecret(
  secret: string,
  saltHex: string,
  storedHash: string
): Promise<boolean> {
  if (!saltHex || !storedHash) return false;
  const computed = await hashColabSecret(secret, saltHex);
  return constantTimeEqual(computed, storedHash);
}

function getSecondaryAuthApp(): FirebaseApp {
  const name = 'btm-colab-provisioner';
  const existing = getApps().find((a) => a.name === name);
  if (existing) return existing;
  return initializeApp(firebaseConfig, name);
}

function buildColabAuthEmail(username: string): string {
  const nonce = generateRandomHex(6);
  return `${username}.${nonce}${LOJA_COLAB_AUTH_SUFFIX}`;
}

function getNowFormatted(): {
  iso: string;
  ms: number;
  horaLabel: string;
  dataLabel: string;
} {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const mo = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = String(now.getFullYear());
  return {
    iso: now.toISOString(),
    ms: now.getTime(),
    horaLabel: `${hh}:${mm}`,
    dataLabel: `${dd}/${mo}/${yyyy}`,
  };
}

/**
 * Registra uma ação importante no histórico imutável da loja (salvo no Firestore).
 * Resolve automaticamente a identidade real do colaborador a partir da sessão autenticada.
 * Falhas de rede não bloqueiam operações principais da loja.
 */
export async function appendLojaHistorico(params: {
  lojaId: number;
  actor: LojaActorIdentity;
  acao: string;
  descricao: string;
  isAutomatic?: boolean;
  dedupKey?: string;
}): Promise<void> {
  const cleanLojaId = Number(params.lojaId);
  if (!Number.isFinite(cleanLojaId) || cleanLojaId <= 0) return;

  const isAutomatic = Boolean(params.isAutomatic);
  let normalizedTipo: LojaHistoricoEntry['actorTipo'] =
    params.actor.tipo === 'COLABORADOR'
      ? 'COLABORADOR'
      : params.actor.tipo === 'ADM'
      ? 'ADM'
      : 'LOJA';
  let resolvedNome =
    normalizedTipo === 'COLABORADOR'
      ? params.actor.nome.trim() || 'Colaborador'
      : normalizedTipo === 'ADM'
      ? 'ADM'
      : 'Loja';
  let resolvedUsername =
    normalizedTipo === 'COLABORADOR'
      ? (params.actor.username || '').trim().toLowerCase()
      : '';

  // Garante que quem fez é sempre quem está autenticado no servidor/Firebase Auth
  const currentUser = auth.currentUser;
  if (currentUser && isLojaColaboradorAuthEmail(currentUser.email)) {
    const authColab = await resolveActiveLojaColaboradorByAuthUid(
      currentUser.uid
    );
    if (authColab && authColab.lojaId === cleanLojaId) {
      normalizedTipo = 'COLABORADOR';
      resolvedNome = authColab.nome.trim() || authColab.username;
      resolvedUsername = authColab.username.trim().toLowerCase();
    }
  }

  const { iso, ms, horaLabel, dataLabel } = getNowFormatted();
  const safeDedup = String(params.dedupKey || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .slice(0, 64);
  const entryId = safeDedup
    ? `h_${cleanLojaId}_${safeDedup}`
    : `h_${cleanLojaId}_${ms}_${generateRandomHex(4)}`;

  const cleanDesc = params.descricao.trim();
  const usernamePart =
    normalizedTipo === 'COLABORADOR' && resolvedUsername
      ? ` (${resolvedUsername})`
      : '';
  const fullDesc = isAutomatic
    ? `${horaLabel} - ${cleanDesc}`
    : `${horaLabel} - ${resolvedNome}${usernamePart} ${cleanDesc}`;

  const payload: LojaHistoricoEntry = {
    id: entryId,
    lojaId: cleanLojaId,
    actorTipo: normalizedTipo,
    actorNome: resolvedNome,
    ...(normalizedTipo === 'COLABORADOR' && resolvedUsername
      ? { actorUsername: resolvedUsername }
      : {}),
    acao: params.acao.trim().slice(0, 60),
    descricao: fullDesc.slice(0, 400),
    horaLabel,
    dataLabel,
    createdAt: iso,
    createdAtMs: ms,
  };
  try {
    await setDoc(doc(db, 'loja_historico', entryId), payload);
  } catch (err) {
    // Se já existe um registro automático com o mesmo dedupKey (criado por outro aparelho/aba), ignora silenciosamente
    const code =
      err && typeof err === 'object' && 'code' in err
        ? String((err as { code?: unknown }).code || '')
        : '';
    if (
      safeDedup &&
      (code.includes('already-exists') || code.includes('permission-denied'))
    ) {
      return;
    }
    console.warn('Não foi possível registrar no histórico da loja:', err);
  }
}

export async function listLojaHistorico(
  lojaId: number,
  maxItems = 250
): Promise<LojaHistoricoEntry[]> {
  const cleanLojaId = Number(lojaId);
  if (!Number.isFinite(cleanLojaId) || cleanLojaId <= 0) return [];
  const snap = await getDocs(
    query(
      collection(db, 'loja_historico'),
      where('lojaId', '==', cleanLojaId),
      limit(Math.max(1, Math.min(500, maxItems)))
    )
  );
  return snap.docs
    .map((d) => d.data() as LojaHistoricoEntry)
    .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0));
}

export function subscribeLojaHistorico(
  lojaId: number,
  onEntries: (entries: LojaHistoricoEntry[]) => void,
  onError?: (err: Error) => void,
  maxItems = 250
): () => void {
  const cleanLojaId = Number(lojaId);
  if (!Number.isFinite(cleanLojaId) || cleanLojaId <= 0) {
    onEntries([]);
    return () => {};
  }
  const q = query(
    collection(db, 'loja_historico'),
    where('lojaId', '==', cleanLojaId),
    limit(Math.max(1, Math.min(500, maxItems)))
  );
  return onSnapshot(
    q,
    (snap) => {
      const sorted = snap.docs
        .map((d) => d.data() as LojaHistoricoEntry)
        .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0));
      onEntries(sorted);
    },
    (err) => {
      onError?.(
        err instanceof Error
          ? err
          : new Error('Não foi possível carregar o histórico.')
      );
    }
  );
}

export async function checkLojaColaboradorUsernameAvailable(
  rawUsername: string
): Promise<{
  available: boolean;
  error: string | null;
}> {
  const check = validateLojaColaboradorUsername(rawUsername);
  if (!check.valid) {
    return { available: false, error: check.error };
  }
  const snap = await getDoc(doc(db, 'loja_colaborador_usernames', check.username));
  if (snap.exists()) {
    return { available: false, error: COLAB_USERNAME_TAKEN_MSG };
  }
  return { available: true, error: null };
}

export async function listLojaColaboradores(
  lojaId: number
): Promise<LojaColaboradorPublic[]> {
  const cleanLojaId = Number(lojaId);
  if (!Number.isFinite(cleanLojaId) || cleanLojaId <= 0) return [];
  const snap = await getDocs(
    query(
      collection(db, 'loja_colaboradores'),
      where('lojaId', '==', cleanLojaId),
      limit(100)
    )
  );
  return snap.docs
    .map((d) => {
      const data = d.data() as LojaColaboradorRecord;
      return {
        id: data.id || d.id,
        lojaId: Number(data.lojaId),
        nome: String(data.nome || ''),
        username: String(data.username || ''),
        authUid: String(data.authUid || ''),
        authEmail: String(data.authEmail || ''),
        credVersion: Number(data.credVersion || 1),
        ativo: Boolean(data.ativo),
        permissoes: normalizeLojaColaboradorPermissoes(data.permissoes),
        createdAt: String(data.createdAt || ''),
        updatedAt: String(data.updatedAt || ''),
      } as LojaColaboradorPublic;
    })
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

async function provisionSecondaryAuthUser(
  authEmail: string,
  password: string
): Promise<string> {
  const secondaryApp = getSecondaryAuthApp();
  const secondaryAuth = getAuth(secondaryApp);
  const cred = await createUserWithEmailAndPassword(secondaryAuth, authEmail, password);
  const uid = cred.user.uid;
  await firebaseSignOut(secondaryAuth).catch(() => {});
  return uid;
}

export async function createLojaColaborador(params: {
  lojaId: number;
  lojaNome?: string;
  nome: string;
  username: string;
  password: string;
}): Promise<LojaColaboradorPublic> {
  const cleanNome = params.nome.trim();
  if (cleanNome.length < 2) {
    throw new Error('Informe o nome do colaborador.');
  }
  const userCheck = validateLojaColaboradorUsername(params.username);
  if (!userCheck.valid) {
    throw new Error(userCheck.error || 'Nome de usuário inválido.');
  }
  const cleanPassword = String(params.password ?? '');
  const passwordCheck = validateLojaColaboradorPassword(cleanPassword, {
    nome: cleanNome,
    username: userCheck.username,
    lojaNome: params.lojaNome,
  });
  if (!passwordCheck.valid) {
    throw new Error(
      passwordCheck.error ||
        'A senha do colaborador precisa ter pelo menos 8 caracteres, com letra e número.'
    );
  }
  const avail = await checkLojaColaboradorUsernameAvailable(userCheck.username);
  if (!avail.available) {
    throw new Error(avail.error || COLAB_USERNAME_TAKEN_MSG);
  }

  const authEmail = buildColabAuthEmail(userCheck.username);
  const authUid = await provisionSecondaryAuthUser(authEmail, cleanPassword);

  const saltHex = generateRandomHex(16);
  const passwordHash = await hashColabSecret(cleanPassword, saltHex);
  const nowIso = new Date().toISOString();
  const colabId = `c_${params.lojaId}_${Date.now()}_${generateRandomHex(4)}`;

  const defaultPermissoes: LojaColaboradorPermissoes = {
    ...DEFAULT_LOJA_COLABORADOR_PERMISSOES,
  };

  const record: LojaColaboradorRecord = {
    id: colabId,
    lojaId: Number(params.lojaId),
    nome: cleanNome.slice(0, 120),
    username: userCheck.username,
    authUid,
    authEmail,
    credVersion: 1,
    passwordHash,
    passwordSalt: saltHex,
    ativo: true,
    permissoes: defaultPermissoes,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const batch = writeBatch(db);
  batch.set(doc(db, 'loja_colaboradores', colabId), record);
  batch.set(doc(db, 'loja_colaborador_usernames', userCheck.username), {
    username: userCheck.username,
    lojaId: Number(params.lojaId),
    colabId,
    authEmail,
    ativo: true,
    updatedAt: nowIso,
  });
  batch.set(doc(db, 'loja_colaborador_auth', authUid), {
    authUid,
    lojaId: Number(params.lojaId),
    colabId,
    username: userCheck.username,
    ativo: true,
    permissoes: defaultPermissoes,
    updatedAt: nowIso,
  });
  await batch.commit();

  await appendLojaHistorico({
    lojaId: params.lojaId,
    actor: { tipo: 'DONO', nome: 'Dono' },
    acao: 'COLABORADOR_CRIADO',
    descricao: `cadastrou o colaborador ${cleanNome} (${userCheck.username})`,
  });

  return {
    id: record.id,
    lojaId: record.lojaId,
    nome: record.nome,
    username: record.username,
    authUid: record.authUid,
    authEmail: record.authEmail,
    credVersion: record.credVersion,
    ativo: record.ativo,
    permissoes: defaultPermissoes,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export async function changeLojaColaboradorPassword(params: {
  lojaId: number;
  lojaNome?: string;
  colab: LojaColaboradorPublic;
  newPassword: string;
}): Promise<LojaColaboradorPublic> {
  const cleanPassword = String(params.newPassword ?? '');
  const passwordCheck = validateLojaColaboradorPassword(cleanPassword, {
    nome: params.colab.nome,
    username: params.colab.username,
    lojaNome: params.lojaNome,
  });
  if (!passwordCheck.valid) {
    throw new Error(
      passwordCheck.error ||
        'A nova senha precisa ter pelo menos 8 caracteres, com letra e número.'
    );
  }

  const nextAuthEmail = buildColabAuthEmail(params.colab.username);
  const nextAuthUid = await provisionSecondaryAuthUser(nextAuthEmail, cleanPassword);
  const saltHex = generateRandomHex(16);
  const passwordHash = await hashColabSecret(cleanPassword, saltHex);
  const nowIso = new Date().toISOString();
  const nextVersion = Number(params.colab.credVersion || 1) + 1;

  const batch = writeBatch(db);
  batch.update(doc(db, 'loja_colaboradores', params.colab.id), {
    authUid: nextAuthUid,
    authEmail: nextAuthEmail,
    credVersion: nextVersion,
    passwordHash,
    passwordSalt: saltHex,
    updatedAt: nowIso,
  });
  batch.update(doc(db, 'loja_colaborador_usernames', params.colab.username), {
    authEmail: nextAuthEmail,
    updatedAt: nowIso,
  });
  const preservedPermissoes = normalizeLojaColaboradorPermissoes(
    params.colab.permissoes
  );
  batch.set(doc(db, 'loja_colaborador_auth', nextAuthUid), {
    authUid: nextAuthUid,
    lojaId: Number(params.lojaId),
    colabId: params.colab.id,
    username: params.colab.username,
    ativo: Boolean(params.colab.ativo),
    permissoes: preservedPermissoes,
    updatedAt: nowIso,
  });
  if (params.colab.authUid && params.colab.authUid !== nextAuthUid) {
    batch.delete(doc(db, 'loja_colaborador_auth', params.colab.authUid));
  }
  await batch.commit();

  await appendLojaHistorico({
    lojaId: params.lojaId,
    actor: { tipo: 'DONO', nome: 'Dono' },
    acao: 'COLABORADOR_SENHA',
    descricao: `trocou a senha do colaborador ${params.colab.nome}`,
  });

  return {
    ...params.colab,
    authUid: nextAuthUid,
    authEmail: nextAuthEmail,
    credVersion: nextVersion,
    updatedAt: nowIso,
  };
}

export async function toggleLojaColaboradorAtivo(params: {
  lojaId: number;
  colab: LojaColaboradorPublic;
  nextAtivo: boolean;
}): Promise<LojaColaboradorPublic> {
  const nowIso = new Date().toISOString();
  const batch = writeBatch(db);
  batch.update(doc(db, 'loja_colaboradores', params.colab.id), {
    ativo: params.nextAtivo,
    updatedAt: nowIso,
  });
  batch.update(doc(db, 'loja_colaborador_usernames', params.colab.username), {
    ativo: params.nextAtivo,
    updatedAt: nowIso,
  });
  if (params.colab.authUid) {
    batch.update(doc(db, 'loja_colaborador_auth', params.colab.authUid), {
      ativo: params.nextAtivo,
      updatedAt: nowIso,
    });
  }
  await batch.commit();

  await appendLojaHistorico({
    lojaId: params.lojaId,
    actor: { tipo: 'DONO', nome: 'Dono' },
    acao: params.nextAtivo ? 'COLABORADOR_ATIVADO' : 'COLABORADOR_DESATIVADO',
    descricao: params.nextAtivo
      ? `reativou o colaborador ${params.colab.nome}`
      : `desativou o colaborador ${params.colab.nome}`,
  });

  return {
    ...params.colab,
    ativo: params.nextAtivo,
    updatedAt: nowIso,
  };
}

export async function updateLojaColaboradorPermissao(params: {
  lojaId: number;
  colab: LojaColaboradorPublic;
  permissao: LojaColaboradorPermissaoKey;
  enabled: boolean;
}): Promise<LojaColaboradorPublic> {
  const nowIso = new Date().toISOString();
  const nextPermissoes: LojaColaboradorPermissoes = {
    ...normalizeLojaColaboradorPermissoes(params.colab.permissoes),
    [params.permissao]: Boolean(params.enabled),
  };

  const batch = writeBatch(db);
  batch.update(doc(db, 'loja_colaboradores', params.colab.id), {
    permissoes: nextPermissoes,
    updatedAt: nowIso,
  });
  if (params.colab.authUid) {
    batch.set(
      doc(db, 'loja_colaborador_auth', params.colab.authUid),
      {
        authUid: params.colab.authUid,
        lojaId: Number(params.lojaId),
        colabId: params.colab.id,
        username: params.colab.username,
        ativo: Boolean(params.colab.ativo),
        permissoes: nextPermissoes,
        updatedAt: nowIso,
      },
      { merge: true }
    );
  }
  await batch.commit();

  const permLabel = getLojaColaboradorPermissaoLabel(params.permissao);
  await appendLojaHistorico({
    lojaId: params.lojaId,
    actor: { tipo: 'DONO', nome: 'Dono' },
    acao: 'PERMISSAO_ALTERADA',
    descricao: `${params.enabled ? 'ligou' : 'desligou'} a permissão "${permLabel}" de ${params.colab.nome} (${params.colab.username})`,
  });

  return {
    ...params.colab,
    permissoes: nextPermissoes,
    updatedAt: nowIso,
  };
}

export function subscribeLojaColaboradorPermissoes(
  authUid: string,
  onUpdate: (state: { ativo: boolean; permissoes: LojaColaboradorPermissoes }) => void
): () => void {
  const cleanUid = String(authUid || '').trim();
  if (!cleanUid) return () => {};
  return onSnapshot(
    doc(db, 'loja_colaborador_auth', cleanUid),
    (snap) => {
      if (!snap.exists()) {
        onUpdate({
          ativo: false,
          permissoes: {
            abrirFecharLoja: false,
            pausarLoja: false,
            pausarProdutos: false,
            gerenciarPedidos: false,
            usarChat: false,
            verNotificacoes: false,
          },
        });
        return;
      }
      const data = snap.data() as {
        ativo?: boolean;
        permissoes?: Partial<Record<string, unknown>>;
      };
      onUpdate({
        ativo: data.ativo === true,
        permissoes: normalizeLojaColaboradorPermissoes(data.permissoes),
      });
    },
    (err) => {
      console.error(
        'Erro ao sincronizar permissões do colaborador:',
        err instanceof Error ? err.message : String(err)
      );
    }
  );
}

export async function deleteLojaColaborador(params: {
  lojaId: number;
  colab: LojaColaboradorPublic;
}): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'loja_colaboradores', params.colab.id));
  batch.delete(doc(db, 'loja_colaborador_usernames', params.colab.username));
  batch.delete(doc(db, 'loja_colaborador_user_pins', params.colab.id));
  if (params.colab.authUid) {
    batch.delete(doc(db, 'loja_colaborador_auth', params.colab.authUid));
  }
  await batch.commit();

  // Histórico NUNCA é apagado: o registro permanece com o nome do colaborador
  await appendLojaHistorico({
    lojaId: params.lojaId,
    actor: { tipo: 'DONO', nome: 'Dono' },
    acao: 'COLABORADOR_EXCLUIDO',
    descricao: `excluiu o colaborador ${params.colab.nome} (${params.colab.username})`,
  });
}

export async function loginLojaColaborador(
  rawUsername: string,
  password: string
): Promise<{
  lojaId: number;
  colabId: string;
  nome: string;
  username: string;
  authUid: string;
  authEmail: string;
}> {
  const userCheck = validateLojaColaboradorUsername(rawUsername);
  if (!userCheck.valid) {
    throw new Error(userCheck.error || 'Nome de usuário inválido.');
  }
  if (!password) {
    throw new Error('Informe sua senha.');
  }

  const lookupSnap = await getDoc(
    doc(db, 'loja_colaborador_usernames', userCheck.username)
  );
  if (!lookupSnap.exists()) {
    throw new Error('Usuário ou senha incorretos.');
  }
  const lookup = lookupSnap.data() as {
    lojaId?: number;
    colabId?: string;
    authEmail?: string;
    ativo?: boolean;
  };
  if (lookup.ativo === false) {
    throw new Error(
      'Este acesso de colaborador está desativado. Peça ao dono da loja para reativar.'
    );
  }
  if (!lookup.authEmail || !lookup.colabId || !lookup.lojaId) {
    throw new Error('Usuário ou senha incorretos.');
  }

  let cred;
  try {
    cred = await signInWithEmailAndPassword(auth, lookup.authEmail, password);
  } catch {
    throw new Error('Usuário ou senha incorretos.');
  }

  const colabSnap = await getDoc(doc(db, 'loja_colaboradores', lookup.colabId));
  if (!colabSnap.exists()) {
    await firebaseSignOut(auth).catch(() => {});
    throw new Error('Este acesso de colaborador foi excluído.');
  }
  const colab = colabSnap.data() as LojaColaboradorRecord;
  if (!colab.ativo) {
    await firebaseSignOut(auth).catch(() => {});
    throw new Error(
      'Este acesso de colaborador está desativado. Peça ao dono da loja para reativar.'
    );
  }
  if (colab.authUid !== cred.user.uid) {
    await firebaseSignOut(auth).catch(() => {});
    throw new Error('A senha deste colaborador foi alterada. Use a nova senha.');
  }

  return {
    lojaId: Number(colab.lojaId),
    colabId: colab.id || colabSnap.id,
    nome: String(colab.nome || userCheck.username),
    username: String(colab.username || userCheck.username),
    authUid: cred.user.uid,
    authEmail: String(colab.authEmail || lookup.authEmail),
  };
}

export async function resolveActiveLojaColaboradorByAuthUid(
  uid: string
): Promise<{
  lojaId: number;
  colabId: string;
  nome: string;
  username: string;
  ativo: boolean;
} | null> {
  if (!uid) return null;
  try {
    const authSnap = await getDoc(doc(db, 'loja_colaborador_auth', uid));
    if (!authSnap.exists()) return null;
    const authData = authSnap.data() as {
      lojaId?: number;
      colabId?: string;
      username?: string;
      ativo?: boolean;
    };
    if (!authData.ativo || !authData.colabId || !authData.lojaId) return null;
    const colabSnap = await getDoc(doc(db, 'loja_colaboradores', authData.colabId));
    if (!colabSnap.exists()) return null;
    const colab = colabSnap.data() as LojaColaboradorRecord;
    if (!colab.ativo || colab.authUid !== uid) return null;
    return {
      lojaId: Number(colab.lojaId),
      colabId: colab.id || colabSnap.id,
      nome: String(colab.nome || authData.username || 'Colaborador'),
      username: String(colab.username || authData.username || ''),
      ativo: true,
    };
  } catch {
    return null;
  }
}

export async function getLojaColaboradorPinStatus(
  lojaId: number
): Promise<LojaColaboradorPinStatus> {
  const snap = await getDoc(doc(db, 'loja_colaborador_pins', String(lojaId)));
  if (!snap.exists()) {
    return {
      hasPin: false,
      failedAttempts: 0,
      locked: false,
      lockedUntil: null,
      remainingLockMs: 0,
    };
  }
  const data = snap.data() as {
    pinHash?: string;
    pinSalt?: string;
    failedAttempts?: number;
    lockedUntil?: string | null;
  };
  const hasPin = Boolean(data.pinHash && data.pinSalt);
  const nowMs = Date.now();
  const lockedUntilIso = data.lockedUntil ? String(data.lockedUntil) : null;
  const lockedUntilMs = lockedUntilIso ? Date.parse(lockedUntilIso) : NaN;
  const isLocked = Number.isFinite(lockedUntilMs) && lockedUntilMs > nowMs;
  const remainingLockMs = isLocked ? Math.max(0, lockedUntilMs - nowMs) : 0;
  const failedAttempts = isLocked
    ? Math.max(LOJA_COLAB_PIN_MAX_ATTEMPTS, Number(data.failedAttempts ?? 3))
    : lockedUntilIso && Number.isFinite(lockedUntilMs) && lockedUntilMs <= nowMs
    ? 0
    : Math.max(0, Number(data.failedAttempts ?? 0));
  return {
    hasPin,
    failedAttempts,
    locked: isLocked,
    lockedUntil: isLocked ? lockedUntilIso : null,
    remainingLockMs,
  };
}

export async function saveLojaColaboradorPin(
  lojaId: number,
  rawPin: string
): Promise<void> {
  const pin = String(rawPin ?? '').replace(/\D/g, '').trim();
  if (!/^\d{4}$/.test(pin)) {
    throw new Error('Informe um PIN de colaborador com exatamente 4 números.');
  }

  // Garante que o PIN de colaborador é diferente do PIN do dono
  try {
    const ownerPinSnap = await getDoc(doc(db, 'loja_pins', String(lojaId)));
    if (ownerPinSnap.exists()) {
      const ownerPinHash = String(
        (ownerPinSnap.data() as { pinHash?: string }).pinHash ?? ''
      ).trim();
      if (ownerPinHash) {
        const candidateOwnerHash = await hashPasswordForHistory(
          `loja-panel-pin:${lojaId}`,
          pin
        );
        if (constantTimeEqual(candidateOwnerHash, ownerPinHash)) {
          throw new Error(
            'O PIN de colaborador precisa ser diferente do PIN do dono.'
          );
        }
      }
    }
  } catch (err) {
    if (
      err instanceof Error &&
      err.message.includes('diferente do PIN do dono')
    ) {
      throw err;
    }
  }

  const saltHex = generateRandomHex(16);
  const pinHash = await hashColabSecret(pin, saltHex);
  const nowIso = new Date().toISOString();
  await setDoc(doc(db, 'loja_colaborador_pins', String(lojaId)), {
    lojaId: Number(lojaId),
    pinHash,
    pinSalt: saltHex,
    failedAttempts: 0,
    lockedUntil: null,
    updatedAt: nowIso,
    createdAt: nowIso,
  });

  await appendLojaHistorico({
    lojaId,
    actor: { tipo: 'DONO', nome: 'Dono' },
    acao: 'PIN_COLABORADOR',
    descricao: 'definiu/atualizou o PIN de colaborador',
  });
}

export async function verifyLojaColaboradorPin(
  lojaId: number,
  rawPin: string
): Promise<LojaColaboradorPinVerifyResult> {
  const pinRef = doc(db, 'loja_colaborador_pins', String(lojaId));
  const snap = await getDoc(pinRef);
  if (!snap.exists()) {
    return {
      ok: false,
      verified: false,
      hasPin: false,
      error: COLAB_PIN_NOT_CONFIGURED_MSG,
    };
  }
  const data = snap.data() as {
    pinHash?: string;
    pinSalt?: string;
    failedAttempts?: number;
    lockedUntil?: string | null;
  };
  if (!data.pinHash || !data.pinSalt) {
    return {
      ok: false,
      verified: false,
      hasPin: false,
      error: COLAB_PIN_NOT_CONFIGURED_MSG,
    };
  }

  const nowMs = Date.now();
  const prevLockedUntilIso = data.lockedUntil ? String(data.lockedUntil) : null;
  const prevLockedUntilMs = prevLockedUntilIso ? Date.parse(prevLockedUntilIso) : NaN;
  if (Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs > nowMs) {
    return {
      ok: false,
      verified: false,
      locked: true,
      lockedUntil: prevLockedUntilIso,
      remainingLockMs: Math.max(0, prevLockedUntilMs - nowMs),
      attemptsLeft: 0,
      error: 'PIN de colaborador bloqueado temporariamente. Tente novamente mais tarde.',
    };
  }

  const pin = String(rawPin ?? '').replace(/\D/g, '').trim();
  const matched =
    /^\d{4}$/.test(pin) &&
    (await verifyColabSecret(pin, data.pinSalt, data.pinHash));

  if (matched) {
    await updateDoc(pinRef, {
      failedAttempts: 0,
      lockedUntil: null,
      lastVerifiedAt: new Date().toISOString(),
    }).catch(() => {});
    return {
      ok: true,
      verified: true,
      locked: false,
      lockedUntil: null,
      remainingLockMs: 0,
    };
  }

  const currentAttempts =
    prevLockedUntilIso && Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs <= nowMs
      ? 0
      : Number(data.failedAttempts ?? 0);
  const nextAttempts = currentAttempts + 1;
  const shouldLock = nextAttempts >= LOJA_COLAB_PIN_MAX_ATTEMPTS;
  const lockedUntil = shouldLock
    ? new Date(nowMs + LOJA_COLAB_PIN_LOCKOUT_MS).toISOString()
    : null;

  await updateDoc(pinRef, {
    failedAttempts: nextAttempts,
    lockedUntil,
  }).catch(() => {});

  return {
    ok: false,
    verified: false,
    locked: shouldLock,
    lockedUntil,
    remainingLockMs: shouldLock ? LOJA_COLAB_PIN_LOCKOUT_MS : 0,
    attemptsLeft: Math.max(0, LOJA_COLAB_PIN_MAX_ATTEMPTS - nextAttempts),
    error: shouldLock
      ? 'PIN incorreto 3 vezes. Bloqueado por 10 minutos.'
      : 'PIN incorreto, tente novamente',
  };
}

export async function getLojaColaboradoresPinMap(
  lojaId: number
): Promise<Record<string, boolean>> {
  const cleanLojaId = Number(lojaId);
  if (!Number.isFinite(cleanLojaId) || cleanLojaId <= 0) return {};
  const snap = await getDocs(
    query(
      collection(db, 'loja_colaborador_user_pins'),
      where('lojaId', '==', cleanLojaId),
      limit(100)
    )
  );
  const map: Record<string, boolean> = {};
  for (const d of snap.docs) {
    const data = d.data() as {
      colabId?: string;
      pinHash?: string;
      pinSalt?: string;
    };
    const key = String(data.colabId || d.id);
    map[key] = Boolean(data.pinHash && data.pinSalt);
  }
  return map;
}

export async function getLojaColaboradorUserPinStatus(
  colabId: string
): Promise<LojaColaboradorPinStatus> {
  const cleanId = String(colabId ?? '').trim();
  if (!cleanId) {
    return {
      hasPin: false,
      failedAttempts: 0,
      locked: false,
      lockedUntil: null,
      remainingLockMs: 0,
    };
  }
  const snap = await getDoc(doc(db, 'loja_colaborador_user_pins', cleanId));
  if (!snap.exists()) {
    return {
      hasPin: false,
      failedAttempts: 0,
      locked: false,
      lockedUntil: null,
      remainingLockMs: 0,
    };
  }
  const data = snap.data() as {
    pinHash?: string;
    pinSalt?: string;
    failedAttempts?: number;
    lockedUntil?: string | null;
  };
  const hasPin = Boolean(data.pinHash && data.pinSalt);
  const nowMs = Date.now();
  const lockedUntilIso = data.lockedUntil ? String(data.lockedUntil) : null;
  const lockedUntilMs = lockedUntilIso ? Date.parse(lockedUntilIso) : NaN;
  const isLocked = Number.isFinite(lockedUntilMs) && lockedUntilMs > nowMs;
  const remainingLockMs = isLocked ? Math.max(0, lockedUntilMs - nowMs) : 0;
  const failedAttempts = isLocked
    ? Math.max(LOJA_COLAB_PIN_MAX_ATTEMPTS, Number(data.failedAttempts ?? 3))
    : lockedUntilIso && Number.isFinite(lockedUntilMs) && lockedUntilMs <= nowMs
    ? 0
    : Math.max(0, Number(data.failedAttempts ?? 0));
  return {
    hasPin,
    failedAttempts,
    locked: isLocked,
    lockedUntil: isLocked ? lockedUntilIso : null,
    remainingLockMs,
  };
}

export async function saveLojaColaboradorUserPin(params: {
  lojaId: number;
  colab: LojaColaboradorPublic;
  rawPin: string;
  isUpdate?: boolean;
}): Promise<void> {
  const pin = String(params.rawPin ?? '').replace(/\D/g, '').trim();
  if (!/^\d{4}$/.test(pin)) {
    throw new Error('Informe um PIN com exatamente 4 números.');
  }

  // Garante que o PIN do colaborador é diferente do PIN do dono
  try {
    const ownerPinSnap = await getDoc(
      doc(db, 'loja_pins', String(params.lojaId))
    );
    if (ownerPinSnap.exists()) {
      const ownerPinHash = String(
        (ownerPinSnap.data() as { pinHash?: string }).pinHash ?? ''
      ).trim();
      if (ownerPinHash) {
        const candidateOwnerHash = await hashPasswordForHistory(
          `loja-panel-pin:${params.lojaId}`,
          pin
        );
        if (constantTimeEqual(candidateOwnerHash, ownerPinHash)) {
          throw new Error(
            'O PIN do colaborador precisa ser diferente do PIN do dono.'
          );
        }
      }
    }
  } catch (err) {
    if (
      err instanceof Error &&
      err.message.includes('diferente do PIN do dono')
    ) {
      throw err;
    }
  }

  const saltHex = generateRandomHex(16);
  const pinHash = await hashColabSecret(pin, saltHex);
  const nowIso = new Date().toISOString();
  await setDoc(doc(db, 'loja_colaborador_user_pins', params.colab.id), {
    colabId: params.colab.id,
    lojaId: Number(params.lojaId),
    pinHash,
    pinSalt: saltHex,
    failedAttempts: 0,
    lockedUntil: null,
    updatedAt: nowIso,
    createdAt: nowIso,
  });

  await appendLojaHistorico({
    lojaId: params.lojaId,
    actor: { tipo: 'LOJA', nome: 'Loja' },
    acao: 'PIN_COLABORADOR',
    descricao: params.isUpdate
      ? `trocou o PIN do colaborador ${params.colab.nome}`
      : `cadastrou o PIN do colaborador ${params.colab.nome}`,
  });
}

export async function verifyLojaColaboradorUserPin(
  colabId: string,
  rawPin: string
): Promise<LojaColaboradorPinVerifyResult> {
  const cleanId = String(colabId ?? '').trim();
  if (!cleanId) {
    return {
      ok: false,
      verified: false,
      hasPin: false,
      error: COLAB_USER_PIN_NOT_CONFIGURED_MSG,
    };
  }
  const pinRef = doc(db, 'loja_colaborador_user_pins', cleanId);
  const snap = await getDoc(pinRef);
  if (!snap.exists()) {
    return {
      ok: false,
      verified: false,
      hasPin: false,
      error: COLAB_USER_PIN_NOT_CONFIGURED_MSG,
    };
  }
  const data = snap.data() as {
    pinHash?: string;
    pinSalt?: string;
    failedAttempts?: number;
    lockedUntil?: string | null;
  };
  if (!data.pinHash || !data.pinSalt) {
    return {
      ok: false,
      verified: false,
      hasPin: false,
      error: COLAB_USER_PIN_NOT_CONFIGURED_MSG,
    };
  }

  const nowMs = Date.now();
  const prevLockedUntilIso = data.lockedUntil ? String(data.lockedUntil) : null;
  const prevLockedUntilMs = prevLockedUntilIso
    ? Date.parse(prevLockedUntilIso)
    : NaN;
  if (Number.isFinite(prevLockedUntilMs) && prevLockedUntilMs > nowMs) {
    return {
      ok: false,
      verified: false,
      locked: true,
      lockedUntil: prevLockedUntilIso,
      remainingLockMs: Math.max(0, prevLockedUntilMs - nowMs),
      attemptsLeft: 0,
      error: 'PIN bloqueado temporariamente. Tente novamente mais tarde.',
    };
  }

  const pin = String(rawPin ?? '').replace(/\D/g, '').trim();
  const matched =
    /^\d{4}$/.test(pin) &&
    (await verifyColabSecret(pin, data.pinSalt, data.pinHash));

  if (matched) {
    await updateDoc(pinRef, {
      failedAttempts: 0,
      lockedUntil: null,
      lastVerifiedAt: new Date().toISOString(),
    }).catch(() => {});
    return {
      ok: true,
      verified: true,
      locked: false,
      lockedUntil: null,
      remainingLockMs: 0,
    };
  }

  const currentAttempts =
    prevLockedUntilIso &&
    Number.isFinite(prevLockedUntilMs) &&
    prevLockedUntilMs <= nowMs
      ? 0
      : Number(data.failedAttempts ?? 0);
  const nextAttempts = currentAttempts + 1;
  const shouldLock = nextAttempts >= LOJA_COLAB_PIN_MAX_ATTEMPTS;
  const lockedUntil = shouldLock
    ? new Date(nowMs + LOJA_COLAB_PIN_LOCKOUT_MS).toISOString()
    : null;

  await updateDoc(pinRef, {
    failedAttempts: nextAttempts,
    lockedUntil,
  }).catch(() => {});

  return {
    ok: false,
    verified: false,
    locked: shouldLock,
    lockedUntil,
    remainingLockMs: shouldLock ? LOJA_COLAB_PIN_LOCKOUT_MS : 0,
    attemptsLeft: Math.max(0, LOJA_COLAB_PIN_MAX_ATTEMPTS - nextAttempts),
    error: shouldLock
      ? 'PIN incorreto 3 vezes. Bloqueado por 10 minutos.'
      : 'PIN incorreto, tente novamente',
  };
}
