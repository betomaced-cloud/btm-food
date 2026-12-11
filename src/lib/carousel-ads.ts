import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase.ts';
import type { Configuracao } from '../types/btm.ts';

import sushiAdWomanImg from '../assets/images/btm_sushi_ad_menu_1796770273763.jpg';
import moquecaImg from '../assets/images/dish_moqueca_capixaba_1796686872120.jpg';
import tortaImg from '../assets/images/dish_torta_capixaba_1796686875542.jpg';
import pizzaImg from '../assets/images/dish_pizza_artesanal_1796686874431.jpg';
import acaiImg from '../assets/images/dish_acai_bowl_1796686875791.jpg';
import japonesaImg from '../assets/images/dish_comida_japonesa_1796686877205.jpg';
import bebidasImg from '../assets/images/dish_bebidas_geladas_1796949512176.jpg';
import coxinhaImg from '../assets/images/dish_coxinha_brasileira_1796949513791.jpg';
import churrasquinhoImg from '../assets/images/dish_churrasquinho_espetinho_1796949514421.jpg';

export const CAROUSEL_ADS_CONFIG_KEY = 'carrossel_publicidade_lista';
export const CAROUSEL_IMG_KEY_PREFIX = 'carrossel_img_';
export const CAROUSEL_ADS_UPDATED_EVENT = 'btm:carousel-ads-updated';
const CAROUSEL_CACHE_STORAGE_KEY = 'btm_carousel_publicidade_cache_v2';

export interface FoodCarouselSlide {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  fallbackGradient: string;
  objectPosition?: string;
}

export interface CarouselAdConfigItem {
  id: string;
  name: string;
  subtitle: string;
  alt?: string;
  /** 'builtin:<key>' para artes oficiais, URL externa (https://...) ou vazio se usar imageConfigKey */
  image: string;
  /** Chave do documento individual em `configuracoes` quando a imagem foi enviada do aparelho */
  imageConfigKey?: string;
  fallbackGradient?: string;
  objectPosition?: string;
  ativo: boolean;
  isBuiltin?: boolean;
  order: number;
  createdAt?: string;
}

export interface ResolvedCarouselAd extends CarouselAdConfigItem {
  resolvedImage: string;
  resolvedAlt: string;
  resolvedGradient: string;
}

export const BUILTIN_CAROUSEL_IMAGES: Record<string, string> = {
  'sushi-btm-app': sushiAdWomanImg,
  'moqueca-capixaba': moquecaImg,
  'torta-capixaba': tortaImg,
  pizza: pizzaImg,
  acai: acaiImg,
  'comida-japonesa': japonesaImg,
  bebidas: bebidasImg,
  coxinha: coxinhaImg,
  churrasquinho: churrasquinhoImg,
};

export const DEFAULT_CAROUSEL_ADS: CarouselAdConfigItem[] = [
  {
    id: 'sushi-btm-app',
    name: 'BTMFood',
    subtitle:
      'Peça sushi, pizza, hambúrguer, churrasco e muito mais direto pelo BTMFood com entrega rápida.',
    image: 'builtin:sushi-btm-app',
    alt: 'Cliente comprando pelo aplicativo BTMFood com pizza, hambúrguer, churrasco e sushi na tela e barca de sushi na mesa',
    fallbackGradient: 'from-[#2a1508] via-[#5c260a] to-[#120b07]',
    objectPosition: 'object-[55%_22%]',
    ativo: true,
    isBuiltin: true,
    order: 0,
  },
  {
    id: 'moqueca-capixaba',
    name: 'Moqueca Capixaba',
    subtitle:
      'Panela de barro fumegante com peixe fresco, camarão, arroz soltinho e pirão.',
    image: 'builtin:moqueca-capixaba',
    alt: 'Moqueca Capixaba servida em panela de barro com arroz, pirão e limão',
    fallbackGradient: 'from-[#3a1608] via-[#6e2a0d] to-[#1a0b05]',
    ativo: true,
    isBuiltin: true,
    order: 1,
  },
  {
    id: 'torta-capixaba',
    name: 'Torta Capixaba',
    subtitle:
      'Assada na panela de barro, douradinha por cima e recheada com bacalhau, camarão e palmito.',
    image: 'builtin:torta-capixaba',
    alt: 'Torta Capixaba dourada na panela de barro com ovos, azeitonas e cebola',
    fallbackGradient: 'from-[#3b2109] via-[#704010] to-[#1b1006]',
    ativo: true,
    isBuiltin: true,
    order: 2,
  },
  {
    id: 'pizza',
    name: 'Pizza',
    subtitle:
      'Massa artesanal assada no forno a lenha, borda crocante e queijo derretendo.',
    image: 'builtin:pizza',
    alt: 'Pizza artesanal assada em forno a lenha com muçarela derretida e manjericão fresco',
    fallbackGradient: 'from-[#38100a] via-[#6b1f14] to-[#190907]',
    ativo: true,
    isBuiltin: true,
    order: 3,
  },
  {
    id: 'acai',
    name: 'Açaí',
    subtitle:
      'Cremoso e bem gelado com morango fresco, banana, granola crocante e leite condensado.',
    image: 'builtin:acai',
    alt: 'Tigela gelada de açaí cremoso com morangos, banana, granola e leite condensado',
    fallbackGradient: 'from-[#280b36] via-[#4c1566] to-[#14071c]',
    ativo: true,
    isBuiltin: true,
    order: 4,
  },
  {
    id: 'comida-japonesa',
    name: 'Comida Japonesa',
    subtitle:
      'Sashimis frescos de salmão, niguiris maçaricados e combinados preparados na hora.',
    image: 'builtin:comida-japonesa',
    alt: 'Combinado de comida japonesa com sashimi de salmão, niguiri e uramaki em pedra escura',
    fallbackGradient: 'from-[#161920] via-[#2c221d] to-[#0c0d10]',
    ativo: true,
    isBuiltin: true,
    order: 5,
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    subtitle:
      'Refrigerantes trincando, sucos naturais, cervejas e drinks entregues bem gelados na sua porta.',
    image: 'builtin:bebidas',
    alt: 'Bebidas bem geladas com chopp dourado, soda com limão e suco natural de maracujá',
    fallbackGradient: 'from-[#2e1c06] via-[#663d0c] to-[#140c03]',
    ativo: true,
    isBuiltin: true,
    order: 6,
  },
  {
    id: 'coxinha',
    name: 'Coxinha',
    subtitle:
      'Douradinha e super crocante por fora, recheada com frango desfiado cremoso e catupiry quentinho.',
    image: 'builtin:coxinha',
    alt: 'Coxinhas brasileiras douradas e crocantes com recheio cremoso de frango e catupiry',
    fallbackGradient: 'from-[#3b2008] via-[#75410e] to-[#1a0e04]',
    ativo: true,
    isBuiltin: true,
    order: 7,
  },
  {
    id: 'churrasquinho',
    name: 'Churrasquinho',
    subtitle:
      'Espetinhos na brasa suculentos de carne, frango e queijo coalho com farofa crocante e vinagrete.',
    image: 'builtin:churrasquinho',
    alt: 'Espetinhos de churrasquinho na brasa com carne, frango, queijo coalho, farofa e vinagrete',
    fallbackGradient: 'from-[#331208] via-[#692610] to-[#160804]',
    ativo: true,
    isBuiltin: true,
    order: 8,
  },
];

const DEFAULT_FALLBACK_GRADIENT = 'from-[#2a1508] via-[#5c260a] to-[#120b07]';

export function resolveImageReference(
  image: string | undefined,
  imageConfigKey: string | undefined,
  configMap: Map<string, string>
): string {
  const cleanKey = String(imageConfigKey ?? '').trim();
  if (cleanKey) {
    const stored = configMap.get(cleanKey);
    if (stored && stored.trim()) {
      return stored.trim();
    }
  }

  const raw = String(image ?? '').trim();
  if (raw.startsWith('builtin:')) {
    const builtinKey = raw.slice('builtin:'.length).trim();
    return BUILTIN_CAROUSEL_IMAGES[builtinKey] ?? '';
  }
  return raw;
}

export function resolveCarouselAdsFromConfigs(
  configuracoes?: Configuracao[] | null
): ResolvedCarouselAd[] {
  const list = Array.isArray(configuracoes) ? configuracoes : [];
  const configMap = new Map<string, string>();
  for (const cfg of list) {
    if (cfg && typeof cfg.chave === 'string') {
      configMap.set(cfg.chave, String(cfg.valor ?? ''));
    }
  }

  const rawJson = configMap.get(CAROUSEL_ADS_CONFIG_KEY);
  let items: CarouselAdConfigItem[] = DEFAULT_CAROUSEL_ADS;

  if (typeof rawJson === 'string' && rawJson.trim().length > 0) {
    try {
      const parsed = JSON.parse(rawJson);
      if (Array.isArray(parsed)) {
        items = parsed
          .filter(
            (x): x is CarouselAdConfigItem =>
              Boolean(x) &&
              typeof x === 'object' &&
              typeof (x as CarouselAdConfigItem).id === 'string' &&
              typeof (x as CarouselAdConfigItem).name === 'string'
          )
          .map((x, idx) => ({
            id: String(x.id).trim(),
            name: String(x.name).trim(),
            subtitle: String(x.subtitle ?? '').trim(),
            alt: x.alt ? String(x.alt).trim() : undefined,
            image: String(x.image ?? '').trim(),
            imageConfigKey: x.imageConfigKey
              ? String(x.imageConfigKey).trim()
              : undefined,
            fallbackGradient: x.fallbackGradient || DEFAULT_FALLBACK_GRADIENT,
            objectPosition: x.objectPosition,
            ativo: x.ativo !== false,
            isBuiltin: Boolean(x.isBuiltin),
            order: typeof x.order === 'number' && Number.isFinite(x.order) ? x.order : idx,
            createdAt: x.createdAt,
          }));
      }
    } catch {
      items = DEFAULT_CAROUSEL_ADS;
    }
  }

  return [...items]
    .sort((a, b) => a.order - b.order)
    .map((item) => ({
      ...item,
      resolvedImage: resolveImageReference(item.image, item.imageConfigKey, configMap),
      resolvedAlt: item.alt || `Publicidade ${item.name} no BTMFood`,
      resolvedGradient: item.fallbackGradient || DEFAULT_FALLBACK_GRADIENT,
    }));
}

export function toFoodCarouselSlides(ads: ResolvedCarouselAd[]): FoodCarouselSlide[] {
  return ads
    .filter((ad) => ad.ativo)
    .map((ad) => ({
      id: ad.id,
      name: ad.name,
      subtitle: ad.subtitle,
      image: ad.resolvedImage,
      alt: ad.resolvedAlt,
      fallbackGradient: ad.resolvedGradient,
      objectPosition: ad.objectPosition,
    }));
}

export function getDefaultCarouselSlides(): FoodCarouselSlide[] {
  return toFoodCarouselSlides(resolveCarouselAdsFromConfigs(null));
}

export function resolveActiveCarouselSlides(
  configuracoes?: Configuracao[] | null
): FoodCarouselSlide[] {
  return toFoodCarouselSlides(resolveCarouselAdsFromConfigs(configuracoes));
}

export function saveCarouselAdsCache(slides: FoodCarouselSlide[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Evita estourar localStorage se houver muitas imagens base64 grandes: mantém no máximo ~1.8MB
    const serialized = JSON.stringify(slides);
    if (serialized.length <= 1_800_000) {
      window.localStorage.setItem(CAROUSEL_CACHE_STORAGE_KEY, serialized);
    }
    window.dispatchEvent(
      new CustomEvent(CAROUSEL_ADS_UPDATED_EVENT, { detail: slides })
    );
  } catch {
    // Ignora erros de quota de storage sem interromper a UI
  }
}

export function readCarouselAdsCache(): FoodCarouselSlide[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CAROUSEL_CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed
      .filter(
        (s): s is FoodCarouselSlide =>
          Boolean(s) &&
          typeof s === 'object' &&
          typeof (s as FoodCarouselSlide).id === 'string' &&
          typeof (s as FoodCarouselSlide).name === 'string'
      )
      .map((s) => ({
        id: s.id,
        name: s.name,
        subtitle: String(s.subtitle ?? ''),
        image: String(s.image ?? ''),
        alt: String(s.alt || `Publicidade ${s.name} no BTMFood`),
        fallbackGradient: s.fallbackGradient || DEFAULT_FALLBACK_GRADIENT,
        objectPosition: s.objectPosition,
      }));
  } catch {
    return null;
  }
}

/**
 * Busca a lista de publicidades diretamente do Firestore (somente se autenticado ou se leitura pública for permitida).
 * Retorna `null` caso não exista configuração personalizada salva ou sem permissão.
 */
export async function loadCarouselAdsFromFirestoreOnce(): Promise<FoodCarouselSlide[] | null> {
  if (!auth.currentUser) {
    return null;
  }
  try {
    const listSnap = await getDoc(doc(db, 'configuracoes', CAROUSEL_ADS_CONFIG_KEY));
    if (!listSnap.exists()) {
      return null;
    }
    const rawValor = String(listSnap.data()?.valor ?? '').trim();
    if (!rawValor) return null;

    const configs: Configuracao[] = [
      {
        id: 1,
        chave: CAROUSEL_ADS_CONFIG_KEY,
        valor: rawValor,
        updatedAt: new Date().toISOString(),
      },
    ];

    // Se houver imagens customizadas salvas em docs individuais, busca somente elas
    try {
      const parsed = JSON.parse(rawValor);
      if (Array.isArray(parsed)) {
        const imgKeys: string[] = [];
        for (const item of parsed) {
          if (
            item &&
            typeof item === 'object' &&
            item.ativo !== false &&
            typeof item.imageConfigKey === 'string' &&
            item.imageConfigKey.trim().startsWith(CAROUSEL_IMG_KEY_PREFIX)
          ) {
            imgKeys.push(item.imageConfigKey.trim());
          }
        }
        if (imgKeys.length > 0) {
          const imgSnaps = await Promise.allSettled(
            imgKeys.map((k) => getDoc(doc(db, 'configuracoes', k)))
          );
          imgSnaps.forEach((res, idx) => {
            if (res.status === 'fulfilled' && res.value.exists()) {
              configs.push({
                id: idx + 2,
                chave: imgKeys[idx],
                valor: String(res.value.data()?.valor ?? ''),
                updatedAt: new Date().toISOString(),
              });
            }
          });
        }
      }
    } catch {
      // ignora erro de parse
    }

    const slides = resolveActiveCarouselSlides(configs);
    saveCarouselAdsCache(slides);
    return slides;
  } catch {
    return null;
  }
}

/**
 * Comprime uma imagem escolhida pelo ADM (galeria ou câmera) para JPEG 16:9-friendly (<= 1280px, ~70-150KB)
 * garantindo carregamento instantâneo no celular e armazenamento seguro em documento individual no Firestore.
 */
export function compressCarouselImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selecione um arquivo de imagem válido (JPG, PNG ou WEBP).'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'));
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      if (!src) {
        reject(new Error('Falha ao carregar os dados da imagem.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Não foi possível decodificar a imagem.'));
      img.onload = () => {
        const maxWidth = 1280;
        const maxHeight = 760;
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, width);
        canvas.height = Math.max(1, height);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Seu navegador não suporta compressão de imagem.'));
          return;
        }
        ctx.fillStyle = '#120b07';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        let dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        if (dataUrl.length > 350_000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.65);
        }
        if (dataUrl.length > 550_000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.5);
        }
        resolve(dataUrl);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}
