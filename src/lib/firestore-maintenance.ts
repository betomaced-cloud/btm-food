import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase.ts';
import {
  EMPTY_MAINTENANCE_CONFIG,
  type MaintenanceConfig,
  parseMaintenanceConfigFromDoc,
} from './maintenance-regions.ts';

const MAINTENANCE_DOC_PATH = 'settings/config';

/**
 * Escuta em tempo real todas as configurações de manutenção (geral, por estado e por cidade)
 * no documento Firestore `settings/config`.
 */
export function subscribeMaintenanceConfigFirestore(
  onUpdate: (config: MaintenanceConfig) => void
): () => void {
  if (!auth.currentUser) {
    onUpdate({ ...EMPTY_MAINTENANCE_CONFIG });
    return () => {};
  }

  const configRef = doc(db, 'settings', 'config');

  const unsubscribe = onSnapshot(
    configRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate({ ...EMPTY_MAINTENANCE_CONFIG });
        return;
      }
      const data = snapshot.data() as Record<string, unknown>;
      onUpdate(parseMaintenanceConfigFromDoc(data));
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
 * Lê uma vez a configuração atual de manutenção no Firestore (usado em validações de novo pedido/entrega).
 */
export async function getMaintenanceConfigFirestore(): Promise<MaintenanceConfig> {
  if (!auth.currentUser) {
    return { ...EMPTY_MAINTENANCE_CONFIG };
  }
  const configRef = doc(db, 'settings', 'config');
  try {
    const snapshot = await getDoc(configRef);
    if (!snapshot.exists()) {
      return { ...EMPTY_MAINTENANCE_CONFIG };
    }
    return parseMaintenanceConfigFromDoc(
      snapshot.data() as Record<string, unknown>
    );
  } catch (error) {
    const errInfo = buildFirestoreErrorInfo(
      error,
      OperationType.GET,
      MAINTENANCE_DOC_PATH
    );
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    return { ...EMPTY_MAINTENANCE_CONFIG };
  }
}

/**
 * Salva a configuração completa de manutenção (geral, por estado e por cidade) em `settings/config`
 * para valer em tempo real em todos os aparelhos.
 */
export async function saveMaintenanceConfigFirestore(
  config: MaintenanceConfig
): Promise<MaintenanceConfig> {
  const sanitized = parseMaintenanceConfigFromDoc({
    maintenanceMode: Boolean(config.maintenanceMode),
    maintenanceMessage: String(config.maintenanceMessage ?? '').slice(0, 500),
    maintenanceStates: config.maintenanceStates ?? {},
    maintenanceCities: config.maintenanceCities ?? {},
    updatedAt: new Date().toISOString(),
  });

  const configRef = doc(db, 'settings', 'config');
  try {
    await setDoc(
      configRef,
      {
        maintenanceMode: sanitized.maintenanceMode,
        maintenanceMessage: sanitized.maintenanceMessage,
        maintenanceStates: sanitized.maintenanceStates,
        maintenanceCities: sanitized.maintenanceCities,
        updatedAt: sanitized.updatedAt ?? new Date().toISOString(),
      },
      { merge: true }
    );
    return sanitized;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, MAINTENANCE_DOC_PATH);
  }
}

/**
 * Compatibilidade: escuta apenas o booleano global `maintenanceMode`.
 */
export function subscribeMaintenanceModeFirestore(
  onUpdate: (maintenanceMode: boolean) => void
): () => void {
  return subscribeMaintenanceConfigFirestore((cfg) => {
    onUpdate(cfg.maintenanceMode);
  });
}

/**
 * Compatibilidade: salva apenas o booleano global `maintenanceMode`.
 */
export async function setMaintenanceModeFirestore(
  active: boolean
): Promise<boolean> {
  const nextValue = Boolean(active);
  const configRef = doc(db, 'settings', 'config');
  try {
    await setDoc(
      configRef,
      { maintenanceMode: nextValue, updatedAt: new Date().toISOString() },
      { merge: true }
    );
    return nextValue;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, MAINTENANCE_DOC_PATH);
  }
}
