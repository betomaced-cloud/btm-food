import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Plus, Tag, X } from 'lucide-react';
import {
  MENU_CATEGORY_EXAMPLES,
  cleanMenuCategoryName,
  normalizeMenuCategoryKey,
  resolveCategoryChoice,
} from '../lib/menu-categories.ts';

interface MenuCategoryPickerProps {
  id?: string;
  value: string;
  onChange: (nextCategory: string) => void;
  existingCategories: ReadonlyArray<string>;
  disabled?: boolean;
  error?: boolean;
  compact?: boolean;
  placeholder?: string;
}

export const MenuCategoryPicker: React.FC<MenuCategoryPickerProps> = ({
  id,
  value,
  onChange,
  existingCategories,
  disabled = false,
  error = false,
  compact = false,
  placeholder = 'Escolher ou criar categoria...',
}) => {
  const [open, setOpen] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const selectedKey = normalizeMenuCategoryKey(value);

  // Mantém também a categoria selecionada visível se ainda não tiver sido salva em produto
  const allStoreCategories = useMemo(() => {
    const out = [...existingCategories];
    const currentClean = cleanMenuCategoryName(value);
    if (
      currentClean &&
      !out.some((cat) => normalizeMenuCategoryKey(cat) === selectedKey)
    ) {
      out.push(currentClean);
    }
    return out;
  }, [existingCategories, value, selectedKey]);

  const draftCleaned = cleanMenuCategoryName(draftName);
  const draftMatchesExisting = useMemo(() => {
    if (!draftCleaned) return null;
    const key = normalizeMenuCategoryKey(draftCleaned);
    return (
      allStoreCategories.find((cat) => normalizeMenuCategoryKey(cat) === key) ??
      null
    );
  }, [allStoreCategories, draftCleaned]);

  const suggestedExamples = useMemo(() => {
    const taken = new Set(
      allStoreCategories.map((cat) => normalizeMenuCategoryKey(cat))
    );
    return MENU_CATEGORY_EXAMPLES.filter(
      (example) => !taken.has(normalizeMenuCategoryKey(example))
    );
  }, [allStoreCategories]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleOpen = () => {
    if (disabled) return;
    setDraftName('');
    setInputError(null);
    setOpen(true);
  };

  const handleSelect = (category: string) => {
    const resolved = resolveCategoryChoice(category, allStoreCategories);
    if (!resolved) return;
    onChange(resolved);
    setDraftName('');
    setInputError(null);
    setOpen(false);
  };

  const handleCreateFromInput = () => {
    const cleaned = cleanMenuCategoryName(draftName);
    if (!cleaned) {
      setInputError('Digite o nome da categoria (ex: Marmitas, Bebidas).');
      inputRef.current?.focus();
      return;
    }
    handleSelect(cleaned);
  };

  const currentLabel = cleanMenuCategoryName(value);

  const sheet =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Selecionar ou criar categoria do produto"
            className="fixed inset-0 z-[1400] bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 touch-manipulation"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border-t sm:border border-[#FFD6BA] shadow-2xl flex flex-col max-h-[84dvh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cabeçalho fixo do bottom sheet */}
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[#FFF0E6] bg-[#FFF8F3] shrink-0">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-neutral-900">
                    Categoria do produto
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Escolha uma categoria do seu cardápio ou crie uma nova
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar lista de categorias"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-[#FFD6BA] text-neutral-700 hover:bg-[#FFF0E6] inline-flex items-center justify-center shrink-0 cursor-pointer touch-manipulation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Criar nova categoria */}
              <div className="px-4 pt-3.5 pb-3 border-b border-[#FFF0E6] shrink-0 space-y-1.5">
                <label className="block text-[11px] font-bold text-neutral-600">
                  Criar nova categoria
                </label>
                <div className="flex items-stretch gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    maxLength={60}
                    value={draftName}
                    onChange={(e) => {
                      setDraftName(e.target.value);
                      if (inputError) setInputError(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        e.stopPropagation();
                        handleCreateFromInput();
                      }
                    }}
                    placeholder="Ex: Marmitas, Bebidas, Sobremesas"
                    className="flex-1 min-w-0 h-11 px-3 rounded-xl border border-[#FFD6BA] bg-[#FFF8F3] text-sm text-neutral-900 focus:outline-none focus:border-[#FF6A00]"
                  />
                  <button
                    type="button"
                    onClick={handleCreateFromInput}
                    className="h-11 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55F00] active:scale-[0.98] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer touch-manipulation"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    {draftMatchesExisting ? 'Usar' : 'Criar'}
                  </button>
                </div>
                {inputError && (
                  <p className="text-[11px] font-bold text-red-600">
                    {inputError}
                  </p>
                )}
              </div>

              {/* Lista rolável de categorias do cardápio + exemplos rápidos */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3.5 space-y-4 pb-[max(env(safe-area-inset-bottom),20px)]">
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-neutral-500">
                    Categorias do seu cardápio
                  </p>
                  {allStoreCategories.length === 0 ? (
                    <div className="rounded-xl bg-[#FFF8F3] border border-dashed border-[#FFD6BA] px-3.5 py-3 text-xs text-neutral-600">
                      Você ainda não criou categorias neste cardápio. Digite o
                      nome acima ou toque em um exemplo abaixo.
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {allStoreCategories.map((cat) => {
                        const isSelected =
                          normalizeMenuCategoryKey(cat) === selectedKey;
                        return (
                          <button
                            key={normalizeMenuCategoryKey(cat)}
                            type="button"
                            onClick={() => handleSelect(cat)}
                            className={`w-full min-h-[48px] px-4 rounded-xl border text-left text-sm font-bold flex items-center justify-between gap-3 transition-colors cursor-pointer touch-manipulation ${
                              isSelected
                                ? 'bg-[#FFF0E6] border-[#FF6A00] text-[#FF6A00]'
                                : 'bg-white border-[#FFD6BA] text-neutral-900 active:bg-[#FFF0E6]'
                            }`}
                          >
                            <span className="truncate">{cat}</span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-[#FF6A00] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {suggestedExamples.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-neutral-500">
                      Exemplos rápidos (toque para usar)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedExamples.map((example) => (
                        <button
                          key={example}
                          type="button"
                          onClick={() => handleSelect(example)}
                          className="min-h-[40px] px-3.5 rounded-xl bg-[#FFF8F3] border border-[#FFD6BA] text-neutral-800 active:bg-[#FF6A00] active:text-white active:border-[#FF6A00] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer touch-manipulation"
                        >
                          <Tag className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`w-full ${
          compact ? 'min-h-[44px] text-xs bg-white' : 'min-h-[46px] text-sm bg-[#FFF8F3]'
        } px-3.5 rounded-xl border ${
          error ? 'border-red-400 ring-1 ring-red-200' : 'border-[#FFD6BA]'
        } font-semibold flex items-center justify-between gap-2 text-left focus:outline-none focus:border-[#FF6A00] active:bg-[#FFF0E6] disabled:opacity-50 cursor-pointer touch-manipulation transition-colors`}
      >
        <span
          className={`truncate ${
            currentLabel ? 'text-neutral-900' : 'text-neutral-400 font-normal'
          }`}
        >
          {currentLabel || placeholder}
        </span>
        <ChevronDown className="w-4 h-4 text-[#FF6A00] shrink-0" />
      </button>
      {sheet}
    </>
  );
};
