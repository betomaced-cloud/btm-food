// Reconhecimento facial 100% no navegador usando @vladmandic/face-api (128-D neural embeddings)
// Carrega os pesos locais em /face-models (funciona offline e no GitHub Pages sem servidor /api).

export const FACE_MISMATCH_MESSAGE = 'Foto não confere, tente de novo';

// Limite padrão FaceNet / ResNet-34: mesma pessoa costuma ficar entre 0.20 e 0.52;
// pessoas diferentes ficam acima de 0.65.
const FACE_MATCH_DISTANCE_THRESHOLD = 0.58;

const MODEL_LOAD_TIMEOUT_MS = 20000;
const IMAGE_LOAD_TIMEOUT_MS = 10000;
const FACE_DETECT_TIMEOUT_MS = 15000;

function withTimeout<T>(promise: Promise<T>, ms: number, errorMessage: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error(errorMessage));
    }, ms);
    promise.then(
      (val) => {
        window.clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      }
    );
  });
}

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
      const faceapi = await withTimeout(
        loadFaceApi(),
        MODEL_LOAD_TIMEOUT_MS,
        'Tempo esgotado ao iniciar o reconhecimento facial. Tente de novo.'
      );
      const candidateUrls = getModelBaseUrls();
      let lastError: unknown = null;

      for (const baseUrl of candidateUrls) {
        try {
          await withTimeout(
            Promise.all([
              faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl),
              faceapi.nets.faceLandmark68TinyNet.loadFromUri(baseUrl),
              faceapi.nets.faceRecognitionNet.loadFromUri(baseUrl),
            ]),
            MODEL_LOAD_TIMEOUT_MS,
            'Tempo esgotado ao carregar os modelos de reconhecimento facial. Tente de novo.'
          );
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
  return withTimeout(
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      if (!src.startsWith('data:')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Não foi possível ler a imagem capturada.'));
      img.src = src;
    }),
    IMAGE_LOAD_TIMEOUT_MS,
    'Tempo esgotado ao ler a foto. Tire a foto de novo.'
  );
}

export async function compressSelfieDataUrl(
  rawDataUrl: string,
  maxWidth = 420,
  quality = 0.78
): Promise<string> {
  const clean = String(rawDataUrl ?? '').trim();
  if (!clean || !clean.startsWith('data:image/')) return clean;
  try {
    const img = await loadImageElement(clean);
    const natW = img.naturalWidth || img.width || 420;
    const natH = img.naturalHeight || img.height || 420;
    const scale = Math.min(1, maxWidth / Math.max(natW, natH));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(64, Math.round(natW * scale));
    canvas.height = Math.max(64, Math.round(natH * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return clean;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', quality);
  } catch {
    return clean;
  }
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

  const runDetection = async () => {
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

    // Tentativa 2: maior sensibilidade para fotos com iluminação diferente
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
  };

  return withTimeout(
    runDetection(),
    FACE_DETECT_TIMEOUT_MS,
    'A leitura facial demorou demais. Tente tirar outra foto em local bem iluminado.'
  );
}

export async function validateDriverSelfieBrowser(
  fotoDataUrl: string
): Promise<BrowserFaceValidateResult> {
  const clean = String(fotoDataUrl ?? '').trim();
  if (!clean) {
    return {
      faceDetected: false,
      reason: 'Tire uma foto nítida do seu rosto pela câmera frontal.',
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
