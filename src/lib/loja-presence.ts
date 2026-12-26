import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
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
import {
  buildLojaInactivityPauseReason,
  hasConfiguredLojaSchedule,
  isWithinLojaSchedule,
  type Loja,
  type Pedido,
} from '../types/btm.ts';

const SENTINEL_DOC_ID = '_init';
const lojaDocIdCache = new Map<number, string>();

const LOJA_INACTIVITY_REMOTE_GRACE_MS = 3_000;
const EXPIRED_LOJA_PERSIST_COOLDOWN_MS = 45_000;
const expiredLojaPersistAttemptById = new Map<number, number>();

export function isLojaExpiredByInactivity(
  loja:
    | Pick<Loja, 'ativa' | 'inatividadeAteMs'>
    | null
    | undefined,
  nowMs: number = Date.now(),
  graceMs: number = LOJA_INACTIVITY_REMOTE_GRACE_MS
): boolean {
  if (!loja?.ativa) return false;
  return (
    typeof loja.inatividadeAteMs === 'number' &&
    Number.isFinite(loja.inatividadeAteMs) &&
    loja.inatividadeAteMs > 0 &&
    nowMs >= loja.inatividadeAteMs + graceMs
  );
}

/**
 * Verifica se a loja está aberta e apta a receber pedidos.
 * Respeita o horário semanal cadastrado (fechando fora do horário, exceto com `abertaForaDoHorario: true`)
 * e também respeita o prazo de inatividade (`inatividadeAteMs`), garantindo fechamento automático em todos os apps.
 */
export function isLojaOnlineAndOpen(
  loja:
    | (Pick<
        Loja,
        | 'ativa'
        | 'onlineHeartbeatMs'
        | 'inatividadeAteMs'
        | 'horariosSemana'
        | 'abertaForaDoHorario'
        | 'bloqueadaAdm'
      > & { bloqueado?: boolean })
    | null
    | undefined,
  nowDate: Date = new Date()
): boolean {
  if (!loja?.ativa) return false;
  if (loja.bloqueadaAdm || loja.bloqueado) return false;
  if (isLojaExpiredByInactivity(loja, nowDate.getTime())) {
    return false;
  }
  if (
    hasConfiguredLojaSchedule(loja.horariosSemana) &&
    !loja.abertaForaDoHorario &&
    !isWithinLojaSchedule(loja.horariosSemana, nowDate)
  ) {
    return false;
  }
  return true;
}

/**
 * Mantém a assinatura de normalização compatível com o restante do app.
 */
export function normalizeLojaOnlineStatus<T extends Loja>(
  loja: T,
  nowDate: Date = new Date()
): T {
  const effectiveOpen = isLojaOnlineAndOpen(loja, nowDate);
  const needsForceAppDelivery = Boolean(loja.usaEntregadorProprio);
  if (loja.ativa === effectiveOpen && !needsForceAppDelivery) {
    return loja;
  }
  const expiredByInactivity = isLojaExpiredByInactivity(loja, nowDate.getTime());
  return {
    ...loja,
    usaEntregadorProprio: false,
    ativa: effectiveOpen,
    ...(expiredByInactivity && !loja.pausaMotivo
      ? {
          pausaMotivo: buildLojaInactivityPauseReason(
            loja.inatividadeMinutos ?? 15
          ),
        }
      : {}),
  };
}

/**
 * Persiste no Firestore o fechamento de qualquer loja cujo cronômetro de inatividade já venceu
 * (mesmo que o app da loja esteja completamente fechado). A regra do Firestore valida com
 * `request.time.toMillis() >= existing().inatividadeAteMs` usando o relógio do servidor.
 */
export function persistExpiredLojasToFirestore(
  lojas: ReadonlyArray<Loja>,
  nowMs: number = Date.now()
): void {
  if (!auth.currentUser || !Array.isArray(lojas) || lojas.length === 0) return;
  for (const loja of lojas) {
    const lojaId = Number(loja?.id);
    if (!Number.isInteger(lojaId) || lojaId <= 0) continue;
    if (!isLojaExpiredByInactivity(loja, nowMs)) continue;
    const lastAttempt = expiredLojaPersistAttemptById.get(lojaId) ?? 0;
    if (nowMs - lastAttempt < EXPIRED_LOJA_PERSIST_COOLDOWN_MS) continue;
    expiredLojaPersistAttemptById.set(lojaId, nowMs);
    const reason = buildLojaInactivityPauseReason(loja.inatividadeMinutos ?? 15);
    void closeLojaNowFirestore(lojaId, reason);
  }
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
 * Fecha a loja no Firestore imediatamente (usado ao sair, encerrar sessão ou por inatividade).
 */
export async function closeLojaNowFirestore(
  lojaId: number,
  pausaMotivo?: string
): Promise<void> {
  if (!auth.currentUser) return;
  try {
    const docId = await resolveLojaDocId(lojaId);
    const payload: Record<string, unknown> = {
      ativa: false,
      abertaForaDoHorario: false,
      onlineHeartbeatMs: null,
      inatividadeAteMs: null,
      pausadaEm: new Date().toISOString(),
    };
    if (pausaMotivo && pausaMotivo.trim()) {
      payload.pausaMotivo = pausaMotivo.trim().slice(0, 180);
    }
    await setDoc(doc(db, 'lojas', docId), payload, { merge: true });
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
 * Envia fechamento imediato com keepalive (usado como redundância ao sair / encerrar sessão).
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
    paramsQs.append('updateMask.fieldPaths', 'abertaForaDoHorario');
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
            abertaForaDoHorario: { booleanValue: false },
            onlineHeartbeatMs: { nullValue: null },
          },
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // ignora erro síncrono
    }
  }

  if (auth.currentUser) {
    void setDoc(
      doc(db, 'lojas', resolvedDocId),
      {
        ativa: false,
        abertaForaDoHorario: false,
        onlineHeartbeatMs: null,
        inatividadeAteMs: null,
      },
      { merge: true }
    ).catch(() => {});
  }
}

/**
 * Grava o prazo exato do cronômetro de inatividade com `keepalive: true` quando o lojista
 * fecha/minimiza o app ou bloqueia a tela, garantindo que o prazo continue contando no servidor.
 */
export function syncLojaInactivityDeadlineKeepalive(params: {
  lojaId: number;
  docId?: string | null;
  idToken?: string | null;
  inatividadeMinutos: number;
  inatividadeAteMs: number;
}): void {
  const { lojaId, docId, idToken, inatividadeMinutos, inatividadeAteMs } = params;
  if (!Number.isInteger(lojaId) || lojaId <= 0) return;
  if (!Number.isFinite(inatividadeAteMs) || inatividadeAteMs <= 0) return;

  const resolvedDocId = (docId || getCachedLojaDocId(lojaId)).trim();
  if (!resolvedDocId) return;

  const roundedMin = Math.max(1, Math.round(inatividadeMinutos));
  const roundedDeadline = Math.round(inatividadeAteMs);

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
    paramsQs.append('updateMask.fieldPaths', 'inatividadeMinutos');
    paramsQs.append('updateMask.fieldPaths', 'inatividadeAteMs');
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
            inatividadeMinutos: { integerValue: String(roundedMin) },
            inatividadeAteMs: { integerValue: String(roundedDeadline) },
          },
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // ignora erro síncrono
    }
  }

  if (auth.currentUser) {
    void setDoc(
      doc(db, 'lojas', resolvedDocId),
      {
        inatividadeMinutos: roundedMin,
        inatividadeAteMs: roundedDeadline,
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
      const rawLojas: Loja[] = [];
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
        rawLojas.push(lojaObj);
        nextLojas.push(normalizeLojaOnlineStatus(lojaObj));
      }
      persistExpiredLojasToFirestore(rawLojas);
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

/**
 * Assina em tempo real os pedidos da loja no Firestore (funciona em primeiro e segundo plano).
 */
export function subscribeLojaPedidosRealtime(
  lojaId: number,
  onPedidosUpdate: (pedidos: Pedido[]) => void
): () => void {
  const targetLojaId = Number(lojaId);
  const uid = auth.currentUser?.uid?.trim() || '';
  if (!uid || !Number.isInteger(targetLojaId) || targetLojaId <= 0) {
    return () => {};
  }

  let disposed = false;
  let innerUnsub: (() => void) | null = null;

  void (async () => {
    try {
      await setDoc(
        doc(db, 'users', uid),
        {
          uid,
          portal: 'LOJA',
          targetId: targetLojaId,
          portals: { LOJA: targetLojaId },
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch {
      // ADM ou link já sincronizado segue normalmente
    }
    if (disposed) return;

    const q = query(
      collection(db, 'pedidos'),
      where('lojaId', '==', targetLojaId),
      limit(200)
    );
    innerUnsub = onSnapshot(
      q,
      (snap) => {
        if (disposed) return;
        const nextPedidos: Pedido[] = [];
        for (const d of snap.docs) {
          if (d.id === SENTINEL_DOC_ID) continue;
          const raw = d.data();
          if (raw?._initialized === true && Object.keys(raw).length <= 2) continue;
          const rawLojaId = Number(raw?.lojaId);
          if (!Number.isFinite(rawLojaId) || rawLojaId !== targetLojaId) continue;
          const numericId = Number(raw?.id ?? d.id);
          const rawEntregadorId =
            raw?.entregadorId !== null && raw?.entregadorId !== undefined
              ? Number(raw.entregadorId)
              : null;
          nextPedidos.push({
            ...raw,
            id: Number.isFinite(numericId) ? numericId : d.id,
            lojaId: rawLojaId,
            entregadorId:
              rawEntregadorId !== null && Number.isFinite(rawEntregadorId)
                ? rawEntregadorId
                : null,
          } as Pedido);
        }
        nextPedidos.sort((a, b) => {
          const ta = Date.parse(a.createdAt || '') || 0;
          const tb = Date.parse(b.createdAt || '') || 0;
          return tb - ta;
        });
        onPedidosUpdate(nextPedidos);
      },
      (err) => {
        console.warn(
          'Firestore pedidos loja realtime warning:',
          JSON.stringify(buildFirestoreErrorInfo(err, OperationType.LIST, 'pedidos'))
        );
      }
    );
  })();

  return () => {
    disposed = true;
    if (innerUnsub) {
      try {
        innerUnsub();
      } catch {
        // ignora erro ao encerrar listener
      }
    }
  };
}
