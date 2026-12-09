import { Capacitor } from '@capacitor/core';
import {
  Camera,
  CameraDirection,
  CameraResultType,
  CameraSource,
} from '@capacitor/camera';

export type NativePhotoSource = 'camera' | 'photos' | 'prompt';

export interface CaptureNativePhotoOptions {
  source?: NativePhotoSource;
  direction?: 'front' | 'rear';
  maxWidth?: number;
  quality?: number;
}

export function isNativeCameraAvailable(): boolean {
  return Capacitor.isNativePlatform();
}

function isUserCancelledCameraError(err: unknown): boolean {
  const msg = String(
    err instanceof Error ? err.message : typeof err === 'string' ? err : ''
  ).toLowerCase();
  return (
    msg.includes('cancel') ||
    msg.includes('user cancelled') ||
    msg.includes('user denied') === false && msg.includes('no image picked')
  );
}

function compressDataUrlToJpeg(
  rawDataUrl: string,
  maxWidth = 720,
  quality = 0.85
): Promise<string> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined' || typeof Image === 'undefined') {
      resolve(rawDataUrl);
      return;
    }
    const img = new Image();
    img.onerror = () => resolve(rawDataUrl);
    img.onload = () => {
      const natW = img.naturalWidth || img.width || 640;
      const natH = img.naturalHeight || img.height || 640;
      const scale = Math.min(1, maxWidth / Math.max(natW, natH));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(64, Math.round(natW * scale));
      canvas.height = Math.max(64, Math.round(natH * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = rawDataUrl;
  });
}

async function ensureNativeCameraPermission(
  source: NativePhotoSource
): Promise<void> {
  const needCamera = source === 'camera' || source === 'prompt';
  const needPhotos = source === 'photos' || source === 'prompt';

  let status = await Camera.checkPermissions();

  const missing: ('camera' | 'photos')[] = [];
  if (needCamera && status.camera !== 'granted') {
    missing.push('camera');
  }
  if (
    needPhotos &&
    status.photos !== 'granted' &&
    status.photos !== 'limited'
  ) {
    missing.push('photos');
  }

  if (missing.length > 0) {
    status = await Camera.requestPermissions({ permissions: missing });
  }

  if (source === 'camera' && status.camera !== 'granted') {
    throw new Error(
      'Permissão da câmera negada. Libere o acesso à câmera nas configurações do celular para tirar a foto.'
    );
  }

  if (
    source === 'photos' &&
    status.photos !== 'granted' &&
    status.photos !== 'limited'
  ) {
    throw new Error(
      'Permissão da galeria negada. Libere o acesso às fotos nas configurações do celular.'
    );
  }

  if (
    source === 'prompt' &&
    status.camera !== 'granted' &&
    status.photos !== 'granted' &&
    status.photos !== 'limited'
  ) {
    throw new Error(
      'Permissão de câmera e fotos negada. Libere o acesso nas configurações do celular.'
    );
  }
}

/**
 * Solicita permissão em tempo de execução (CAMERA / READ_MEDIA_IMAGES) na hora de usar
 * e abre a câmera nativa ou galeria do celular no APK Android/iOS.
 * Retorna `null` se o usuário apenas cancelar a captura.
 */
export async function captureNativePhoto(
  options: CaptureNativePhotoOptions = {}
): Promise<string | null> {
  const {
    source = 'camera',
    direction = 'rear',
    maxWidth = 720,
    quality = 85,
  } = options;

  await ensureNativeCameraPermission(source);

  const mappedSource =
    source === 'camera'
      ? CameraSource.Camera
      : source === 'photos'
        ? CameraSource.Photos
        : CameraSource.Prompt;

  const mappedDirection =
    direction === 'front' ? CameraDirection.Front : CameraDirection.Rear;

  try {
    const photo = await Camera.getPhoto({
      quality,
      width: maxWidth,
      allowEditing: false,
      correctOrientation: true,
      resultType: CameraResultType.DataUrl,
      source: mappedSource,
      direction: mappedDirection,
      promptLabelHeader: 'Escolher imagem',
      promptLabelCancel: 'Cancelar',
      promptLabelPhoto: 'Galeria de fotos',
      promptLabelPicture: 'Tirar foto com a câmera',
    });

    if (!photo.dataUrl) {
      return null;
    }

    return await compressDataUrlToJpeg(photo.dataUrl, maxWidth, 0.85);
  } catch (err) {
    if (isUserCancelledCameraError(err)) {
      return null;
    }
    throw err instanceof Error
      ? err
      : new Error('Não foi possível abrir a câmera do celular.');
  }
}
