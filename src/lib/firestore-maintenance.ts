import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase.ts';

const MAINTENANCE_DOC_PATH = 'settings/config';

/**
 * Escuta em tempo real o campo `maintenanceMode` no documento Firestore `settings/config`.
 * Só conecta o listener quando o usuário está autenticado no Firebase Auth.
 */
export function subscribeMaintenanceModeFirestore(
  onUpdate: (maintenanceMode: boolean) => void
): () => void {
  if (!auth.currentUser) {
    onUpdate(false);
    return () => {};
  }

  const configRef = doc(db, 'settings', 'config');

  const unsubscribe = onSnapshot(
    configRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate(false);
        return;
      }
      const data = snapshot.data();
      onUpdate(Boolean(data?.maintenanceMode));
    },
    (error) => {
      if (!auth.currentUser) {
        return;
      }
      const errInfo = buildFirestoreErrorInfo(
        error,
        OperationType.GET,
        MAINTENANCE_DOC_PATH
      );
      console.error('Firestore Error: ', JSON.stringify(errInfo));
    }
  );

  return unsubscribe;
}

/**
 * Salva o estado do modo manutenção diretamente no Firestore em `settings/config` (`maintenanceMode`).
 */
export async function setMaintenanceModeFirestore(
  active: boolean
): Promise<boolean> {
  const nextValue = Boolean(active);
  const configRef = doc(db, 'settings', 'config');
  try {
    await setDoc(configRef, { maintenanceMode: nextValue }, { merge: true });
    return nextValue;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, MAINTENANCE_DOC_PATH);
  }
}
