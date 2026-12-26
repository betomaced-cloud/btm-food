import { validateStrongPassword } from '../types/btm.ts';

export interface PasswordFieldErrors {
  current?: string;
  newPwd?: string;
  confirm?: string;
  general?: string;
}

export function validateChangePasswordFields(input: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): PasswordFieldErrors {
  const errors: PasswordFieldErrors = {};

  if (!input.currentPassword) {
    errors.current = 'Digite sua senha atual.';
  }

  if (!input.newPassword) {
    errors.newPwd = 'Digite a nova senha.';
  } else if (input.currentPassword && input.newPassword === input.currentPassword) {
    errors.newPwd = 'A nova senha não pode ser igual à senha atual.';
  } else {
    const strengthErr = validateStrongPassword(input.newPassword);
    if (strengthErr) {
      errors.newPwd = strengthErr;
    }
  }

  if (!input.confirmPassword) {
    errors.confirm = 'Repita a nova senha para confirmar.';
  } else if (input.newPassword !== input.confirmPassword) {
    errors.confirm = 'As senhas não conferem.';
  }

  return errors;
}

export function hasPasswordFieldErrors(errors: PasswordFieldErrors): boolean {
  return Boolean(errors.current || errors.newPwd || errors.confirm || errors.general);
}

export function mapChangePasswordBackendError(err: unknown): PasswordFieldErrors {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';
  const msg = err instanceof Error ? err.message : '';

  if (
    code === 'auth/wrong-password' ||
    code === 'auth/invalid-credential' ||
    code === 'auth/invalid-login-credentials' ||
    /incorret|inválid|wrong|invalid/i.test(msg)
  ) {
    return { current: 'Senha atual incorreta.' };
  }
  if (code === 'auth/weak-password') {
    return {
      newPwd:
        'Escolha uma senha mais forte (mínimo de 8 caracteres, com letras e números).',
    };
  }
  if (code === 'auth/too-many-requests') {
    return {
      general:
        'Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente.',
    };
  }
  return {
    general: msg || 'Não foi possível trocar a senha agora. Tente novamente.',
  };
}
