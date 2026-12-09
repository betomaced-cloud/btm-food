import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import {
  GoogleAuthProvider,
  getRedirectResult,
  signInWithRedirect,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { auth } from './firebase.ts';

export const NATIVE_AUTH_CALLBACK_SCHEME = 'com.btmfood.cliente';
export const NATIVE_AUTH_CALLBACK_URL = `${NATIVE_AUTH_CALLBACK_SCHEME}://auth-callback`;
const PUBLIC_BRIDGE_ORIGIN = 'https://btmfood.com.br';
const BRIDGE_QUERY_FLAG = 'native_google_auth';
const BRIDGE_SESSION_STARTED_KEY = 'btm_native_google_auth_started';
const BRIDGE_SESSION_FLAG_KEY = 'btm_native_google_auth';

export function isNativeGoogleAuthBridgePage(): boolean {
  if (typeof window === 'undefined' || Capacitor.isNativePlatform()) {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get(BRIDGE_QUERY_FLAG) === '1';
}

export function buildNativeGoogleCallbackUrl(params: {
  idToken?: string | null;
  accessToken?: string | null;
  cancelled?: boolean;
  error?: string | null;
  portal?: string | null;
}): string {
  const hash = new URLSearchParams();
  if (params.idToken) hash.set('idToken', params.idToken);
  if (params.accessToken) hash.set('accessToken', params.accessToken);
  if (params.cancelled) hash.set('cancelled', '1');
  if (params.error) hash.set('error', params.error);
  if (params.portal) hash.set('portal', params.portal);
  return `${NATIVE_AUTH_CALLBACK_URL}#${hash.toString()}`;
}

function parseCallbackParams(rawUrl: string): URLSearchParams {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hash && parsed.hash.length > 1) {
      return new URLSearchParams(parsed.hash.slice(1));
    }
    return parsed.searchParams;
  } catch {
    const hashIdx = rawUrl.indexOf('#');
    if (hashIdx >= 0) {
      return new URLSearchParams(rawUrl.slice(hashIdx + 1));
    }
    const qIdx = rawUrl.indexOf('?');
    if (qIdx >= 0) {
      return new URLSearchParams(rawUrl.slice(qIdx + 1));
    }
    return new URLSearchParams();
  }
}

export async function authenticateGoogleViaCustomTab(
  portal: string
): Promise<{ idToken: string | null; accessToken?: string }> {
  const bridgeUrl = `${PUBLIC_BRIDGE_ORIGIN}/?${BRIDGE_QUERY_FLAG}=1&portal=${encodeURIComponent(
    portal
  )}&ts=${Date.now()}`;

  return new Promise((resolve, reject) => {
    let settled = false;
    let finishFallbackTimer: number | null = null;
    let urlListener: { remove: () => Promise<void> } | null = null;
    let browserListener: { remove: () => Promise<void> } | null = null;

    const cleanup = () => {
      if (finishFallbackTimer !== null) {
        window.clearTimeout(finishFallbackTimer);
        finishFallbackTimer = null;
      }
      void urlListener?.remove().catch(() => {});
      void browserListener?.remove().catch(() => {});
      urlListener = null;
      browserListener = null;
    };

    const fail = (err: unknown) => {
      if (settled) return;
      settled = true;
      cleanup();
      void Browser.close().catch(() => {});
      reject(err);
    };

    const succeed = (tokens: { idToken: string | null; accessToken?: string }) => {
      if (settled) return;
      settled = true;
      cleanup();
      void Browser.close().catch(() => {});
      resolve(tokens);
    };

    void (async () => {
      try {
        urlListener = await CapApp.addListener('appUrlOpen', ({ url }) => {
          if (!url || !url.startsWith(NATIVE_AUTH_CALLBACK_URL)) return;
          const params = parseCallbackParams(url);
          if (params.get('cancelled') === '1') {
            fail({ code: 'auth/popup-closed-by-user' });
            return;
          }
          const errMsg = params.get('error');
          if (errMsg) {
            fail(new Error(errMsg));
            return;
          }
          const idToken = params.get('idToken');
          const accessToken = params.get('accessToken') || undefined;
          if (!idToken && !accessToken) {
            fail(
              new Error(
                'Não foi possível validar sua conta Google. Tente novamente.'
              )
            );
            return;
          }
          succeed({ idToken, accessToken });
        });

        browserListener = await Browser.addListener('browserFinished', () => {
          // Aguarda brevemente caso o deep link appUrlOpen ainda esteja chegando
          finishFallbackTimer = window.setTimeout(() => {
            fail({ code: 'auth/popup-closed-by-user' });
          }, 900);
        });

        await Browser.open({
          url: bridgeUrl,
          presentationStyle: 'popover',
          toolbarColor: '#FF6A00',
        });
      } catch (openErr) {
        fail(openErr);
      }
    })();
  });
}

export async function startCustomTabGoogleRedirect(): Promise<void> {
  try {
    window.sessionStorage.setItem(BRIDGE_SESSION_FLAG_KEY, '1');
    window.sessionStorage.setItem(BRIDGE_SESSION_STARTED_KEY, '1');
  } catch {
    // ignore storage errors
  }
  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  provider.setCustomParameters({ prompt: 'select_account' });
  await signInWithRedirect(auth, provider);
}

export async function processCustomTabGoogleRedirectResult(): Promise<{
  status: 'redirected_to_app' | 'needs_login' | 'error';
  message?: string;
  callbackUrl?: string;
}> {
  const params = new URLSearchParams(window.location.search);
  const portal = params.get('portal') || 'CLIENTE';

  try {
    window.sessionStorage.setItem(BRIDGE_SESSION_FLAG_KEY, '1');
  } catch {
    // ignore
  }

  try {
    const redirectResult = await getRedirectResult(auth);
    if (redirectResult) {
      const oauthCred = GoogleAuthProvider.credentialFromResult(redirectResult);
      const idToken = oauthCred?.idToken ?? null;
      const accessToken = oauthCred?.accessToken ?? null;

      try {
        window.sessionStorage.removeItem(BRIDGE_SESSION_STARTED_KEY);
        window.sessionStorage.removeItem(BRIDGE_SESSION_FLAG_KEY);
      } catch {
        // ignore
      }
      await firebaseSignOut(auth).catch(() => {});

      if (idToken || accessToken) {
        const callbackUrl = buildNativeGoogleCallbackUrl({
          idToken,
          accessToken,
          portal,
        });
        window.location.replace(callbackUrl);
        return { status: 'redirected_to_app', callbackUrl };
      }

      const errorCallbackUrl = buildNativeGoogleCallbackUrl({
        error: 'Não foi possível validar sua conta Google. Tente novamente.',
        portal,
      });
      window.location.replace(errorCallbackUrl);
      return {
        status: 'error',
        message: 'Não foi possível obter as credenciais do Google.',
        callbackUrl: errorCallbackUrl,
      };
    }

    const alreadyStarted = (() => {
      try {
        return window.sessionStorage.getItem(BRIDGE_SESSION_STARTED_KEY) === '1';
      } catch {
        return false;
      }
    })();

    if (!alreadyStarted) {
      await startCustomTabGoogleRedirect();
      return { status: 'redirected_to_app' };
    }

    return { status: 'needs_login' };
  } catch (err: unknown) {
    try {
      window.sessionStorage.removeItem(BRIDGE_SESSION_STARTED_KEY);
    } catch {
      // ignore
    }
    const msg =
      err instanceof Error && err.message
        ? err.message
        : 'Não foi possível concluir o login com Google.';
    return { status: 'error', message: msg };
  }
}
