// Cliente unificado para os endpoints de código OTP por e-mail.
// Funciona tanto no servidor Express (AI Studio / Cloud Run) quanto detecta com clareza
// falhas de SMTP ou hospedagem estática (btmfood.com.br / GitHub Pages sem servidor Node).

function getConfiguredRemoteBaseUrl(): string {
  const fromEnv =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_OTP_API_BASE_URL === 'string'
      ? import.meta.env.VITE_OTP_API_BASE_URL.trim().replace(/\/+$/, '')
      : '';
  return fromEnv;
}

export function isStaticFrontendOnlyHost(): boolean {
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
  smtpUnavailable: boolean;
  body: T;
}

export async function postEmailOtpEndpoint<
  T extends {
    ok?: boolean;
    error?: string;
    smtpFallbackAllowed?: boolean;
    smtpErrorCode?: string;
  },
>(path: string, payload: Record<string, unknown>): Promise<EmailOtpHttpResult<T>> {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const remoteBase = getConfiguredRemoteBaseUrl();
  const staticHost = isStaticFrontendOnlyHost();
  const currentHost =
    typeof window !== 'undefined' ? window.location.hostname : 'servidor';

  // Se houver VITE_OTP_API_BASE_URL configurada, tenta ela primeiro em hosts estáticos;
  // caso contrário tenta o próprio servidor Express na mesma origem.
  const candidates = staticHost
    ? remoteBase
      ? [remoteBase, '']
      : ['']
    : remoteBase
    ? ['', remoteBase]
    : [''];

  const failureReasons: string[] = [];
  let lastStatus = 0;

  for (let i = 0; i < candidates.length; i++) {
    const base = candidates[i];
    const url = `${base}${cleanPath}`;
    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      lastStatus = resp.status;
      const contentType = (resp.headers.get('content-type') || '').toLowerCase();
      const isJson = contentType.includes('application/json');

      // Resposta redirecionada ou HTML de proxy/hospedagem estática (404, 405, 302, 5xx HTML)
      if (!isJson) {
        const hostLabel = base || currentHost;
        if (resp.status === 405 || resp.status === 404) {
          failureReasons.push(
            `HTTP ${resp.status} em ${hostLabel}: este endereço está em hospedagem estática (sem servidor Node/SMTP para enviar e-mail).`
          );
        } else if (resp.redirected || resp.status === 302 || resp.status === 401) {
          failureReasons.push(
            `HTTP ${resp.status} em ${hostLabel}: o servidor exigiu autenticação/cookie antes de responder ao envio de e-mail.`
          );
        } else {
          failureReasons.push(
            `HTTP ${resp.status} em ${hostLabel}: resposta inválida do servidor de e-mail (${contentType || 'sem JSON'}).`
          );
        }
        continue;
      }

      const body = (await resp.json().catch(() => ({}))) as T;
      const smtpUnavailable =
        Boolean(body.smtpFallbackAllowed) ||
        resp.status === 502 ||
        resp.status === 503;

      if (!resp.ok && !body.error) {
        body.error = `Erro HTTP ${resp.status} retornado pelo servidor de e-mail.`;
      }

      return {
        ok: resp.ok,
        status: resp.status,
        smtpUnavailable,
        body,
      };
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Falha de rede/CORS na requisição';
      const hostLabel = base || currentHost;
      failureReasons.push(`Erro de conexão com ${hostLabel}: ${msg}`);
    }
  }

  const detailedError =
    failureReasons.length > 0
      ? failureReasons[0]
      : `Servidor de e-mail indisponível em ${currentHost} (HTTP ${lastStatus || 0}).`;

  return {
    ok: false,
    status: lastStatus || 503,
    smtpUnavailable: true,
    body: {
      ok: false,
      smtpFallbackAllowed: true,
      error: detailedError,
    } as T,
  };
}
