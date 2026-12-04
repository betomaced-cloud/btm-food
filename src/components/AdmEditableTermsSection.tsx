import React, { useEffect, useState } from 'react';
import {
  Download,
  FileText,
  RotateCcw,
  Save,
  Store,
  Bike,
  UserCheck,
} from 'lucide-react';
import {
  BTMFOOD_TERMO_CLIENTE,
  BTMFOOD_TERMO_ENTREGADOR,
  BTMFOOD_TERMO_LOJA,
  Configuracao,
  TERMS_CONFIG_KEY_CLIENTE,
  TERMS_CONFIG_KEY_ENTREGADOR,
  TERMS_CONFIG_KEY_LOJA,
  formatTermsClausesForEditor,
} from '../types/btm.ts';
import { downloadTermsPdf } from '../lib/termsPdf.ts';

type EditableTermTab = 'LOJA' | 'ENTREGADOR' | 'CLIENTE';

export const AdmEditableTermsSection: React.FC<{
  configuracoes: Configuracao[];
  apiFetch: <T = unknown>(path: string, init?: RequestInit) => Promise<T>;
  onRefresh: () => Promise<void>;
  onNotify: (type: 'ok' | 'err', msg: string) => void;
}> = ({ configuracoes, apiFetch, onRefresh, onNotify }) => {
  const [selectedTab, setSelectedTab] = useState<EditableTermTab>('LOJA');
  const [lojaText, setLojaText] = useState('');
  const [entregadorText, setEntregadorText] = useState('');
  const [clienteText, setClienteText] = useState('');
  const [saving, setSaving] = useState(false);

  const savedLoja =
    configuracoes.find((c) => c.chave === TERMS_CONFIG_KEY_LOJA)?.valor ?? '';
  const savedEntregador =
    configuracoes.find((c) => c.chave === TERMS_CONFIG_KEY_ENTREGADOR)?.valor ?? '';
  const savedCliente =
    configuracoes.find((c) => c.chave === TERMS_CONFIG_KEY_CLIENTE)?.valor ?? '';

  useEffect(() => {
    setLojaText(formatTermsClausesForEditor(savedLoja, BTMFOOD_TERMO_LOJA));
  }, [savedLoja]);

  useEffect(() => {
    setEntregadorText(
      formatTermsClausesForEditor(savedEntregador, BTMFOOD_TERMO_ENTREGADOR)
    );
  }, [savedEntregador]);

  useEffect(() => {
    setClienteText(
      formatTermsClausesForEditor(savedCliente, BTMFOOD_TERMO_CLIENTE)
    );
  }, [savedCliente]);

  const currentValue =
    selectedTab === 'LOJA'
      ? lojaText
      : selectedTab === 'ENTREGADOR'
      ? entregadorText
      : clienteText;

  const setCurrentValue = (val: string) => {
    if (selectedTab === 'LOJA') setLojaText(val);
    else if (selectedTab === 'ENTREGADOR') setEntregadorText(val);
    else setClienteText(val);
  };

  const handleResetDefault = () => {
    if (selectedTab === 'LOJA') {
      setLojaText(BTMFOOD_TERMO_LOJA.join('\n'));
    } else if (selectedTab === 'ENTREGADOR') {
      setEntregadorText(BTMFOOD_TERMO_ENTREGADOR.join('\n'));
    } else {
      setClienteText(BTMFOOD_TERMO_CLIENTE.join('\n'));
    }
    onNotify(
      'ok',
      'Texto padrão restaurado no editor. Clique em "Salvar Termos" para aplicar.'
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lojaText.trim() || !entregadorText.trim() || !clienteText.trim()) {
      onNotify(
        'err',
        'Os termos da Loja, Entregador e Cliente não podem ficar vazios.'
      );
      return;
    }
    setSaving(true);
    try {
      await apiFetch('/api/configuracoes', {
        method: 'POST',
        body: JSON.stringify({
          items: [
            { chave: TERMS_CONFIG_KEY_LOJA, valor: lojaText.trim() },
            { chave: TERMS_CONFIG_KEY_ENTREGADOR, valor: entregadorText.trim() },
            { chave: TERMS_CONFIG_KEY_CLIENTE, valor: clienteText.trim() },
          ],
        }),
      });
      await onRefresh();
      onNotify(
        'ok',
        'Termos atualizados com sucesso! Os novos PDFs e cadastros já usam esse texto.'
      );
    } catch (err: unknown) {
      onNotify(
        'err',
        err instanceof Error ? err.message : 'Erro ao salvar os termos.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white border border-[#FFD6BA] rounded-xl p-5 space-y-4 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#FFF4EC] border border-[#FFD6BA] text-[#FF6A00] flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">
              Termos do App (Editáveis pelo ADM)
            </h2>
            <p className="text-[11px] text-slate-500">
              Edite os termos escritos (PDF de Loja e Entregador) e o termo digital do Cliente. Cada linha vira uma cláusula numerada.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setSelectedTab('LOJA')}
          className={`h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition-colors ${
            selectedTab === 'LOJA'
              ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
              : 'bg-[#FFF8F3] text-slate-700 border-[#FFD6BA] hover:bg-orange-50'
          }`}
        >
          <Store className="w-3.5 h-3.5" />
          Termo da Loja (PDF)
        </button>
        <button
          type="button"
          onClick={() => setSelectedTab('ENTREGADOR')}
          className={`h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition-colors ${
            selectedTab === 'ENTREGADOR'
              ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
              : 'bg-[#FFF8F3] text-slate-700 border-[#FFD6BA] hover:bg-orange-50'
          }`}
        >
          <Bike className="w-3.5 h-3.5" />
          Termo do Entregador (PDF)
        </button>
        <button
          type="button"
          onClick={() => setSelectedTab('CLIENTE')}
          className={`h-10 px-3 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 border transition-colors ${
            selectedTab === 'CLIENTE'
              ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
              : 'bg-[#FFF8F3] text-slate-700 border-[#FFD6BA] hover:bg-orange-50'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          Termo Digital do Cliente
        </button>
      </div>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-extrabold text-slate-800">
            {selectedTab === 'LOJA'
              ? 'Cláusulas do Termo Escrito da Loja (baixado em PDF para assinatura)'
              : selectedTab === 'ENTREGADOR'
              ? 'Cláusulas do Termo Escrito do Entregador (baixado em PDF para assinatura)'
              : 'Cláusulas do Termo Digital do Cliente (caixinhas no cadastro do cliente)'}
          </label>
          <span className="text-[11px] font-bold text-slate-500">
            {currentValue.length} / 20.000 caracteres
          </span>
        </div>
        <textarea
          rows={10}
          maxLength={20000}
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value)}
          placeholder="Escreva uma cláusula por linha..."
          className="w-full p-3.5 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3]/60 text-xs leading-relaxed text-slate-900 focus:outline-none focus:border-[#FF6A00] resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDefault}
            className="h-9 px-3 rounded-lg border border-orange-200 bg-white hover:bg-orange-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#FF6A00]" />
            Restaurar padrão
          </button>

          {(selectedTab === 'LOJA' || selectedTab === 'ENTREGADOR') && (
            <button
              type="button"
              onClick={() =>
                downloadTermsPdf({
                  type: selectedTab,
                  customTermsText: currentValue,
                })
              }
              className="h-9 px-3 rounded-lg border border-[#FFD6BA] bg-[#FFF4EC] hover:bg-[#FFE6D4] text-[#C24A00] text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Baixar prévia em PDF
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="h-10 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] text-white text-xs font-extrabold inline-flex items-center gap-1.5 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Salvando...' : 'Salvar Termos'}
        </button>
      </div>
    </form>
  );
};
