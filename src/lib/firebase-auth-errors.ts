import { sendEmailVerification, type User } from 'firebase/auth';
import { app, auth } from './firebase.ts';

export function getFirebaseAuthErrorCode(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    return String((err as { code?: unknown }).code ?? '').trim();
  }
  return '';
}

export function formatFirebaseAuthError(
  err: unknown,
  contextLabel = 'Firebase Auth'
): string {
  const code = getFirebaseAuthErrorCode(err);
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  const lowerMsg = rawMessage.toLowerCase();
  const currentHost =
    typeof window !== 'undefined' && window.location?.hostname
      ? window.location.hostname
      : 'btmfood.com.br';
  const projectId = app.options.projectId || 'btm21-a163c';

  console.error(`[BTMFood ${contextLabel}] Erro real do Firebase:`, {
    code: code || '(sem código)',
    message: rawMessage,
    host: currentHost,
    origin: typeof window !== 'undefined' ? window.location.origin : 'ssr',
    projectId,
    authDomain: app.options.authDomain || '',
    hasApiKey: Boolean(app.options.apiKey && String(app.options.apiKey).trim()),
    rawError: err,
  });

  if (
    code === 'auth/api-key-not-valid' ||
    code === 'auth/invalid-api-key' ||
    code.includes('api-key-not-valid') ||
    lowerMsg.includes('api-key-not-valid') ||
    lowerMsg.includes('api_key_invalid') ||
    !app.options.apiKey ||
    !String(app.options.apiKey).trim()
  ) {
    return `Erro no Firebase: FIREBASE_API_KEY inválida ou ausente (${code || 'auth/api-key-not-valid'}). Verifique a Secret FIREBASE_API_KEY do projeto ${projectId}.`;
  }

  if (
    code === 'auth/unauthorized-domain' ||
    code === 'auth/unauthorized-continue-uri' ||
    lowerMsg.includes('unauthorized-domain') ||
    lowerMsg.includes('unauthorized_domain') ||
    lowerMsg.includes('domain not whitelisted')
  ) {
    return `Erro no Firebase: domínio não autorizado (${code || 'auth/unauthorized-domain'}). Adicione btmfood.com.br (e ${currentHost}) em Firebase Console → Authentication → Settings → Domínios autorizados.`;
  }

  if (code === 'auth/invalid-email' || code === 'auth/missing-email') {
    return `Erro no Firebase: e-mail inválido (${code}). Confira se o endereço de e-mail foi digitado corretamente.`;
  }

  if (code === 'auth/too-many-requests') {
    return `Erro no Firebase: muitas tentativas de envio seguidas (${code}). Aguarde alguns minutos e tente reenviar o link.`;
  }

  if (code === 'auth/operation-not-allowed') {
    return `Erro no Firebase: método de autenticação/verificação desativado no projeto ${projectId} (${code}). Ative "E-mail/senha" em Firebase Console → Authentication → Sign-in method.`;
  }

  if (code === 'auth/user-disabled') {
    return `Esta conta foi desativada no Firebase (${code}).`;
  }

  if (code === 'auth/user-not-found') {
    return 'Esse e-mail não tem conta.';
  }

  if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
    return 'E-mail ou senha incorretos';
  }

  if (code === 'auth/email-already-in-use') {
    return 'Este e-mail já está cadastrado. Faça login ou clique em Esqueci minha senha.';
  }

  if (code === 'auth/weak-password') {
    return 'A senha deve ter no mínimo 6 caracteres (recomendado 8 caracteres com letras e números).';
  }

  if (code === 'auth/network-request-failed') {
    return `Erro de rede ao conectar no Firebase Authentication (${code}). Verifique sua internet (Wi-Fi/4G) ou desative bloqueadores/VPN.`;
  }

  if (code === 'auth/popup-closed-by-user') {
    return 'Login com Google cancelado antes da conclusão.';
  }

  if (code === 'auth/cancelled-popup-request') {
    return 'Uma janela de login com Google já está aberta. Conclua ou feche a janela.';
  }

  if (code === 'auth/popup-blocked') {
    return 'O navegador bloqueou a janela do Google. Permita pop-ups para este site.';
  }

  if (code === 'auth/account-exists-with-different-credential') {
    return 'Este e-mail já está cadastrado com outro método de entrada. Entre com seu e-mail e senha.';
  }

  if (code === 'auth/invalid-action-code') {
    return `Link de confirmação inválido ou já utilizado (${code}). Clique em "Reenviar link de verificação".`;
  }

  if (code === 'auth/expired-action-code') {
    return `Link de confirmação expirado (${code}). Clique em "Reenviar link de verificação".`;
  }

  if (code === 'auth/user-token-expired' || code === 'auth/requires-recent-login') {
    return `Sessão expirada no Firebase (${code}). Faça login novamente para enviar o link de verificação.`;
  }

  if (code) {
    return `Erro do Firebase Authentication (${code}): ${rawMessage || 'falha na operação.'}`;
  }

  return rawMessage || 'Falha no Firebase Authentication (verifique o console do navegador para detalhes).';
}

export async function sendFirebaseEmailVerificationLink(
  fbUser: User
): Promise<{ ok: true } | { ok: false; code: string; error: string }> {
  const email = (fbUser.email || '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    const error =
      'Erro no Firebase: e-mail inválido (auth/invalid-email). Informe um e-mail válido para receber o link.';
    console.error('[BTMFood sendEmailVerification] E-mail inválido no usuário Firebase:', {
      uid: fbUser.uid,
      email: fbUser.email,
    });
    return { ok: false, code: 'auth/invalid-email', error };
  }

  if (!app.options.apiKey || !String(app.options.apiKey).trim()) {
    const error = formatFirebaseAuthError(
      { code: 'auth/api-key-not-valid', message: 'FIREBASE_API_KEY vazia ou não configurada.' },
      'sendEmailVerification'
    );
    return { ok: false, code: 'auth/api-key-not-valid', error };
  }

  try {
    auth.languageCode = 'pt-BR';
    await sendEmailVerification(fbUser);
    console.info('[BTMFood sendEmailVerification] Link de verificação enviado pelo Firebase para:', email);
    return { ok: true };
  } catch (err: unknown) {
    const code = getFirebaseAuthErrorCode(err) || 'firebase/unknown';
    const error = formatFirebaseAuthError(err, 'sendEmailVerification');
    return { ok: false, code, error };
  }
}
