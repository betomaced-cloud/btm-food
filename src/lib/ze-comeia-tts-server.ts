import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {
  ZE_COMEIA_GPS_PHRASES,
  type ZeComeiaGpsEvent,
} from './gps-voice-navigation.ts';

// Gemini 3.8 TTS requires v1beta (SDK 3.0+ defaults to v1).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const CACHE_DIR = path.join(os.tmpdir(), 'btm-ze-comeia-tts-v2');
const memoryAudioCache = new Map<ZeComeiaGpsEvent, Buffer>();
const inFlightRequests = new Map<ZeComeiaGpsEvent, Promise<Buffer>>();

interface ZeComeiaActingSpec {
  script: string;
  style: string;
}

const BASE_CAIPIRA_PERSONA =
  'Voz humana de homem brasileiro do interior (sotaque caipira autêntico de Minas Gerais / Espírito Santo), muito carismático, engraçado, espontâneo, falando rápido, rindo de verdade e com muita fome. Emoção humana real, entonação viva e calorosa, jamais voz robótica ou de GPS tradicional.';

const ZE_COMEIA_ACTING_SPECS: Record<ZeComeiaGpsEvent, ZeComeiaActingSpec> = {
  route_start: {
    script: `<laugh> ${ZE_COMEIA_GPS_PHRASES.route_start}`,
    style: `${BASE_CAIPIRA_PERSONA} Fala super animado, quase gritando de fome e alegria, rindo gostoso e falando rápido.`,
  },
  stopped_traffic_light: {
    script: `${ZE_COMEIA_GPS_PHRASES.stopped_traffic_light} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Fala impaciente mas muito engraçado, com cara de quem tá morrendo de fome no trânsito, rindo do próprio bucho roncando, ritmo rápido.`,
  },
  turn_left: {
    script: `${ZE_COMEIA_GPS_PHRASES.turn_left} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Fala animado e com água na boca sentindo o cheirinho da comida, dando uma risadinha rápida e divertida.`,
  },
  turn_right: {
    script: `${ZE_COMEIA_GPS_PHRASES.turn_right} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Fala brincalhão zoando o amigo entregador, rindo gostoso no final, ritmo rápido e muito bem-humorado.`,
  },
  go_straight: {
    script: `${ZE_COMEIA_GPS_PHRASES.go_straight} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Fala rápido e animado incentivando o amigo na estrada, segurando a fome com bom humor e risadinha.`,
  },
  long_route: {
    script: `${ZE_COMEIA_GPS_PHRASES.long_route} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Começa conversando engraçado com a própria barriga faminta, dá uma risadinha e termina bem animado falando A BTM tá vindo.`,
  },
  distance_200m: {
    script: `<laugh> ${ZE_COMEIA_GPS_PHRASES.distance_200m}`,
    style: `${BASE_CAIPIRA_PERSONA} Fala super animado, quase gritando de fome e ansiedade porque a comida tá quase chegando, rindo feliz e rápido.`,
  },
  arrived_destination: {
    script: `${ZE_COMEIA_GPS_PHRASES.arrived_destination} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Comemora bem alto e animado, gritando de alegria e fome, rindo gostoso, cheio de energia humana.`,
  },
  wrong_way: {
    script: `<gasp> ${ZE_COMEIA_GPS_PHRASES.wrong_way}`,
    style: `${BASE_CAIPIRA_PERSONA} Fala preocupado e surpreso avisando o amigo com urgência e carinho, ritmo rápido, sotaque caipira bem expressivo.`,
  },
  delivery_completed: {
    script: `${ZE_COMEIA_GPS_PHRASES.delivery_completed} <laugh>`,
    style: `${BASE_CAIPIRA_PERSONA} Fala feliz, aliviado e agradecido, rindo gostoso e caloroso como um amigo do interior se despedindo.`,
  },
};

export function isValidZeComeiaEvent(value: string): value is ZeComeiaGpsEvent {
  return Object.prototype.hasOwnProperty.call(ZE_COMEIA_GPS_PHRASES, value);
}

function getDiskCachePath(event: ZeComeiaGpsEvent): string {
  return path.join(CACHE_DIR, `${event}.wav`);
}

function readDiskCachedWav(event: ZeComeiaGpsEvent): Buffer | null {
  try {
    const filePath = getDiskCachePath(event);
    if (!fs.existsSync(filePath)) return null;
    const buf = fs.readFileSync(filePath);
    if (buf.length > 44) return buf;
    return null;
  } catch {
    return null;
  }
}

function writeDiskCachedWav(event: ZeComeiaGpsEvent, buf: Buffer): void {
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(getDiskCachePath(event), buf);
  } catch {
    // Non-fatal: memory cache still serves requests
  }
}

async function synthesizeZeComeiaOnce(event: ZeComeiaGpsEvent): Promise<Buffer> {
  if (!process.env.GEMINI_API_KEY?.trim()) {
    throw new Error(
      'Voz do personagem Zé Comeia indisponível: GEMINI_API_KEY não configurada no servidor.'
    );
  }

  const spec = ZE_COMEIA_ACTING_SPECS[event];
  const interaction = await audioAi.interactions.create({
    model: 'gemini-3.8-flash-tts',
    input: [
      {
        type: 'text',
        text: spec.script,
        annotations: [
          {
            type: 'speech_metadata',
            style: spec.style,
          },
        ],
      },
    ],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [
        {
          language: 'pt-BR',
          voice: 'Puck',
        },
      ],
    },
    store: false,
  });

  const audio = interaction.output_audio;
  if (!audio?.data) {
    throw new Error('O serviço de voz não retornou áudio para o Zé Comeia.');
  }

  const wavBuffer = Buffer.from(audio.data, 'base64');
  if (wavBuffer.length <= 44) {
    throw new Error('Áudio retornado para o Zé Comeia está vazio.');
  }

  return wavBuffer;
}

export async function getZeComeiaVoiceWav(
  event: ZeComeiaGpsEvent
): Promise<Buffer> {
  const memHit = memoryAudioCache.get(event);
  if (memHit) return memHit;

  const diskHit = readDiskCachedWav(event);
  if (diskHit) {
    memoryAudioCache.set(event, diskHit);
    return diskHit;
  }

  const existingPromise = inFlightRequests.get(event);
  if (existingPromise) return existingPromise;

  const task = (async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const wav = await synthesizeZeComeiaOnce(event);
        memoryAudioCache.set(event, wav);
        writeDiskCachedWav(event, wav);
        return wav;
      } catch (err) {
        lastError = err;
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 450));
        }
      }
    }
    throw lastError instanceof Error
      ? lastError
      : new Error('Falha ao gerar áudio do Zé Comeia.');
  })().finally(() => {
    inFlightRequests.delete(event);
  });

  inFlightRequests.set(event, task);
  return task;
}
