import storeAcaiHero from '../assets/images/store_acai_hero_1795286544887.jpg';
import storeBurgerHero from '../assets/images/store_burger_hero_1795286544284.jpg';
import storePizzaHero from '../assets/images/store_pizza_hero_1795286544724.jpg';
import storeSushiHero from '../assets/images/store_sushi_hero_1795286543973.jpg';
import dishAcaiBowl from '../assets/images/dish_acai_bowl_1796686875791.jpg';
import dishBebidas from '../assets/images/dish_bebidas_geladas_1796949512176.jpg';
import dishChurrasquinho from '../assets/images/dish_churrasquinho_espetinho_1796949514421.jpg';
import dishJaponesa from '../assets/images/dish_comida_japonesa_1796686877205.jpg';
import dishCoxinha from '../assets/images/dish_coxinha_brasileira_1796949513791.jpg';
import dishMoqueca from '../assets/images/dish_moqueca_capixaba_1796686872120.jpg';
import dishPizza from '../assets/images/dish_pizza_artesanal_1796686874431.jpg';
import dishTorta from '../assets/images/dish_torta_capixaba_1796686875542.jpg';
import promoCombo from '../assets/images/btmfood_promo_combo_1795731802683.jpg';
import promoPizza from '../assets/images/btmfood_promo_pizza_1795731803698.jpg';

const STORE_FALLBACK_POOL = [
  storeBurgerHero,
  storePizzaHero,
  storeAcaiHero,
  storeSushiHero,
  dishMoqueca,
  dishChurrasquinho,
  dishCoxinha,
  dishBebidas,
];

const PRODUCT_FALLBACK_POOL = [
  promoCombo,
  dishPizza,
  dishAcaiBowl,
  dishJaponesa,
  dishChurrasquinho,
  dishCoxinha,
  dishMoqueca,
  dishTorta,
  dishBebidas,
  promoPizza,
];

function normImgKey(raw?: string | null): string {
  return String(raw ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function stableHashIndex(seed: string, length: number): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % Math.max(1, length);
}

/**
 * Valida se uma URL de imagem é segura e utilizável (evita paths `/src/...` quebrados em produção e esquemas inseguros).
 */
export function isUsableImageUrl(raw?: string | null): boolean {
  const s = String(raw ?? '').trim();
  if (!s) return false;
  if (s.startsWith('/src/')) return false;
  if (/^(javascript|vbscript):/i.test(s)) return false;
  return (
    s.startsWith('http://') ||
    s.startsWith('https://') ||
    s.startsWith('/') ||
    s.startsWith('data:image/')
  );
}

/**
 * Retorna a foto real da loja quando cadastrada, ou uma imagem temática distinta por categoria/nome
 * (evitando imagem quebrada ou repetida genérica).
 */
export function resolveStoreImageUrl(store: {
  id?: number | string;
  nome?: string | null;
  categoria?: string | null;
  imagemUrl?: string | null;
}): string {
  if (isUsableImageUrl(store.imagemUrl)) {
    return String(store.imagemUrl).trim();
  }
  const text = `${normImgKey(store.categoria)} ${normImgKey(store.nome)}`;
  if (/pizza|pizzaria|forno|calzone/.test(text)) return storePizzaHero;
  if (/acai|sorvet|gelat|doc|bolo|confeit|sobremes/.test(text)) return storeAcaiHero;
  if (/sushi|japon|temaki|oriental|yakisoba/.test(text)) return storeSushiHero;
  if (/burg|hamburg|lanch|x-|artesanal|sanduich/.test(text)) return storeBurgerHero;
  if (/churras|espet|grill|brasa|carne/.test(text)) return dishChurrasquinho;
  if (/salgad|coxinh|padaria|pastel|empada/.test(text)) return dishCoxinha;
  if (/bebid|agua|gas|adega|distribuidor|cervej|chopp|suco|deposito/.test(text)) {
    return dishBebidas;
  }
  if (/moquec|peix|frutos do mar|capixab|marmit|restaur|comida/.test(text)) {
    return dishMoqueca;
  }
  const idx = stableHashIndex(`${store.id ?? ''}-${text}`, STORE_FALLBACK_POOL.length);
  return STORE_FALLBACK_POOL[idx];
}

/**
 * Retorna a foto real do produto quando cadastrada, ou uma imagem temática específica do item
 * (nunca repetindo a mesma imagem genérica em todos os produtos do cardápio).
 */
export function resolveProductImageUrl(
  item: {
    id?: string | number;
    nome?: string | null;
    categoriaCardapio?: string | null;
    imagemUrl?: string | null;
  },
  store?: {
    id?: number | string;
    nome?: string | null;
    categoria?: string | null;
    imagemUrl?: string | null;
  } | null
): string {
  if (isUsableImageUrl(item.imagemUrl)) {
    return String(item.imagemUrl).trim();
  }
  const text = `${normImgKey(item.nome)} ${normImgKey(item.categoriaCardapio)}`;
  if (/pizza|calzone|broto|gigante|calabresa|portuguesa|mussarela|quatro queijos/.test(text)) {
    return /combo|promoc|familia/.test(text) ? promoPizza : dishPizza;
  }
  if (/acai|cupuacu|sorvet|milk|shake|sobremes|pudim|bolo|torta doce|brigadeiro/.test(text)) {
    return dishAcaiBowl;
  }
  if (/sushi|sashimi|temaki|hot roll|uramaki|niguiri|japon|combinado|barca/.test(text)) {
    return dishJaponesa;
  }
  if (/bebid|refri|coca|guarana|fanta|sprite|suco|agua|cervej|heineken|brahma|skol|chopp|lata|litrao|2l|600ml|gas/.test(text)) {
    return dishBebidas;
  }
  if (/churras|espet|picanha|alcatra|frango na brasa|costela|maminha|contra/.test(text)) {
    return dishChurrasquinho;
  }
  if (/coxinh|salgad|pastel|kibe|quibe|risol|bolinh|enrolad|empada|esfiha|pao de queijo/.test(text)) {
    return dishCoxinha;
  }
  if (/torta capixaba|bacalhau|palmito/.test(text)) {
    return dishTorta;
  }
  if (/moquec|peix|camarao|marmit|prato feito|pf|executivo|feijoad|strogonoff|lasanha|macarrao/.test(text)) {
    return dishMoqueca;
  }
  if (/burg|hamburg|x-tudo|x-bacon|x-salada|x-egg|combo|lanche|batata|fritas|hot dog|cachorro/.test(text)) {
    return promoCombo;
  }
  if (store && isUsableImageUrl(store.imagemUrl)) {
    return String(store.imagemUrl).trim();
  }
  const idx = stableHashIndex(
    `${store?.id ?? ''}-${item.id ?? ''}-${text}`,
    PRODUCT_FALLBACK_POOL.length
  );
  return PRODUCT_FALLBACK_POOL[idx];
}
