import { existsSync, readFileSync } from 'node:fs';
import {
  cert,
  getApps,
  initializeApp,
  type ServiceAccount,
} from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getMessaging } from 'firebase-admin/messaging';

const firebaseConfig = JSON.parse(
  readFileSync(
    new URL('../../firebase-applet-config.json', import.meta.url),
    'utf8'
  )
) as { projectId: string; apiKey?: string };

export const firebasePublicApiKey = String(firebaseConfig.apiKey ?? '').trim();

const envServiceAccountJson = String(
  process.env.FIREBASE_SERVICE_ACCOUNT_JSON ?? ''
).trim();
const envProjectId = String(process.env.FIREBASE_PROJECT_ID ?? '').trim();
const envClientEmail = String(process.env.FIREBASE_CLIENT_EMAIL ?? '').trim();
const envPrivateKey = String(process.env.FIREBASE_PRIVATE_KEY ?? '')
  .trim()
  .replace(/\\n/g, '\n');
const envGoogleAppCredsPath = String(
  process.env.GOOGLE_APPLICATION_CREDENTIALS ?? ''
).trim();

let parsedServiceAccount: (ServiceAccount & { project_id?: string }) | null =
  null;
let hasExplicitCredential = false;
let resolvedProjectId = envProjectId || firebaseConfig.projectId;

if (envServiceAccountJson) {
  try {
    const raw = JSON.parse(envServiceAccountJson) as ServiceAccount & {
      project_id?: string;
    };
    if (raw && typeof raw === 'object' && (raw.privateKey || 'private_key' in raw)) {
      parsedServiceAccount = raw;
      hasExplicitCredential = true;
      resolvedProjectId =
        String(raw.projectId || raw.project_id || '').trim() || resolvedProjectId;
    } else {
      console.error(
        '[Firebase Admin] FIREBASE_SERVICE_ACCOUNT_JSON está incompleta (campos obrigatórios ausentes).'
      );
    }
  } catch (err: unknown) {
    console.error(
      '[Firebase Admin] Falha ao interpretar FIREBASE_SERVICE_ACCOUNT_JSON:',
      err instanceof Error ? err.name : 'JSON_INVALID'
    );
  }
} else if (envClientEmail && envPrivateKey && resolvedProjectId) {
  parsedServiceAccount = {
    projectId: resolvedProjectId,
    clientEmail: envClientEmail,
    privateKey: envPrivateKey,
  };
  hasExplicitCredential = true;
} else if (envGoogleAppCredsPath && existsSync(envGoogleAppCredsPath)) {
  hasExplicitCredential = true;
}

if (!getApps().length) {
  if (parsedServiceAccount) {
    initializeApp({
      credential: cert(parsedServiceAccount),
      projectId: resolvedProjectId,
    });
  } else {
    initializeApp({
      projectId: resolvedProjectId,
    });
  }
}

export const adminProjectId = resolvedProjectId;

export function isAdminAuthCredentialConfigured(): boolean {
  return (
    hasExplicitCredential ||
    Boolean(envGoogleAppCredsPath && existsSync(envGoogleAppCredsPath))
  );
}

export const adminAuth = getAuth();
export const adminMessaging = getMessaging();
