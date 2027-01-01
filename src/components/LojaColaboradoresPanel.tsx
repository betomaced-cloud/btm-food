import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  MoreVertical,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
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
  getLojaColaboradoresPinMap,
  listLojaColaboradores,
  LOJA_COLABORADOR_PERMISSOES_LIST,
  normalizeLojaColaboradorPermissoes,
  saveLojaColaboradorUserPin,
  toggleLojaColaboradorAtivo,
  updateLojaColaboradorPermissao,
  validateLojaColaboradorPassword,
  validateLojaColaboradorUsername,
  type LojaColaboradorPermissaoKey,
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
  const [pinStatusMap, setPinStatusMap] = useState<Record<string, boolean>>({});
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  // Menu de ações ao clicar em um colaborador
  const [openMenuColabId, setOpenMenuColabId] = useState<string | null>(null);

  // Formulário de cadastro
  const [nome, setNome] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState<
    'idle' | 'checking' | 'ok' | 'err'
  >('idle');
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [savingNew, setSavingNew] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  // Modal Cadastrar / Trocar PIN individual
  const [pinModalColab, setPinModalColab] =
    useState<LojaColaboradorPublic | null>(null);
  const [pinModalIsUpdate, setPinModalIsUpdate] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [pinSaving, setPinSaving] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  // Modal Trocar senha de colaborador
  const [pwdModalColab, setPwdModalColab] =
    useState<LojaColaboradorPublic | null>(null);
  const [newColabPassword, setNewColabPassword] = useState('');
  const [showModalPassword, setShowModalPassword] = useState(false);
  const [pwdSaving, setPwdSaving] = useState(false);
  const [pwdError, setPwdError] = useState<string | null>(null);

  // Modal Permissões individuais do colaborador
  const [permModalColab, setPermModalColab] =
    useState<LojaColaboradorPublic | null>(null);
  const [permSavingKey, setPermSavingKey] =
    useState<LojaColaboradorPermissaoKey | null>(null);
  const [permError, setPermError] = useState<string | null>(null);

  // Ações
  const [busyColabId, setBusyColabId] = useState<string | null>(null);
  const [deleteConfirmColab, setDeleteConfirmColab] =
    useState<LojaColaboradorPublic | null>(null);

  const loadAll = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const [list, pinMap] = await Promise.all([
        listLojaColaboradores(lojaId),
        getLojaColaboradoresPinMap(lojaId).catch(() => ({} as Record<string, boolean>)),
      ]);
      setColaboradores(list);
      setPinStatusMap(pinMap);
    } catch (err) {
      setListError(
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os colaboradores.'
      );
    } finally {
      setLoadingList(false);
    }
  }, [lojaId]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (!openMenuColabId) return;
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-colab-action-menu="true"]')) return;
      setOpenMenuColabId(null);
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenuColabId(null);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [openMenuColabId]);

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

  const passwordCheck = validateLojaColaboradorPassword(password, {
    nome,
    username,
    lojaNome,
  });
  const newModalPasswordCheck = validateLojaColaboradorPassword(
    newColabPassword,
    {
      nome: pwdModalColab?.nome,
      username: pwdModalColab?.username,
      lojaNome,
    }
  );

  const handleOpenPinModal = (colab: LojaColaboradorPublic) => {
    setOpenMenuColabId(null);
    setPinModalColab(colab);
    setPinModalIsUpdate(Boolean(pinStatusMap[colab.id]));
    setPinInput('');
    setPinConfirm('');
    setPinError(null);
  };

  const handleOpenPermModal = (colab: LojaColaboradorPublic) => {
    setOpenMenuColabId(null);
    setPermModalColab({
      ...colab,
      permissoes: normalizeLojaColaboradorPermissoes(colab.permissoes),
    });
    setPermSavingKey(null);
    setPermError(null);
  };

  const handleTogglePermissao = async (
    colab: LojaColaboradorPublic,
    permissao: LojaColaboradorPermissaoKey,
    nextEnabled: boolean
  ) => {
    if (permSavingKey) return;
    setPermSavingKey(permissao);
    setPermError(null);
    try {
      const updated = await updateLojaColaboradorPermissao({
        lojaId,
        colab,
        permissao,
        enabled: nextEnabled,
      });
      setColaboradores((prev) =>
        prev.map((c) => (c.id === updated.id ? updated : c))
      );
      setPermModalColab(updated);
      const itemLabel =
        LOJA_COLABORADOR_PERMISSOES_LIST.find((p) => p.key === permissao)?.label ||
        permissao;
      onNotify?.(
        'ok',
        `${itemLabel} ${nextEnabled ? 'ligada' : 'desligada'} para ${colab.nome}.`
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Não foi possível atualizar a permissão agora.';
      setPermError(msg);
      onNotify?.('err', msg);
    } finally {
      setPermSavingKey(null);
    }
  };

  const handleSaveUserPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinModalColab) return;
    setPinError(null);
    const cleanPin = pinInput.replace(/\D/g, '');
    const cleanConfirm = pinConfirm.replace(/\D/g, '');
    if (!/^\d{4}$/.test(cleanPin)) {
      setPinError('Digite exatamente 4 números para o PIN.');
      return;
    }
    if (cleanPin !== cleanConfirm) {
      setPinError('Os dois PINs não coincidem.');
      return;
    }
    setPinSaving(true);
    try {
      await saveLojaColaboradorUserPin({
        lojaId,
        colab: pinModalColab,
        rawPin: cleanPin,
        isUpdate: pinModalIsUpdate,
      });
      setPinStatusMap((prev) => ({ ...prev, [pinModalColab.id]: true }));
      const colabNome = pinModalColab.nome;
      const wasUpdate = pinModalIsUpdate;
      setPinModalColab(null);
      setPinInput('');
      setPinConfirm('');
      onNotify?.(
        'ok',
        wasUpdate
          ? `PIN de ${colabNome} atualizado com sucesso!`
          : `PIN de ${colabNome} cadastrado com sucesso!`
      );
    } catch (err) {
      setPinError(
        err instanceof Error ? err.message : 'Erro ao salvar PIN do colaborador.'
      );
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
    if (!passwordCheck.valid) {
      setFormFeedback({
        type: 'err',
        text:
          passwordCheck.error ||
          'A senha precisa ter pelo menos 8 caracteres, com letra e número.',
      });
      return;
    }

    setSavingNew(true);
    try {
      const created = await createLojaColaborador({
        lojaId,
        lojaNome,
        nome: cleanNome,
        username: check.username,
        password,
      });
      setColaboradores((prev) => [created, ...prev]);
      setPinStatusMap((prev) => ({ ...prev, [created.id]: false }));
      setNome('');
      setUsername('');
      setPassword('');
      setShowNewPassword(false);
      setUsernameStatus('idle');
      setUsernameError(null);
      setFormFeedback({
        type: 'ok',
        text: `Colaborador ${created.nome} cadastrado com usuário "${created.username}". Clique nele na lista para cadastrar o PIN individual.`,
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
    setOpenMenuColabId(null);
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
    if (!newModalPasswordCheck.valid) {
      setPwdError(
        newModalPasswordCheck.error ||
          'A nova senha precisa ter pelo menos 8 caracteres, com letra e número.'
      );
      return;
    }
    setPwdSaving(true);
    try {
      const updated = await changeLojaColaboradorPassword({
        lojaId,
        lojaNome,
        colab: pwdModalColab,
        newPassword: newColabPassword,
      });
      setColaboradores((prev) =>
        prev.map((c) => (c.id === updated.id ? updated : c))
      );
      setPwdModalColab(null);
      setNewColabPassword('');
      setShowModalPassword(false);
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
          setPinStatusMap((prev) => {
            const next = { ...prev };
            delete next[colab.id];
            return next;
          });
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
    passwordCheck.valid &&
    !savingNew;

  return (
    <div className="space-y-3">
      {/* Cadastrar Colaborador */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-2xl sm:rounded-3xl p-4 sm:px-5 sm:py-3.5 space-y-2.5 shadow-sm">
        <div className="flex items-center gap-2 border-b border-[#FFF0E6] pb-2">
          <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
            <UserPlus className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-neutral-900 whitespace-nowrap">
              Cadastrar colaborador
            </h3>
            <p className="text-[11px] text-neutral-500 truncate">
              Acesso pelo mesmo login na loja {lojaNome}.
            </p>
          </div>
        </div>

        <form onSubmit={handleCreateSubmit} className="space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 items-start">
            <div className="min-w-0">
              <label className="block text-[11px] font-bold text-neutral-700 mb-0.5">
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
                className="w-full h-10 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm focus:outline-none focus:border-[#FF6A00]"
              />
            </div>

            <div className="min-w-0">
              <label className="block text-[11px] font-bold text-neutral-700 mb-0.5">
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
                className={`w-full h-10 px-3 rounded-xl border text-sm focus:outline-none ${
                  usernameStatus === 'err'
                    ? 'border-red-400 bg-red-50/60 focus:border-red-500'
                    : usernameStatus === 'ok'
                    ? 'border-emerald-400 bg-emerald-50/40 focus:border-emerald-500'
                    : 'border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]'
                }`}
              />
              {usernameStatus === 'checking' && (
                <p className="text-[10px] font-bold text-neutral-500 mt-0.5 flex items-center gap-1 whitespace-nowrap truncate">
                  <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                  <span className="truncate">Verificando usuário...</span>
                </p>
              )}
              {usernameStatus === 'err' && usernameError && (
                <p
                  title={usernameError}
                  className="text-[10px] font-bold text-red-600 mt-0.5 whitespace-nowrap truncate"
                >
                  {usernameError}
                </p>
              )}
              {usernameStatus === 'ok' && (
                <p className="text-[10px] font-bold text-emerald-700 mt-0.5 flex items-center gap-1 whitespace-nowrap truncate">
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span className="truncate">Usuário disponível</span>
                </p>
              )}
              {usernameStatus === 'idle' && (
                <p
                  title="Mínimo 8 caracteres. Só letras minúsculas, números, ponto e underline (sem espaço e sem @)."
                  className="text-[10px] text-neutral-500 mt-0.5 whitespace-nowrap truncate"
                >
                  Mín. 8 chars: minúsc., números, . e _
                </p>
              )}
            </div>

            <div className="min-w-0">
              <label className="block text-[11px] font-bold text-neutral-700 mb-0.5">
                Senha inicial *
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setFormFeedback(null);
                  }}
                  placeholder="Mín. 8 chars, letra e número"
                  className={`w-full h-10 pl-3 pr-10 rounded-xl border text-sm focus:outline-none ${
                    password && !passwordCheck.valid
                      ? 'border-red-400 bg-red-50/60 focus:border-red-500'
                      : password && passwordCheck.valid
                      ? 'border-emerald-400 bg-emerald-50/40 focus:border-emerald-500'
                      : 'border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={
                    showNewPassword ? 'Esconder senha' : 'Mostrar senha'
                  }
                  title={showNewPassword ? 'Esconder senha' : 'Mostrar senha'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-neutral-500 hover:text-[#FF6A00] hover:bg-[#FFF0E6] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {!password ? (
                <p
                  title="Mínimo 8 caracteres, com pelo menos 1 letra e 1 número."
                  className="text-[10px] text-neutral-500 mt-0.5 whitespace-nowrap truncate"
                >
                  Mín. 8 chars, letra e número
                </p>
              ) : passwordCheck.valid ? (
                <p className="text-[10px] font-bold text-emerald-700 mt-0.5 flex items-center gap-1 whitespace-nowrap truncate">
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span className="truncate">Senha forte válida</span>
                </p>
              ) : (
                <p
                  title={passwordCheck.error || undefined}
                  className="text-[10px] font-bold text-red-600 mt-0.5 md:whitespace-nowrap md:truncate"
                >
                  {passwordCheck.error}
                </p>
              )}
            </div>
          </div>

          {formFeedback && (
            <div
              className={`rounded-xl px-3 py-2 text-xs font-bold border ${
                formFeedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {formFeedback.text}
            </div>
          )}

          <div className="flex justify-end pt-0.5">
            <button
              type="submit"
              disabled={!canSubmitNew}
              className="h-9 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {savingNew ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Plus className="w-3.5 h-3.5" />
              )}
              <span>{savingNew ? 'Cadastrando...' : 'Salvar colaborador'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Lista de Colaboradores */}
      <div className="bg-white border-2 border-[#FFD6BA] rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm overflow-visible">
        <div className="flex items-center justify-between gap-2 border-b border-[#FFF0E6] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-neutral-900">
              Colaboradores cadastrados ({colaboradores.length})
            </h3>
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
              const hasPin = Boolean(pinStatusMap[colab.id]);
              const isMenuOpen = openMenuColabId === colab.id;

              return (
                <div
                  key={colab.id}
                  data-colab-action-menu="true"
                  className={`relative rounded-2xl border transition-colors ${
                    isMenuOpen
                      ? 'border-[#FF6A00] bg-[#FFF8F3]'
                      : 'border-[#FFD6BA] bg-[#FFFDFB] hover:border-[#FF6A00]/60 hover:bg-[#FFF9F4]'
                  }`}
                >
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() =>
                      setOpenMenuColabId((prev) =>
                        prev === colab.id ? null : colab.id
                      )
                    }
                    className="w-full p-4 flex items-center justify-between gap-3 text-left cursor-pointer disabled:opacity-50"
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
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                            hasPin
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          {hasPin ? 'PIN ativo' : 'Sem PIN'}
                        </span>
                        {(() => {
                          const normalizedPerms =
                            normalizeLojaColaboradorPermissoes(colab.permissoes);
                          const activeCount = LOJA_COLABORADOR_PERMISSOES_LIST.filter(
                            (item) => normalizedPerms[item.key]
                          ).length;
                          const totalCount = LOJA_COLABORADOR_PERMISSOES_LIST.length;
                          return (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                activeCount === totalCount
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-800 border border-amber-200'
                              }`}
                            >
                              {activeCount}/{totalCount} permissões
                            </span>
                          );
                        })()}
                      </div>
                      <p className="text-xs text-neutral-600 font-mono-num">
                        Usuário:{' '}
                        <strong className="text-neutral-900">
                          {colab.username}
                        </strong>
                      </p>
                      {colab.createdAt && (
                        <p className="text-[11px] text-neutral-400">
                          Criado em{' '}
                          {new Date(colab.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      )}
                    </div>

                    <span className="w-9 h-9 rounded-xl bg-white border border-[#FFD6BA] text-neutral-600 inline-flex items-center justify-center shrink-0">
                      {isBusy ? (
                        <Loader2 className="w-4 h-4 animate-spin text-[#FF6A00]" />
                      ) : (
                        <MoreVertical className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isMenuOpen && (
                    <div
                      role="menu"
                      aria-label={`Ações para ${colab.nome}`}
                      className="absolute right-3 top-[calc(100%-6px)] z-30 w-52 rounded-2xl bg-white border-2 border-[#FFD6BA] shadow-xl py-1.5 overflow-hidden"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleOpenPermModal(colab)}
                        className="w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 cursor-pointer"
                      >
                        <SlidersHorizontal className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        <span>Permissões</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleOpenPinModal(colab)}
                        className="w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        <span>{hasPin ? 'Trocar PIN' : 'Cadastrar PIN'}</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOpenMenuColabId(null);
                          setPwdModalColab(colab);
                          setNewColabPassword('');
                          setShowModalPassword(false);
                          setPwdError(null);
                        }}
                        className="w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-[#FF6A00] flex items-center gap-2.5 cursor-pointer"
                      >
                        <KeyRound className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        <span>Trocar senha</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => void handleToggleAtivo(colab)}
                        className="w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-neutral-800 hover:bg-[#FFF0E6] hover:text-amber-700 flex items-center gap-2.5 cursor-pointer"
                      >
                        {colab.ativo ? (
                          <>
                            <UserX className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Desativar</span>
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Ativar</span>
                          </>
                        )}
                      </button>

                      <div className="my-1 border-t border-[#FFF0E6]" />

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOpenMenuColabId(null);
                          setDeleteConfirmColab(colab);
                        }}
                        className="w-full px-3.5 py-2.5 text-left text-xs font-extrabold text-red-600 hover:bg-red-50 flex items-center gap-2.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 shrink-0" />
                        <span>Excluir</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Cadastrar / Trocar PIN Individual do Colaborador */}
      {pinModalColab &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${pinModalIsUpdate ? 'Trocar' : 'Cadastrar'} PIN de ${pinModalColab.nome}`}
            onClick={() => {
              if (!pinSaving) setPinModalColab(null);
            }}
            className="fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <form
              onSubmit={handleSaveUserPin}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold truncate">
                  {pinModalIsUpdate ? 'Trocar PIN' : 'Cadastrar PIN'} ·{' '}
                  {pinModalColab.nome}
                </h3>
                <button
                  type="button"
                  disabled={pinSaving}
                  onClick={() => setPinModalColab(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-xs text-neutral-600">
                  PIN individual de 4 números usado por{' '}
                  <strong>{pinModalColab.nome}</strong> para editar/excluir
                  produto e salvar horário. Precisa ser diferente do PIN do dono.
                </p>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {pinModalIsUpdate
                      ? 'Novo PIN (4 números)'
                      : 'Criar PIN (4 números)'}
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    required
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                      setPinError(null);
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
                    required
                    value={pinConfirm}
                    onChange={(e) => {
                      setPinConfirm(
                        e.target.value.replace(/\D/g, '').slice(0, 4)
                      );
                      setPinError(null);
                    }}
                    placeholder="••••"
                    className="w-full h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm font-black tracking-[0.4em] font-mono-num focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                {pinError && (
                  <p className="text-xs font-bold text-red-600">{pinError}</p>
                )}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={pinSaving}
                    onClick={() => setPinModalColab(null)}
                    className="h-11 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-extrabold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={pinSaving}
                    className="h-11 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                  >
                    {pinSaving ? 'Salvando...' : 'Salvar PIN'}
                  </button>
                </div>
              </div>
            </form>
          </div>,
          document.body
        )}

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
                  <div className="relative">
                    <input
                      type={showModalPassword ? 'text' : 'password'}
                      required
                      value={newColabPassword}
                      onChange={(e) => {
                        setNewColabPassword(e.target.value);
                        setPwdError(null);
                      }}
                      placeholder="Mín. 8 chars, letra e número"
                      className={`w-full h-11 pl-3 pr-11 rounded-xl border text-sm focus:outline-none ${
                        newColabPassword && !newModalPasswordCheck.valid
                          ? 'border-red-400 bg-red-50/60 focus:border-red-500'
                          : newColabPassword && newModalPasswordCheck.valid
                          ? 'border-emerald-400 bg-emerald-50/40 focus:border-emerald-500'
                          : 'border-[#FFD6BA] bg-[#FFF8F3] focus:border-[#FF6A00]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowModalPassword((prev) => !prev)}
                      aria-label={
                        showModalPassword ? 'Esconder senha' : 'Mostrar senha'
                      }
                      title={
                        showModalPassword ? 'Esconder senha' : 'Mostrar senha'
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-neutral-500 hover:text-[#FF6A00] hover:bg-[#FFF0E6] inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      {showModalPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {!newColabPassword ? (
                    <p className="text-[10px] text-neutral-500 mt-1">
                      Mínimo 8 caracteres, com pelo menos 1 letra e 1 número.
                    </p>
                  ) : newModalPasswordCheck.valid ? (
                    <p className="text-[11px] font-bold text-emerald-700 mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Senha forte válida
                    </p>
                  ) : (
                    <p className="text-[11px] font-bold text-red-600 mt-1">
                      {newModalPasswordCheck.error}
                    </p>
                  )}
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
                    disabled={pwdSaving || !newModalPasswordCheck.valid}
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

      {/* Modal Permissões individuais do colaborador */}
      {permModalColab &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Permissões de ${permModalColab.nome}`}
            onClick={() => {
              if (!permSavingKey) setPermModalColab(null);
            }}
            className="fixed inset-0 z-[1300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-[#FFD6BA] rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="bg-[#FF6A00] text-white px-5 py-4 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold truncate">
                    Permissões de {permModalColab.nome}
                  </h3>
                  <p className="text-[11px] text-white/90 font-mono-num truncate">
                    @{permModalColab.username} · Vale na hora, sem sair da conta
                  </p>
                </div>
                <button
                  type="button"
                  disabled={Boolean(permSavingKey)}
                  onClick={() => setPermModalColab(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer disabled:opacity-50 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-3 overflow-y-auto">
                {permError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-bold text-red-700">
                    {permError}
                  </div>
                )}

                <div className="divide-y divide-[#FFF0E6] border border-[#FFD6BA] rounded-2xl overflow-hidden">
                  {LOJA_COLABORADOR_PERMISSOES_LIST.map((perm) => {
                    const currentPerms = normalizeLojaColaboradorPermissoes(
                      permModalColab.permissoes
                    );
                    const isOn = currentPerms[perm.key];
                    const isSavingThis = permSavingKey === perm.key;
                    const isAnySaving = Boolean(permSavingKey);

                    return (
                      <div
                        key={perm.key}
                        className="px-4 py-3.5 bg-white flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-xs sm:text-sm font-extrabold text-neutral-900 leading-snug">
                            {perm.label}
                          </p>
                          <p className="text-[11px] text-neutral-500 leading-snug">
                            {perm.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={isOn}
                          aria-label={`${perm.label}: ${isOn ? 'ligado' : 'desligado'}`}
                          disabled={isAnySaving}
                          onClick={() =>
                            void handleTogglePermissao(
                              permModalColab,
                              perm.key,
                              !isOn
                            )
                          }
                          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                            isOn
                              ? 'bg-emerald-600 border-emerald-700'
                              : 'bg-neutral-200 border-neutral-300'
                          }`}
                        >
                          <span
                            className={`inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm transition-transform ${
                              isOn ? 'translate-x-6' : 'translate-x-0.5'
                            }`}
                          >
                            {isSavingThis ? (
                              <Loader2 className="w-3 h-3 animate-spin text-[#FF6A00]" />
                            ) : null}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <p className="text-[11px] text-neutral-500 leading-relaxed pt-1">
                  Perfil da loja, senha do dono, colaboradores, permissões, PIN do dono, financeiro e leitura do histórico continuam exclusivos do lojista.
                </p>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    disabled={Boolean(permSavingKey)}
                    onClick={() => setPermModalColab(null)}
                    className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                  >
                    Concluir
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
