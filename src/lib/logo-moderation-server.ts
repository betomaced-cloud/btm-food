import { GoogleGenAI } from '@google/genai';

export interface LogoModerationResult {
  approved: boolean;
  contemTelefone: boolean;
  contemPreco: boolean;
  itensDetectados: string[];
  motivo: string;
}

let cachedLogoAiClient: GoogleGenAI | null = null;

function getLogoModerationGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'Validação automática de logomarca indisponível: GEMINI_API_KEY não configurada no servidor.'
    );
  }
  if (!cachedLogoAiClient) {
    cachedLogoAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedLogoAiClient;
}

const DATA_URL_IMAGE_RE = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i;
const MAX_LOGO_BASE64_CHARS = 5_500_000;

const LOGO_MODERATION_SCHEMA = {
  type: 'object',
  properties: {
    contemTelefone: {
      type: 'boolean',
      description:
        'true se houver QUALQUER número de telefone, celular, WhatsApp, fixo, 0800, DDD + número ou contato telefônico escrito na imagem.',
    },
    contemPreco: {
      type: 'boolean',
      description:
        'true se houver QUALQUER preço, valor monetário (ex: R$ 15,00, 19,90, por apenas 25 reais, a partir de 10,00, combo 39,90, valores de produtos ou taxas) escrito na imagem.',
    },
    itensDetectados: {
      type: 'array',
      items: { type: 'string' },
      description:
        'Lista curta dos trechos exatos detectados na imagem (ex: "(28) 99999-1234", "R$ 29,90"). Vazio se aprovada.',
    },
    motivo: {
      type: 'string',
      description:
        'Explicação clara e educada em Português do Brasil para o lojista dizendo exatamente por que a imagem não pode ser usada, ou "Logomarca aprovada." se estiver livre de telefones e preços.',
    },
  },
  required: ['contemTelefone', 'contemPreco', 'itensDetectados', 'motivo'],
};

const LOGO_MODERATION_SYSTEM_INSTRUCTION = `Você é o auditor automático de logomarcas do aplicativo de delivery BTMFood.

Sua ÚNICA missão é analisar a imagem enviada pelo lojista para usar como LOGOMARCA da loja e verificar com rigor absoluto se existe na imagem:
1. QUALQUER número de telefone, celular, WhatsApp, telefone fixo, 0800 ou DDD + número (ex.: "(28) 99999-9999", "28 99988-7766", "99999-8888", "3555-1234", "WhatsApp ...", "Zap ...", "Tel ...", "Disk Entrega ..." seguido de números, ou sequências de 8 a 11 dígitos que representem telefone).
   - NÃO marque como telefone: anos históricos simples como "Desde 1998" ou "Est. 2015", nem números isolados de marca como "Lanche 24h" ou "Burguer 360" quando claramente NÃO são telefone.
2. QUALQUER preço, valor em dinheiro ou oferta com valor (ex.: "R$ 15,00", "R$19,90", "15,90", "por apenas 25,00", "a partir de R$ 10", "combo 39,90", "$10", "10 reais", "taxa R$ 5").
   - NÃO marque como preço: pesos ou medidas como "500ml", "1kg", "30cm", nem anos como "2024".

REGRAS DE DECISÃO:
- Examine toda a imagem com atenção: centro, rodapé, bordas, selos, faixas promocionais, cantos e marcas d'água, mesmo em letras pequenas.
- Se detectar telefone/WhatsApp -> contemTelefone = true.
- Se detectar preço/valor monetário -> contemPreco = true.
- Liste em itensDetectados os textos/números encontrados (máximo 5 itens).
- Em motivo, explique de forma clara, direta e educada ao lojista exatamente o que foi encontrado e por que a imagem não pode ser usada como logomarca no BTMFood.`;

export async function validateStoreLogoServer(
  imageDataUrl: string
): Promise<LogoModerationResult> {
  const raw = String(imageDataUrl ?? '').trim();
  if (!raw) {
    throw new Error('Envie uma imagem de logomarca válida para análise.');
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

  const normalizedMime =
    match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
  const base64Data = match[2].replace(/\s+/g, '');
  if (base64Data.length < 40) {
    throw new Error('A imagem enviada parece vazia ou corrompida.');
  }

  const ai = getLogoModerationGeminiClient();

  const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'] as const;
  let interaction: Awaited<ReturnType<typeof ai.interactions.create>> | null = null;
  let lastError: unknown = null;

  for (const model of modelsToTry) {
    try {
      interaction = await ai.interactions.create({
        model,
        system_instruction: LOGO_MODERATION_SYSTEM_INSTRUCTION,
        input: [
          {
            type: 'text',
            text: 'Analise esta imagem de logomarca de loja e informe em JSON se ela contém número de telefone/WhatsApp ou preços/valores monetários.',
          },
          {
            type: 'image',
            data: base64Data,
            mime_type: normalizedMime,
          },
        ],
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: LOGO_MODERATION_SCHEMA,
        },
        store: false,
      });
      break;
    } catch (err: unknown) {
      lastError = err;
      const errMsg = err instanceof Error ? err.message : String(err ?? '');
      const isTransient = /\b(503|429|500)\b|high demand|overloaded|temporar/i.test(errMsg);
      if (!isTransient) {
        throw err;
      }
    }
  }

  if (!interaction) {
    const rawMsg = lastError instanceof Error ? lastError.message : '';
    if (/high demand|503|overloaded/i.test(rawMsg)) {
      throw new Error(
        'O serviço de verificação automática de logomarcas está com alta demanda agora. Aguarde alguns segundos e tente enviar novamente.'
      );
    }
    throw new Error(
      'Não foi possível concluir a verificação automática da logomarca agora. Tente novamente.'
    );
  }

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error(
      'Não foi possível concluir a verificação automática da logomarca. Tente novamente.'
    );
  }

  let parsed: Partial<{
    contemTelefone: boolean;
    contemPreco: boolean;
    itensDetectados: unknown[];
    motivo: string;
  }>;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error(
      'Resposta inválida na verificação da logomarca. Tente enviar a imagem novamente.'
    );
  }

  const contemTelefone = Boolean(parsed.contemTelefone);
  const contemPreco = Boolean(parsed.contemPreco);
  const itensDetectados = Array.isArray(parsed.itensDetectados)
    ? parsed.itensDetectados
        .map((it) => String(it ?? '').trim().slice(0, 60))
        .filter(Boolean)
        .slice(0, 5)
    : [];

  const approved = !contemTelefone && !contemPreco;

  if (approved) {
    return {
      approved: true,
      contemTelefone: false,
      contemPreco: false,
      itensDetectados: [],
      motivo: 'Logomarca aprovada! Nenhum telefone ou preço detectado na imagem.',
    };
  }

  const problemas: string[] = [];
  if (contemTelefone) problemas.push('número de telefone / WhatsApp');
  if (contemPreco) problemas.push('preço / valor monetário');
  const encontradosTxt =
    itensDetectados.length > 0
      ? ` Identificado na imagem: ${itensDetectados.join(', ')}.`
      : '';

  const motivo = `Imagem não permitida como logomarca: detectamos ${problemas.join(
    ' e '
  )} na arte.${encontradosTxt} Pelas regras do BTMFood, a logomarca da loja não pode conter telefones, WhatsApp ou preços — use uma imagem apenas com a marca/nome da sua loja.`;

  return {
    approved: false,
    contemTelefone,
    contemPreco,
    itensDetectados,
    motivo,
  };
}
