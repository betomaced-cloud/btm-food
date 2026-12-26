import type { MenuItem } from '../types/btm.ts';

export const MENU_CATEGORY_FALLBACK_LABEL = 'Sem categoria';

/**
 * Exemplos rápidos de seções de cardápio (não confundir com segmento da loja
 * como Restaurante, Pizzas, Hambúrgueres ou Japonesa).
 */
export const MENU_CATEGORY_EXAMPLES = [
  'Marmitas',
  'Pratos',
  'Lanches',
  'Porções',
  'Bebidas',
  'Sobremesas',
  'Combos',
  'Acompanhamentos',
] as const;

export function cleanMenuCategoryName(raw: string | null | undefined): string {
  return String(raw ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
}

export function normalizeMenuCategoryKey(raw: string | null | undefined): string {
  return cleanMenuCategoryName(raw)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Reúne apenas as categorias realmente usadas no cardápio da loja
 * (+ categorias novas criadas pelo lojista na sessão atual),
 * sem duplicar maiúsculas/minúsculas ou acentos.
 */
export function collectStoreMenuCategories(
  items: ReadonlyArray<Pick<MenuItem, 'categoriaCardapio'>>,
  extraCategories: ReadonlyArray<string> = []
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  const pushUnique = (raw: string | null | undefined) => {
    const cleaned = cleanMenuCategoryName(raw);
    if (!cleaned) return;
    const key = normalizeMenuCategoryKey(cleaned);
    if (!key || seen.has(key)) return;
    seen.add(key);
    result.push(cleaned);
  };

  for (const item of items) {
    pushUnique(item.categoriaCardapio);
  }
  for (const extra of extraCategories) {
    pushUnique(extra);
  }

  return result;
}

/**
 * Se o lojista digitar uma categoria que já existe no cardápio (mesmo com
 * diferença de maiúsculas ou acentos), reutiliza o nome já salvo.
 */
export function resolveCategoryChoice(
  typed: string,
  existingCategories: ReadonlyArray<string>
): string {
  const cleaned = cleanMenuCategoryName(typed);
  if (!cleaned) return '';
  const key = normalizeMenuCategoryKey(cleaned);
  const existing = existingCategories.find(
    (cat) => normalizeMenuCategoryKey(cat) === key
  );
  return existing ?? cleaned;
}

export interface GroupedMenuCategory<T extends Pick<MenuItem, 'categoriaCardapio'> = MenuItem> {
  category: string;
  key: string;
  items: T[];
}

/**
 * Agrupa os itens do cardápio por categoria (mantendo a ordem em que cada
 * categoria aparece na loja e deixando itens sem categoria por último).
 */
export function groupMenuItemsByCategory<
  T extends Pick<MenuItem, 'categoriaCardapio'> = MenuItem
>(items: ReadonlyArray<T>): GroupedMenuCategory<T>[] {
  const byKey = new Map<string, GroupedMenuCategory<T>>();
  const ordered: GroupedMenuCategory<T>[] = [];
  let uncategorized: GroupedMenuCategory<T> | null = null;

  for (const item of items) {
    const cleaned = cleanMenuCategoryName(item.categoriaCardapio);
    if (!cleaned) {
      if (!uncategorized) {
        uncategorized = {
          category: MENU_CATEGORY_FALLBACK_LABEL,
          key: '__sem_categoria__',
          items: [],
        };
      }
      uncategorized.items.push(item);
      continue;
    }
    const key = normalizeMenuCategoryKey(cleaned);
    const existing = byKey.get(key);
    if (existing) {
      existing.items.push(item);
    } else {
      const group: GroupedMenuCategory<T> = {
        category: cleaned,
        key,
        items: [item],
      };
      byKey.set(key, group);
      ordered.push(group);
    }
  }

  if (uncategorized) {
    ordered.push(uncategorized);
  }
  return ordered;
}
