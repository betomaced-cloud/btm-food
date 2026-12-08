// Reconhecimento facial 100% no navegador usando @vladmandic/face-api (128-D neural embeddings)
// Carrega os pesos locais em /face-models (funciona offline e no GitHub Pages sem servidor /api).

export const FACE_MISMATCH_MESSAGE = 'Rosto não confere com o cadastro';

// Limite padrão FaceNet / ResNet-34: mesma pessoa costuma ficar entre 0.20 e 0.52;
// pessoas diferentes ficam acima de 0.65.
const FACE_MATCH_DISTANCE_THRESHOLD = 0.58;

export interface BrowserFaceCompareResult {
  matched: boolean;
  faceDetected: boolean;
  registeredFaceDetected: boolean;
  distance: number;
  confidencePercent: number;
  reason?: string;
}

export interface BrowserFaceValidateResult {
  faceDetected: boolean;
  reason?: string;
}

type FaceApiModule = typeof import('@vladmandic/face-api');

let faceApiPromise: Promise<FaceApiModule> | null = null;
let modelsLoadedPromise: Promise<FaceApiModule> | null = null;

function getModelBaseUrls(): string[] {
  const urls: string[] = ['/face-models'];
  if (typeof window !== 'undefined' && window.location?.origin) {
    urls.push(`${window.location.origin}/face-models`);
  }
  urls.push('./face-models');
  return Array.from(new Set(urls));
}

async function loadFaceApi(): Promise<FaceApiModule> {
  if (!faceApiPromise) {
    faceApiPromise = import('@vladmandic/face-api');
  }
  return faceApiPromise;
}

export async function preloadFaceModels(): Promise<FaceApiModule> {
  if (!modelsLoadedPromise) {
    modelsLoadedPromise = (async () => {
      const faceapi = await loadFaceApi();
      const candidateUrls = getModelBaseUrls();
      let lastError: unknown = null;

      for (const baseUrl of candidateUrls) {
        try {
          await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl),
            faceapi.nets.faceLandmark68TinyNet.loadFromUri(baseUrl),
            faceapi.nets.faceRecognitionNet.loadFromUri(baseUrl),
          ]);
          return faceapi;
        } catch (err) {
          lastError = err;
        }
      }

      modelsLoadedPromise = null;
      throw lastError instanceof Error
        ? lastError
        : new Error('Não foi possível carregar os modelos de reconhecimento facial.');
    })();
  }
  return modelsLoadedPromise;
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'));
    img.src = src;
  });
}

function renderNormalizedCanvas(img: HTMLImageElement, maxSide = 640): HTMLCanvasElement {
  const natW = img.naturalWidth || img.width || 480;
  const natH = img.naturalHeight || img.height || 480;
  const scale = Math.min(1, maxSide / Math.max(natW, natH));
  const targetW = Math.max(64, Math.round(natW * scale));
  const targetH = Math.max(64, Math.round(natH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Navegador sem suporte a processamento de imagem.');
  }
  ctx.drawImage(img, 0, 0, targetW, targetH);
  return canvas;
}

async function extractFaceDescriptor(
  faceapi: FaceApiModule,
  imageSource: string
): Promise<Float32Array | null> {
  const img = await loadImageElement(imageSource);
  const canvas = renderNormalizedCanvas(img, 640);

  // Tentativa 1: rápida e precisa (inputSize 320)
  const firstPass = await faceapi
    .detectSingleFace(
      canvas,
      new faceapi.TinyFaceDetectorOptions({
        inputSize: 320,
        scoreThreshold: 0.4,
      })
    )
    .withFaceLandmarks(true)
    .withFaceDescriptor();

  if (firstPass?.descriptor) {
    return firstPass.descriptor;
  }

  // Tentativa 2: maior sensibilidade para fotos com iluminação diferente ou de galeria
  const secondPass = await faceapi
    .detectSingleFace(
      canvas,
      new faceapi.TinyFaceDetectorOptions({
        inputSize: 416,
        scoreThreshold: 0.25,
      })
    )
    .withFaceLandmarks(true)
    .withFaceDescriptor();

  return secondPass?.descriptor ?? null;
}

export async function validateDriverSelfieBrowser(
  fotoDataUrl: string
): Promise<BrowserFaceValidateResult> {
  const clean = String(fotoDataUrl ?? '').trim();
  if (!clean) {
    return {
      faceDetected: false,
      reason: 'Tire uma selfie ou envie uma foto nítida do seu rosto.',
    };
  }

  try {
    const faceapi = await preloadFaceModels();
    const descriptor = await extractFaceDescriptor(faceapi, clean);
    if (!descriptor) {
      return {
        faceDetected: false,
        reason:
          'Nenhum rosto foi detectado na foto. Centralize seu rosto em local iluminado e tente de novo.',
      };
    }
    return { faceDetected: true };
  } catch (err) {
    return {
      faceDetected: false,
      reason:
        err instanceof Error
          ? err.message
          : 'Erro ao analisar o rosto na imagem. Tente de novo.',
    };
  }
}

export async function compareDriverSelfiesBrowser(
  registeredFotoDataUrl: string,
  liveFotoDataUrl: string
): Promise<BrowserFaceCompareResult> {
  const registeredClean = String(registeredFotoDataUrl ?? '').trim();
  const liveClean = String(liveFotoDataUrl ?? '').trim();

  if (!registeredClean || !liveClean) {
    return {
      matched: false,
      faceDetected: Boolean(liveClean),
      registeredFaceDetected: Boolean(registeredClean),
      distance: 1,
      confidencePercent: 0,
      reason: FACE_MISMATCH_MESSAGE,
    };
  }

  const faceapi = await preloadFaceModels();

  const [registeredDescriptor, liveDescriptor] = await Promise.all([
    extractFaceDescriptor(faceapi, registeredClean),
    extractFaceDescriptor(faceapi, liveClean),
  ]);

  if (!liveDescriptor) {
    return {
      matched: false,
      faceDetected: false,
      registeredFaceDetected: Boolean(registeredDescriptor),
      distance: 1,
      confidencePercent: 0,
      reason: FACE_MISMATCH_MESSAGE,
    };
  }

  if (!registeredDescriptor) {
    return {
      matched: false,
      faceDetected: true,
      registeredFaceDetected: false,
      distance: 1,
      confidencePercent: 0,
      reason: FACE_MISMATCH_MESSAGE,
    };
  }

  const distance = faceapi.euclideanDistance(registeredDescriptor, liveDescriptor);
  const matched = Number.isFinite(distance) && distance <= FACE_MATCH_DISTANCE_THRESHOLD;
  const confidencePercent = Math.max(
    0,
    Math.min(100, Math.round((1 - Math.min(distance, 1)) * 100))
  );

  return {
    matched,
    faceDetected: true,
    registeredFaceDetected: true,
    distance: Number(distance.toFixed(4)),
    confidencePercent,
    reason: matched ? undefined : FACE_MISMATCH_MESSAGE,
  };
}
