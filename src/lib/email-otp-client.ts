// Cliente unificado para os endpoints de código OTP por e-mail.
// Funciona tanto no servidor Express (AI Studio / Cloud Run) quanto no domínio estático btmfood.com.br e APK.

const DEFAULT_REMOTE_OTP_BASE_URL =
  'https://ais-pre-douwlxjvqpookfv7a44zqk-753490157433.us-west2.run.app';

function getConfiguredRemoteBaseUrl(): string {
  const fromEnv =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_OTP_API_BASE_URL === 'string'
      ? import.meta.env.VITE_OTP_API_BASE_URL.trim().replace(/\/+$/, '')
      : '';
  return fromEnv || DEFAULT_REMOTE_OTP_BASE_URL;
}

function isStaticFrontendOnlyHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  const proto = window.location.protocol.toLowerCase();
  return (
    host === 'btmfood.com.br' ||
    host === 'www.btmfood.com.br' ||
    host.endsWith('.github.io') ||
    proto === 'capacitor:' ||
    proto === 'file:'
  );
}

export interface EmailOtpHttpResult<T> {
  ok: boolean;
  status: number;
  body: T;
}

export async function postEmailOtpEndpoint<
  T extends { ok?: boolean; error?: string },
>(path: string, payload: Record<string, unknown>): Promise<EmailOtpHttpResult<T>> {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const remoteBase = getConfiguredRemoteBaseUrl();
  const candidates = isStaticFrontendOnlyHost()
    ? [remoteBase, '']
    : ['', remoteBase];

  let lastResult: EmailOtpHttpResult<T> | null = null;
  let lastError: unknown = null;

  for (let i = 0; i < candidates.length; i++) {
    const base = candidates[i];
    const url = `${base}${cleanPath}`;
    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const contentType = resp.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');

      // Se o host estático devolveu 404/405/HTML sem JSON, tenta automaticamente o próximo backend
      if (!isJson && (resp.status === 404 || resp.status === 405 || resp.status >= 500)) {
        lastResult = { ok: false, status: resp.status, body: {} as T };
        continue;
      }

      const body = (await resp.json().catch(() => ({}))) as T;
      return {
        ok: resp.ok,
        status: resp.status,
        body,
      };
    } catch (err) {
      lastError = err;
    }
  }

  if (lastResult) return lastResult;
  throw lastError instanceof Error
    ? lastError
    : new Error('Erro de conexão ao comunicar com o servidor de e-mail.');
}
