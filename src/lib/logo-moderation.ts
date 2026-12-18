export interface LogoModerationClientResult {
  approved: boolean;
  contemTelefone: boolean;
  contemPreco: boolean;
  itensDetectados: string[];
  motivo: string;
}

const validatedLogoCache = new Map<string, LogoModerationClientResult>();

function computeLogoCacheKey(dataUrl: string): string {
  const len = dataUrl.length;
  const head = dataUrl.slice(0, 120);
  const mid = dataUrl.slice(Math.floor(len / 2), Math.floor(len / 2) + 80);
  const tail = dataUrl.slice(-120);
  return `${len}:${head}:${mid}:${tail}`;
}

/**
 * Valida a imagem de logomarca no servidor (IA de visão) antes de permitir o uso.
 * Bloqueia automaticamente imagens contendo telefone/WhatsApp ou preços/valores.
 */
export async function validateStoreLogoImage(
  imageDataUrl: string
): Promise<LogoModerationClientResult> {
  const cleaned = String(imageDataUrl ?? '').trim();
  if (!cleaned) {
    return {
      approved: false,
      contemTelefone: false,
      contemPreco: false,
      itensDetectados: [],
      motivo: 'Selecione uma imagem válida para a logomarca da loja.',
    };
  }

  const cacheKey = computeLogoCacheKey(cleaned);
  const cached = validatedLogoCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  let response: Response;
  try {
    response = await fetch('/api/lojas/validar-logo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageDataUrl: cleaned }),
    });
  } catch {
    throw new Error(
      'Sem conexão para verificar a logomarca agora. Conecte-se à internet e tente novamente.'
    );
  }

  const payload = (await response.json().catch(() => ({}))) as Partial<LogoModerationClientResult> & {
    error?: string;
  };

  if (!response.ok) {
    throw new Error(
      payload.error ||
        payload.motivo ||
        'Não foi possível validar a logomarca agora. Tente novamente.'
    );
  }

  const result: LogoModerationClientResult = {
    approved: Boolean(payload.approved),
    contemTelefone: Boolean(payload.contemTelefone),
    contemPreco: Boolean(payload.contemPreco),
    itensDetectados: Array.isArray(payload.itensDetectados)
      ? payload.itensDetectados.map((s) => String(s)).filter(Boolean)
      : [],
    motivo:
      String(payload.motivo ?? '').trim() ||
      (payload.approved
        ? 'Logomarca aprovada!'
        : 'Esta imagem não pode ser usada como logomarca porque contém número de telefone ou preço.'),
  };

  if (validatedLogoCache.size > 40) {
    const firstKey = validatedLogoCache.keys().next().value;
    if (firstKey) validatedLogoCache.delete(firstKey);
  }
  validatedLogoCache.set(cacheKey, result);
  return result;
}
