export interface LogoModerationClientResult {
  approved: boolean;
  contemTelefone: boolean;
  contemPreco: boolean;
  itensDetectados: string[];
  motivo: string;
}

/**
 * Validação local leve da logomarca da loja (formato e tamanho) —
 * sem dependência de GEMINI_API_KEY ou serviço externo.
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

  const isDataImg = /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(cleaned);
  const isHttpsImg = /^https:\/\//i.test(cleaned);
  if (!isDataImg && !isHttpsImg) {
    return {
      approved: false,
      contemTelefone: false,
      contemPreco: false,
      itensDetectados: [],
      motivo: 'Formato de imagem inválido. Envie um arquivo PNG, JPG ou WEBP.',
    };
  }

  if (cleaned.length > 5_500_000) {
    return {
      approved: false,
      contemTelefone: false,
      contemPreco: false,
      itensDetectados: [],
      motivo: 'A imagem da logomarca é muito grande. Escolha um arquivo de até 4 MB.',
    };
  }

  return {
    approved: true,
    contemTelefone: false,
    contemPreco: false,
    itensDetectados: [],
    motivo: 'Logomarca pronta para salvar.',
  };
}
