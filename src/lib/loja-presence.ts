import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  FIREBASE_API_KEY,
  FIREBASE_DATABASE_ID,
  FIREBASE_PROJECT_ID,
  OperationType,
} from './firebase.ts';
import type { Loja } from '../types/btm.ts';

/**
 * Intervalo de sinal de presença (heartbeat) enquanto o App Loja está aberto e com a loja ABERTA.
 */
export const LOJA_HEARTBEAT_INTERVAL_MS = 35_000;

/**
 * Tempo máximo sem sinal de presença antes da loja ser considerada FECHADA automaticamente
 * (cobre fechamento forçado, queda de energia, perda de internet ou navegador encerrado pelo sistema).
 */
export const LOJA_HEARTBEAT_TTL_MS = 105_000;

/**
 * Tolerância em segundo plano (ex.: abrir câmera para tirar foto do cardápio) antes de fechar automaticamente.
 */
export const LOJA_BACKGROUND_GRACE_MS = 25_000;

const SENTINEL_DOC_ID = '_init';
const lojaDocIdCache = new Map<number, string>();

/**
 * Verifica se a loja está realmente ABERTA e ONLINE (com sinal de presença recente do App Loja).
 */
export function isLojaOnlineAndOpen(
  loja: Pick<Loja, 'ativa' | 'onlineHeartbeatMs'> | null | undefined,
  nowMs: number = Date.now()
): boolean {
  if (!loja || !loja.ativa) return false;
  const hb = loja.onlineHeartbeatMs;
  if (typeof hb !== 'number' || !Number.isFinite(hb) || hb <= 0) {
    return false;
  }
  return nowMs - hb <= LOJA_HEARTBEAT_TTL_MS;
}

/**
 * Normaliza o objeto Loja para que `ativa` reflita sempre o estado real online + aberta.
 */
export function normalizeLojaOnlineStatus<T extends Loja>(
  loja: T,
  nowMs: number = Date.now()
): T {
  const effectiveOpen = isLojaOnlineAndOpen(loja, nowMs);
  if (loja.ativa === effectiveOpen) {
    return loja;
  }
  return {
    ...loja,
    ativa: effectiveOpen,
  };
}

/**
 * Resolve e guarda em cache o docId real do documento da loja na coleção `lojas`.
 */
export async function resolveLojaDocId(lojaId: number): Promise<string> {
  const cached = lojaDocIdCache.get(lojaId);
  if (cached) return cached;

  const strId = String(lojaId);
  try {
    const direct = await getDoc(doc(db, 'lojas', strId));
    if (direct.exists()) {
      lojaDocIdCache.set(lojaId, direct.id);
      return direct.id;
    }
  } catch {
    // continua para busca limitada abaixo
  }

  try {
    const snap = await getDocs(query(collection(db, 'lojas'), limit(200)));
    for (const d of snap.docs) {
      if (d.id === SENTINEL_DOC_ID) continue;
      const raw = d.data();
      if (raw?._initialized === true && Object.keys(raw).length <= 2) continue;
      if (String(raw?.id) === strId || d.id === strId) {
        lojaDocIdCache.set(lojaId, d.id);
        return d.id;
      }
    }
  } catch {
    // fallback para o id numérico
  }

  lojaDocIdCache.set(lojaId, strId);
  return strId;
}

export function getCachedLojaDocId(lojaId: number): string {
  return lojaDocIdCache.get(lojaId) || String(lojaId);
}

/**
 * Atualiza o sinal de presença da loja no Firestore mantendo-a ABERTA enquanto estiver online.
 */
export async function sendLojaHeartbeatFirestore(lojaId: number): Promise<number> {
  const now = Date.now();
  if (!auth.currentUser) return now;
  const docId = await resolveLojaDocId(lojaId);
  await setDoc(
    doc(db, 'lojas', docId),
    {
      ativa: true,
      onlineHeartbeatMs: now,
    },
    { merge: true }
  );
  return now;
}

/**
 * Fecha a loja no Firestore imediatamente (uso assíncrono no Sair/logout ou limpeza de sessão expirada).
 */
export async function closeLojaNowFirestore(lojaId: number): Promise<void> {
  if (!auth.currentUser) return;
  try {
    const docId = await resolveLojaDocId(lojaId);
    await setDoc(
      doc(db, 'lojas', docId),
      {
        ativa: false,
        onlineHeartbeatMs: null,
      },
      { merge: true }
    );
  } catch (err) {
    console.warn(
      'Erro ao fechar loja no Firestore:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.UPDATE, `lojas/${lojaId}`)
      )
    );
  }
}

/**
 * Envia fechamento imediato compatível com fechamento de aba/app (`pagehide` / `beforeunload`).
 * Usa `fetch(..., { keepalive: true })` na API REST do Firestore para garantir entrega mesmo após a aba fechar,
 * além de disparar o SDK do Firestore como redundância.
 */
export function closeLojaImmediatelyKeepalive(params: {
  lojaId: number;
  docId?: string | null;
  idToken?: string | null;
}): void {
  const { lojaId, docId, idToken } = params;
  if (!Number.isInteger(lojaId) || lojaId <= 0) return;

  const resolvedDocId = (docId || getCachedLojaDocId(lojaId)).trim();
  if (!resolvedDocId) return;

  // 1. Firestore REST PATCH com keepalive: true (sobrevive ao encerramento da aba/WebView)
  if (
    typeof fetch === 'function' &&
    FIREBASE_PROJECT_ID &&
    FIREBASE_DATABASE_ID
  ) {
    const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      FIREBASE_PROJECT_ID
    )}/databases/${encodeURIComponent(
      FIREBASE_DATABASE_ID
    )}/documents/lojas/${encodeURIComponent(resolvedDocId)}`;
    const paramsQs = new URLSearchParams();
    paramsQs.append('updateMask.fieldPaths', 'ativa');
    paramsQs.append('updateMask.fieldPaths', 'onlineHeartbeatMs');
    if (FIREBASE_API_KEY) {
      paramsQs.append('key', FIREBASE_API_KEY);
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (idToken) {
      headers.Authorization = `Bearer ${idToken}`;
    }

    try {
      void fetch(`${baseUrl}?${paramsQs.toString()}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          fields: {
            ativa: { booleanValue: false },
            onlineHeartbeatMs: { nullValue: null },
          },
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // ignora erro síncrono durante unload
    }
  }

  // 2. Redundância via SDK do Firestore (útil se o navegador mantiver a página viva brevemente)
  if (auth.currentUser) {
    void setDoc(
      doc(db, 'lojas', resolvedDocId),
      {
        ativa: false,
        onlineHeartbeatMs: null,
      },
      { merge: true }
    ).catch(() => {});
  }
}

/**
 * Assina atualizações em tempo real da coleção `lojas` para refletir abertura/fechamento instantaneamente.
 */
export function subscribeLojasRealtime(
  onLojasUpdate: (lojas: Loja[]) => void
): () => void {
  if (!auth.currentUser) return () => {};
  const q = query(collection(db, 'lojas'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const nowMs = Date.now();
      const nextLojas: Loja[] = [];
      for (const d of snap.docs) {
        if (d.id === SENTINEL_DOC_ID) continue;
        const raw = d.data();
        if (raw?._initialized === true && Object.keys(raw).length <= 2) continue;
        const numericId = Number(raw?.id ?? d.id);
        const lojaObj = {
          ...raw,
          id: Number.isFinite(numericId) ? numericId : d.id,
        } as Loja;
        if (typeof lojaObj.id === 'number' && Number.isFinite(lojaObj.id)) {
          lojaDocIdCache.set(lojaObj.id, d.id);
        }
        nextLojas.push(normalizeLojaOnlineStatus(lojaObj, nowMs));
      }
      onLojasUpdate(nextLojas);
    },
    (err) => {
      console.warn(
        'Firestore lojas realtime listener warning:',
        JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, 'lojas'))
      );
    }
  );
}
