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
