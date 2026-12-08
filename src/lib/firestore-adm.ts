import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  OperationType,
} from './firebase.ts';

/**
 * Verifica no Firestore (APENAS após o login autenticado) se já existe algum ADM cadastrado.
 * Retorna `true` se já existir ADM ou se o usuário ainda não estiver autenticado (fail-closed: esconde o botão).
 */
export async function checkHasAdmInFirestore(): Promise<boolean> {
  if (!auth.currentUser) {
    return true;
  }

  try {
    const configSnap = await getDoc(doc(db, 'settings', 'config'));
    if (configSnap.exists()) {
      const cfg = configSnap.data();
      if (
        cfg?.admExists === true ||
        (typeof cfg?.adminEmail === 'string' && cfg.adminEmail.trim().length > 0) ||
        (typeof cfg?.firstAdmUid === 'string' && cfg.firstAdmUid.trim().length > 0)
      ) {
        return true;
      }
    }
  } catch (err) {
    console.warn(
      'Firestore ADM check (settings/config) warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.GET, 'settings/config')
      )
    );
    return true;
  }

  try {
    const adminsSnap = await getDocs(query(collection(db, 'admins'), limit(5)));
    const hasRealAdminDoc = adminsSnap.docs.some((d) => {
      if (d.id === '_init') return false;
      const data = d.data();
      return data?._initialized !== true;
    });
    if (hasRealAdminDoc) {
      return true;
    }
  } catch (err) {
    console.warn(
      'Firestore ADM check (admins) warning:',
      JSON.stringify(
        buildFirestoreErrorInfo(err, OperationType.LIST, 'admins')
      )
    );
    return true;
  }

  return false;
}

/**
 * Registra o ADM no Firestore (`admins/{uid}` e `settings/config`) para garantir
 * que o botão "Criar Primeiro ADM" permaneça oculto sempre que já existir um ADM.
 */
export async function registerAdmInFirestore(params: {
  uid: string;
  email: string;
  nome?: string;
}): Promise<void> {
  if (!auth.currentUser || !params.uid) return;
  const cleanEmail = params.email.trim().toLowerCase();
  const cleanNome = (params.nome || 'Administrador BTMFood').trim();

  await Promise.allSettled([
    setDoc(
      doc(db, 'admins', params.uid),
      {
        uid: params.uid,
        email: cleanEmail,
        nome: cleanNome,
        role: 'ADM',
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
    setDoc(
      doc(db, 'settings', 'config'),
      {
        admExists: true,
        adminEmail: cleanEmail,
        firstAdmUid: params.uid,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
  ]);
}

const OWNER_MASTER_ADM_EMAIL = 'beto.maced@gmail.com';

/**
 * Verifica se o usuário autenticado é um ADM cadastrado no Firestore (ou o ADM master).
 * Nunca cria documento novo; serve para impedir que contas de Cliente/Loja/Entregador entrem no ADM.
 */
export async function isRegisteredAdmInFirestore(
  uid: string,
  email: string
): Promise<boolean> {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail) return false;
  if (cleanEmail === OWNER_MASTER_ADM_EMAIL) return true;
  if (!auth.currentUser || !uid) return false;

  try {
    const directSnap = await getDoc(doc(db, 'admins', uid));
    if (directSnap.exists()) {
      const data = directSnap.data();
      if (data?._initialized !== true) return true;
    }
  } catch {
    // continua para checagem secundária
  }

  try {
    const configSnap = await getDoc(doc(db, 'settings', 'config'));
    if (configSnap.exists()) {
      const cfg = configSnap.data();
      const cfgEmail = String(cfg?.adminEmail || '').trim().toLowerCase();
      if (
        (cfgEmail && cfgEmail === cleanEmail) ||
        (typeof cfg?.firstAdmUid === 'string' && cfg.firstAdmUid === uid)
      ) {
        return true;
      }
    }
  } catch {
    // continua
  }

  try {
    const adminsSnap = await getDocs(query(collection(db, 'admins'), limit(50)));
    for (const d of adminsSnap.docs) {
      if (d.id === '_init') continue;
      const data = d.data();
      if (data?._initialized === true) continue;
      if (String(data?.email || '').trim().toLowerCase() === cleanEmail) {
        return true;
      }
    }
  } catch {
    // ignora
  }

  return false;
}
