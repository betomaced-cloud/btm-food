export interface LogoModerationResult {
  approved: boolean;
  contemTelefone: boolean;
  contemPreco: boolean;
  itensDetectados: string[];
  motivo: string;
}

const DATA_URL_IMAGE_RE = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i;
const MAX_LOGO_BASE64_CHARS = 5_500_000;

/**
 * Valida apenas formato, integridade básica e tamanho da logomarca no servidor —
 * sem depender de GEMINI_API_KEY.
 */
export async function validateStoreLogoServer(
  imageDataUrl: string
): Promise<LogoModerationResult> {
  const raw = String(imageDataUrl ?? '').trim();
  if (!raw) {
    throw new Error('Envie uma imagem de logomarca válida.');
  }
  if (raw.length > MAX_LOGO_BASE64_CHARS) {
    throw new Error('A imagem da logomarca é muito grande. Use um arquivo de até 4 MB.');
  }
  const match = raw.match(DATA_URL_IMAGE_RE);
  if (!match) {
    throw new Error(
      'Formato de imagem inválido para logomarca. Envie apenas arquivos PNG, JPG ou WEBP.'
    );
  }
  const base64Data = match[2].replace(/\s+/g, '');
  if (base64Data.length < 40) {
    throw new Error('A imagem enviada parece vazia ou corrompida.');
  }

  return {
    approved: true,
    contemTelefone: false,
    contemPreco: false,
    itensDetectados: [],
    motivo: 'Logomarca validada com sucesso.',
  };
}
