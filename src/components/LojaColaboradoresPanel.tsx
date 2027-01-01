import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  Plus,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
  Users,
  X,
} from 'lucide-react';
import {
  changeLojaColaboradorPassword,
  checkLojaColaboradorUsernameAvailable,
  COLAB_USERNAME_TAKEN_MSG,
  createLojaColaborador,
  deleteLojaColaborador,
  getLojaColaboradorPinStatus,
  listLojaColaboradores,
  saveLojaColaboradorPin,
  toggleLojaColaboradorAtivo,
  validateLojaColaboradorUsername,
  type LojaColaboradorPublic,
} from '../lib/loja-colaboradores.ts';

interface LojaColaboradoresPanelProps {
  lojaId: number;
  lojaNome: string;
  onNotify?: (type: 'ok' | 'err', text: string) => void;
  onRequestOwnerPin: (options: {
    targetLabel: string;
    afterUnlock: () => void | Promise<void>;
  }) => void | Promise<void>;
}

export const LojaColaboradoresPanel: React.FC<LojaColaboradoresPanelProps> = ({
  lojaId,
  lojaNome,
  onNotify,
  onRequestOwnerPin,
}) => {
  const [colaboradores, setColaboradores] = useState<LojaColaboradorPublic[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  // PIN de colaborador
  const [hasColabPin, setHasColabPin] = useState(false);
  const [pinLoading, setPinLoading] = useState(true);
  const [pinInput, setPinInput] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [pinSaving, setPinSaving] = useState(false);
  const [pinFeedback, setPinFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  // Formulário de cadastro
  const [nome, setNome] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<
    'idle' | 'checking' | 'ok' | 'err'
  >('idle');
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [savingNew, setSavingNew] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  // Trocar senha de colaborador
  const [pwdModalColab, setPwdModalColab] =
    useState<LojaColaboradorPublic | null>(null);
  const [newColabPassword, setNewColabPassword] = useState('');
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdError, setPwdError] = useState<string | null>(null);

  // Ações
  const [busyColabId, setBusyColabId] = useState<string | null>(null);
  const [deleteConfirmColab, setDeleteConfirmColab] =
    useState<LojaColaboradorPublic | null>(null);

  const loadAll = useCallback(async () => {
    setLoadingList(true);
    setPinLoading(true);
    setListError(null);
    try {
      const [list, pinStatus] = await Promise.all([
        listLojaColaboradores(lojaId),
        getLojaColaboradorPinStatus(lojaId),
      ]);
      setColaboradores(list);
      setHasColabPin(pinStatus.hasPin);
    } catch (err) {
      setListError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os colaboradores.'
      );
    } finally {
      setLoadingList(false);
      setPinLoading(false);
    }
  }, [lojaId]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  // Verificação em tempo real do nome de usuário
  useEffect(() => {
    if (!username) {
      setUsernameStatus('idle');
      setUsernameError(null);
      return;
    }
    const check = validateLojaColaboradorUsername(username);
    if (!check.valid) {
      setUsernameStatus('err');
      setUsernameError(check.error);
      return;
    }
    let active = true;
    setUsernameStatus('checking');
    setUsernameError(null);
    const timer = window.setTimeout(() => {
      void checkLojaColaboradorUsernameAvailable(check.username)
        .then((res) => {
          if (!active) return;
          if (res.available) {
            setUsernameStatus('ok');
            setUsernameError(null);
          } else {
            setUsernameStatus('err');
            setUsernameError(res.error || COLAB_USERNAME_TAKEN_MSG);
          }
        })
        .catch(() => {
          if (!active) return;
          setUsernameStatus('err');
          setUsernameError('Erro ao verificar disponibilidade do usuário.');
        });
    }, 280);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [username]);

  const handleSaveColabPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinFeedback(null);
    const cleanPin = pinInput.replace(/\D/g, '');
    const cleanConfirm = pinConfirm.replace(/\D/g, '');
    if (!/^\d{4}$/.test(cleanPin)) {
      setPinFeedback({
        type: 'err',
        text: 'Digite exatamente 4 números para o PIN de colaborador.',
      });
      return;
    }
    if (cleanPin !== cleanConfirm) {
      setPinFeedback({
        type: 'err',
        text: 'Os dois PINs não coincidem.',
      });
      return;
    }
    setPinSaving(true);
    try {
      await saveLojaColaboradorPin(lojaId, cleanPin);
      setHasColabPin(true);
      setPinInput('');
      setPinConfirm('');
      setPinFeedback({
        type: 'ok',
        text: 'PIN de colaborador salvo com sucesso!',
      });
      onNotify?.('ok', 'PIN de colaborador salvo com sucesso!');
    } catch (err) {
      setPinFeedback({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Erro ao salvar PIN de colaborador.',
      });
    } finally {
      setPinSaving(false);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);
    const cleanNome = nome.trim();
    if (cleanNome.length < 2) {
      setFormFeedback({ type: 'err', text: 'Informe o nome do colaborador.' });
      return;
    }
    const check = validateLojaColaboradorUsername(username);
    if (!check.valid) {
      setUsernameStatus('err');
      setUsernameError(check.error);
      setFormFeedback({
        type: 'err',
        text: check.error || 'Nome de usuário inválido.',
      });
      return;
    }
    if (usernameStatus === 'err' || usernameStatus === 'checking') {
      setFormFeedback({
        type: 'err',
        text:
          usernameError ||
          'Aguarde a verificação ou escolha outro nome de usuário.',
      });
      return;
    }
    if (password.length < 6) {
      setFormFeedback({
        type: 'err',
        text: 'A senha deve ter pelo menos 6 caracteres.',
      });
      return;
    }

    setSavingNew(true);
    try {
      const created = await createLojaColaborador({
        lojaId,
        nome: cleanNome,
        username: check.username,
        password,
      });
      setColaboradores((prev) => [created, ...prev]);
      setNome('');
      setUsername('');
      setPassword('');
      setUsernameStatus('idle');
      setUsernameError(null);
      setFormFeedback({
        type: 'ok',
        text: `Colaborador ${created.nome} cadastrado com usuário "${created.username}".`,
      });
      onNotify?.('ok', `Colaborador ${created.nome} cadastrado com sucesso!`);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Erro ao cadastrar colaborador.';
      setFormFeedback({ type: 'err', text: msg });
    } finally {
      setSavingNew(false);
    }
  };

  const handleToggleAtivo = async (colab: LojaColaboradorPublic) => {
    setBusyColabId(colab.id);
    try {
      const updated = await toggleLojaColaboradorAtivo({
        lojaId,
        colab,
        nextAtivo: !colab.ativo,
      });
      setColaboradores((prev) =>
        prev.map((c) => (c.id === colab.id ? updated : c))
      );
      onNotify?.(
        'ok',
        updated.ativo
          ? `${updated.nome} foi reativado.`
          : `${updated.nome} foi desativado e não pode mais entrar.`
      );
    } catch (err) {
      onNotify?.(
        'err',
        err instanceof Error ? err.message : 'Erro ao alterar status.'
      );
    } finally {
      setBusyColabId(null);
    }
  };

  const handleSubmitNewPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwdModalColab) return;
    setPwdError(null);
    if (newColabPassword.length < 6) {
      setPwdError('A nova senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setPwdSaving(true);
    try {
      const updated = await changeLojaColaboradorPassword({
        lojaId,
        colab: pwdModalColab,
        newPassword: newColabPassword,
      });
      setColaboradores((prev) =>
        prev.map((c) => (c.id === updated.id ? updated : c))
      );
      setPwdModalColab(null);
      setNewColabPassword('');
      onNotify?.('ok', `Senha de ${updated.nome} alterada com sucesso!`);
    } catch (err) {
      setPwdError(
        err instanceof Error ? err.message : 'Erro ao trocar a senha.'
      );
    } finally {
      setPwdSaving(false);
    }
  };

  const handleConfirmDeleteWithOwnerPin = (colab: LojaColaboradorPublic) => {
    setDeleteConfirmColab(null);
    void onRequestOwnerPin({
      targetLabel: `Excluir colaborador ${colab.nome}`,
      afterUnlock: async () => {
        setBusyColabId(colab.id);
        try {
          await deleteLojaColaborador({ lojaId, colab });
          setColaboradores((prev) => prev.filter((c) => c.id !== colab.id));
          onNotify?.(
            'ok',
            `Colaborador ${colab.nome} excluído. O nome de usuário "${colab.username}" está livre novamente e o histórico foi mantido.`
          );
        } catch (err) {
          onNotify?.(
            'err',
            err instanceof Error ? err.message : 'Erro ao excluir colaborador.'
          );
        } finally {
          setBusyColabId(null);
        }
      },
    });
  };

  const canSubmitNew =
    nome.trim().length >= 2 &&
    usernameStatus === 'ok' &&
    password.length >= 6 &&
    !savingNew;

  return (
    <div className="space-y-4">
      {/* PIN de Colaborador Separado */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFF0E6] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-neutral-900">
                PIN de colaborador
              </h3>
              <p className="text-xs text-neutral-500">
                Diferente do PIN do dono. Usado para editar/excluir produto e salvar horário.
              </p>
            </div>
          </div>
          {!pinLoading && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                hasColabPin
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border border-amber-200'
              }`}
            >
              {hasColabPin ? 'Configurado' : 'Não configurado'}
            </span>
          )}
        </div>

        <form onSubmit={handleSaveColabPin} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {hasColabPin ? 'Novo PIN (4 números)' : 'Criar PIN (4 números)'}
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                setPinFeedback(null);
              }}
              placeholder="••••"
              className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-black tracking-[0.4em] font-mono-num focus:outline-none focus:border-[#FF6A00]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              Confirmar PIN
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pinConfirm}
              onChange={(e) => {
                setPinConfirm(e.target.value.replace(/\D/g, '').slice(0, 4));
                setPinFeedback(null);
              }}
              placeholder="••••"
              className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-black tracking-[0.4em] font-mono-num focus:outline-none focus:border-[#FF6A00]"
            />
          </div>
          <button
            type="submit"
            disabled={pinSaving}
            className="h-11 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {pinSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{hasColabPin ? 'Atualizar PIN' : 'Salvar PIN'}</span>
          </button>
        </form>

        {pinFeedback && (
          <div
            className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border ${
              pinFeedback.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {pinFeedback.text}
          </div>
        )}
      </div>

      {/* Cadastrar Colaborador */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2.5 border-b border-[#FFF0E6] pb-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-neutral-900">
              Cadastrar colaborador
            </h3>
            <p className="text-xs text-neutral-500">
              Ele entra pelo mesmo campo de login usando nome de usuário e senha, direto na loja {lojaNome}.
            </p>
          </div>
        </div>

        <form onSubmit={handleCreateSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Nome da pessoa *
              </label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  setFormFeedback(null);
                }}
                placeholder="Ex: Maria Silva"
                className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Nome de usuário *
              </label>
              <input
                type="text"
                required
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setFormFeedback(null);
                }}
                placeholder="Ex: maria.burguer"
                className={`w-full h-11 px-3 rounded-xl border text-sm focus:outline-none ${
                  usernameStatus === 'err'
                    ? 'border-red-400 bg-red-50/60 focus:border-red-500'
                    : usernameStatus === 'ok'
                    ? 'border-emerald-400 bg-emerald-50/40 focus:border-emerald-500'
                    : 'border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]'
                }`}
              />
              {usernameStatus === 'checking' && (
                <p className="text-[11px] font-bold text-neutral-500 mt-1 flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Verificando usuário...
                </p>
              )}
              {usernameStatus === 'err' && usernameError && (
                <p className="text-[11px] font-bold text-red-600 mt-1">
                  {usernameError}
                </p>
              )}
              {usernameStatus === 'ok' && (
                <p className="text-[11px] font-bold text-emerald-700 mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Usuário disponível
                </p>
              )}
              {usernameStatus === 'idle' && (
                <p className="text-[10px] text-neutral-500 mt-1">
                  Mínimo 8 caracteres. Só letras minúsculas, números, ponto e underline (sem espaço e sem @).
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                Senha inicial *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setFormFeedback(null);
                }}
                placeholder="Mínimo 6 caracteres"
                className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </div>

          {formFeedback && (
            <div
              className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border ${
                formFeedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {formFeedback.text}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!canSubmitNew}
              className="h-11 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {savingNew ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              <span>{savingNew ? 'Cadastrando...' : 'Salvar colaborador'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Lista de Colaboradores */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-[#FFF0E6] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-neutral-900">
                Colaboradores cadastrados ({colaboradores.length})
              </h3>
              <p className="text-xs text-neutral-500">
                Não veem Financeiro, Perfil nem outras lojas.
              </p>
            </div>
          </div>
        </div>

        {loadingList ? (
          <div className="py-8 text-center text-xs font-bold text-neutral-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00]" />
            Carregando colaboradores...
          </div>
        ) : listError ? (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-bold text-red-700">
            {listError}
          </div>
        ) : colaboradores.length === 0 ? (
          <p className="py-6 text-center text-xs font-semibold text-neutral-500">
            Nenhum colaborador cadastrado ainda.
          </p>
        ) : (
          <div className="space-y-2.5">
            {colaboradores.map((colab) => {
              const isBusy = busyColabId === colab.id;
              return (
                <div
                  key={colab.id}
                  className="rounded-2xl border border-[#FFD6BA] bg-[#FFFDFB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-extrabold text-neutral-900 truncate">
                        {colab.nome}
                      </p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          colab.ativo
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-neutral-200 text-neutral-700'
                        }`}
                      >
                        {colab.ativo ? 'Ativo' : 'Desativado'}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 font-mono-num">
                      Usuário: <strong className="text-neutral-900">{colab.username}</strong>
                    </p>
                    {colab.createdAt && (
                      <p className="text-[11px] text-neutral-400">
                        Criado em {new Date(colab.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => {
                        setPwdModalColab(colab);
                        setNewColabPassword('');
                        setPwdError(null);
                      }}
                      className="h-9 px-3 rounded-xl bg-[#FFF0E6] hover:bg-[#FFE3D1] border border-[#FFD6BA] text-[#FF6A00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      Trocar senha
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleToggleAtivo(colab)}
                      className={`h-9 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                        colab.ativo
                          ? 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800'
                          : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700'
                      }`}
                    >
                      {colab.ativo ? (
                        <>
                          <UserX className="w-3.5 h-3.5" />
                          Desativar
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-3.5 h-3.5" />
                          Ativar
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setDeleteConfirmColab(colab)}
                      className="h-9 px-3 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Excluir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Trocar Senha do Colaborador */}
      {pwdModalColab &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Trocar senha de ${pwdModalColab.nome}`}
            onClick={() => {
              if (!pwdSaving) setPwdModalColab(null);
            }}
            className="fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <form
              onSubmit={handleSubmitNewPassword}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold truncate">
                  Trocar senha · {pwdModalColab.nome}
                </h3>
                <button
                  type="button"
                  disabled={pwdSaving}
                  onClick={() => setPwdModalColab(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Nova senha para {pwdModalColab.username}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newColabPassword}
                    onChange={(e) => {
                      setNewColabPassword(e.target.value);
                      setPwdError(null);
                    }}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                {pwdError && (
                  <p className="text-xs font-bold text-red-600">{pwdError}</p>
                )}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={pwdSaving}
                    onClick={() => setPwdModalColab(null)}
                    className="h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={pwdSaving}
                    className="h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                  >
                    {pwdSaving ? 'Salvando...' : 'Salvar senha'}
                  </button>
                </div>
              </div>
            </form>
          </div>,
          document.body
        )}

      {/* Modal Confirmar Exclusão (em seguida pede PIN do dono) */}
      {deleteConfirmColab &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Excluir colaborador ${deleteConfirmColab.nome}`}
            onClick={() => setDeleteConfirmColab(null)}
            className="fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-red-600 rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-red-600 text-white px-5 py-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold truncate">
                  Excluir colaborador
                </h3>
                <button
                  type="button"
                  onClick={() => setDeleteConfirmColab(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <p className="text-base font-extrabold text-neutral-900">
                    Tem certeza que quer excluir {deleteConfirmColab.nome}?
                  </p>
                  <p className="text-xs text-neutral-600">
                    Depois de confirmar, pediremos o <strong>PIN do dono</strong>. Ele não poderá mais entrar, o usuário <strong>{deleteConfirmColab.username}</strong> ficará livre para reuso e o histórico dele continuará salvo.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmColab(null)}
                    className="h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleConfirmDeleteWithOwnerPin(deleteConfirmColab)
                    }
                    className="h-11 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
                  >
                    Continuar com PIN
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
