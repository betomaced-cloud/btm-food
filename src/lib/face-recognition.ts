import { GoogleGenAI, Type } from '@google/genai';

const ALLOWED_MIME_REGEX = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i;
const MAX_IMAGE_BYTES = 1_500_000;

export interface ParsedFaceImage {
  mimeType: string;
  base64Data: string;
  normalizedDataUrl: string;
}

export function parseAndValidateFaceImage(dataUrl: string): ParsedFaceImage {
  const trimmed = String(dataUrl ?? '').trim();
  const match = trimmed.match(ALLOWED_MIME_REGEX);
  if (!match) {
    throw new Error('Foto do rosto inválida. Capture uma foto válida pela câmera frontal.');
  }

  let mimeType = match[1].toLowerCase();
  if (mimeType === 'image/jpg') {
    mimeType = 'image/jpeg';
  }
  const base64Data = match[2].replace(/\s+/g, '');
  const estimatedBytes = Math.floor((base64Data.length * 3) / 4);
  if (estimatedBytes < 800 || estimatedBytes > MAX_IMAGE_BYTES) {
    throw new Error('Tamanho da foto do rosto fora do limite permitido.');
  }

  return {
    mimeType,
    base64Data,
    normalizedDataUrl: `data:${mimeType};base64,${base64Data}`,
  };
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'Serviço de reconhecimento facial indisponível: GEMINI_API_KEY não configurada no servidor.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export interface FaceValidationResult {
  faceDetected: boolean;
  reason: string;
}

export interface FaceComparisonResult {
  faceDetected: boolean;
  samePerson: boolean;
  confidence: number;
  reason: string;
}

export async function validateSingleFacePhoto(
  dataUrl: string
): Promise<FaceValidationResult> {
  const parsed = parseAndValidateFaceImage(dataUrl);
  const ai = getGeminiClient();

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: [
      {
        inlineData: {
          mimeType: parsed.mimeType,
          data: parsed.base64Data,
        },
      },
      {
        text: 'Analyze this front-camera selfie for driver identity enrollment. Verify if there is a single clear human face looking at the camera (not blank, not obscured, not an unrelated object). Return strict JSON.',
      },
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          faceDetected: { type: Type.BOOLEAN },
          reason: { type: Type.STRING },
        },
        required: ['faceDetected', 'reason'],
      },
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error('Falha ao analisar a foto facial.');
  }

  const result = JSON.parse(text) as FaceValidationResult;
  return {
    faceDetected: Boolean(result.faceDetected),
    reason: String(result.reason || ''),
  };
}

export async function compareFacePhotos(
  officialDataUrl: string,
  liveDataUrl: string
): Promise<FaceComparisonResult> {
  const official = parseAndValidateFaceImage(officialDataUrl);
  const live = parseAndValidateFaceImage(liveDataUrl);
  const ai = getGeminiClient();

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: [
      {
        text: 'Image 1 is the official registered delivery driver portrait. Image 2 is the live front-camera selfie taken right now at login.',
      },
      {
        inlineData: {
          mimeType: official.mimeType,
          data: official.base64Data,
        },
      },
      {
        inlineData: {
          mimeType: live.mimeType,
          data: live.base64Data,
        },
      },
      {
        text: 'Verify carefully whether Image 2 contains a real, clearly visible human face AND whether the person in Image 2 is the EXACT same individual as in Image 1. Be strict against different people, photos of screens, masks, or missing faces. Set confidence between 0.0 and 1.0.',
      },
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          faceDetected: { type: Type.BOOLEAN },
          samePerson: { type: Type.BOOLEAN },
          confidence: { type: Type.NUMBER },
          reason: { type: Type.STRING },
        },
        required: ['faceDetected', 'samePerson', 'confidence', 'reason'],
      },
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error('Falha no serviço de reconhecimento facial.');
  }

  const result = JSON.parse(text) as FaceComparisonResult;
  return {
    faceDetected: Boolean(result.faceDetected),
    samePerson: Boolean(result.samePerson),
    confidence: Number(result.confidence) || 0,
    reason: String(result.reason || ''),
  };
}
