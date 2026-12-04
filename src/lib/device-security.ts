const DEVICE_ID_STORAGE_KEY = 'btm_device_id_v1';

export type DeviceBlockKind = 'DEVELOPER_MODE' | 'HACK_APP';

export interface DeviceBlockIssue {
  kind: DeviceBlockKind;
  detectedItem?: string;
}

export interface GpsSample {
  lat: number;
  lng: number;
  accuracy: number | null;
  timestamp: number;
  mocked?: boolean;
}

export interface FakeGpsDetectionResult {
  isFake: boolean;
  reason?: string;
}

export const BLOCKED_HACK_AND_MOCK_APPS = [
  'com.chelpus.lackypatch',
  'com.dimonvideo.luckypatcher',
  'com.forpda.lp',
  'com.android.vending.billing.inappbillingservice.coin',
  'com.android.vending.billing.inappbillingservice.luck',
  'com.lexa.fakegps',
  'com.incorporateapps.fakegps.fre',
  'com.incorporateapps.fakegps_route',
  'com.theappninjas.fakegpsjoystick',
  'com.blogspot.newapphorizons.fakegps',
  'com.gsmartstudio.fakegps',
  'com.lkr.fakelocation',
  'org.hola.gpslocation',
  'catch_.me_.if_.you_.can_',
  'cc.madkite.freedom',
  'org.creeplays.hack',
  'de.robv.android.xposed.installer',
  'org.lsposed.manager',
  'com.topjohnwu.magisk',
  're.frida.server',
  'luckypatcher',
  'lucky patcher',
  'fake gps',
  'fakegps',
  'gps joystick',
  'gpsjoystick',
  'gameguardian',
  'creehack',
  'freedom',
  'xposed',
  'lsposed',
  'magisk',
  'frida',
] as const;

interface NativeSecurityBridge {
  isDeveloperMode?: (() => boolean) | boolean;
  developerMode?: boolean;
  isAdbEnabled?: (() => boolean) | boolean;
  adbEnabled?: boolean;
  isMockLocation?: (() => boolean) | boolean;
  mockLocation?: boolean;
  getInstalledPackages?: () => string[] | string;
  installedPackages?: string[] | string;
  detectedApps?: string[] | string;
  detectedHackApp?: string;
}

function readBridgeBool(
  value: ((() => boolean) | boolean) | undefined
): boolean {
  try {
    if (typeof value === 'function') return Boolean(value());
    return Boolean(value);
  } catch {
    return false;
  }
}

function readBridgeList(
  value: (() => string[] | string) | string[] | string | undefined
): string[] {
  try {
    const raw = typeof value === 'function' ? value() : value;
    if (Array.isArray(raw)) {
      return raw.map((item) => String(item).trim()).filter(Boolean);
    }
    if (typeof raw === 'string' && raw.trim()) {
      if (raw.trim().startsWith('[')) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      }
      return raw
        .split(/[,;\n]+/)
        .map((item) => item.trim())
        .filter(Boolean);
    }
  } catch {
    // ignore malformed bridge payloads
  }
  return [];
}

function matchBlockedApp(candidates: string[]): string | null {
  for (const raw of candidates) {
    const lower = raw.toLowerCase();
    for (const sig of BLOCKED_HACK_AND_MOCK_APPS) {
      if (lower.includes(sig)) {
        return raw;
      }
    }
  }
  return null;
}

export function inspectDeviceSecurity(): DeviceBlockIssue | null {
  if (typeof window === 'undefined') return null;

  const win = window as unknown as Record<string, unknown> & {
    BtmSecurity?: NativeSecurityBridge;
    AndroidSecurity?: NativeSecurityBridge;
    AndroidBridge?: NativeSecurityBridge;
    Android?: NativeSecurityBridge;
    __BTM_DEVICE_SECURITY__?: NativeSecurityBridge;
    Capacitor?: { Plugins?: { DeviceSecurity?: NativeSecurityBridge } };
  };

  const bridges: Array<NativeSecurityBridge | undefined> = [
    win.__BTM_DEVICE_SECURITY__,
    win.BtmSecurity,
    win.AndroidSecurity,
    win.AndroidBridge,
    win.Android,
    win.Capacitor?.Plugins?.DeviceSecurity,
  ];

  const candidateApps: string[] = [];

  for (const bridge of bridges) {
    if (!bridge || typeof bridge !== 'object') continue;
    if (
      readBridgeBool(bridge.isDeveloperMode) ||
      readBridgeBool(bridge.developerMode) ||
      readBridgeBool(bridge.isAdbEnabled) ||
      readBridgeBool(bridge.adbEnabled)
    ) {
      return {
        kind: 'DEVELOPER_MODE',
        detectedItem: 'Modo Desenvolvedor / Depuração USB',
      };
    }

    candidateApps.push(
      ...readBridgeList(bridge.getInstalledPackages),
      ...readBridgeList(bridge.installedPackages),
      ...readBridgeList(bridge.detectedApps)
    );
    if (typeof bridge.detectedHackApp === 'string' && bridge.detectedHackApp.trim()) {
      candidateApps.push(bridge.detectedHackApp.trim());
    }
  }

  // Verifica sinais no ambiente WebView / User-Agent se wrapper Android anexar flags
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  if (/BTM_DEV_MODE=1/i.test(ua)) {
    return {
      kind: 'DEVELOPER_MODE',
      detectedItem: 'Modo Desenvolvedor',
    };
  }
  if (/BTM_HACK_APP=1/i.test(ua)) {
    return {
      kind: 'HACK_APP',
      detectedItem: 'App de modificação detectado',
    };
  }

  // Verifica chaves conhecidas injetadas por extensões/frameworks de hook
  const windowTamperKeys = [
    '__luckyPatcher',
    '__fakeGps',
    '__gpsJoystick',
    '__xposed',
    '__frida',
  ];
  for (const key of windowTamperKeys) {
    if (win[key]) {
      candidateApps.push(key);
    }
  }

  const blocked = matchBlockedApp(candidateApps);
  if (blocked) {
    return {
      kind: 'HACK_APP',
      detectedItem: blocked,
    };
  }

  return null;
}

export function isFakeGpsBridgeActive(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as {
    BtmSecurity?: NativeSecurityBridge;
    AndroidSecurity?: NativeSecurityBridge;
    AndroidBridge?: NativeSecurityBridge;
    Android?: NativeSecurityBridge;
    __BTM_DEVICE_SECURITY__?: NativeSecurityBridge;
    Capacitor?: { Plugins?: { DeviceSecurity?: NativeSecurityBridge } };
  };
  const bridges = [
    win.__BTM_DEVICE_SECURITY__,
    win.BtmSecurity,
    win.AndroidSecurity,
    win.AndroidBridge,
    win.Android,
    win.Capacitor?.Plugins?.DeviceSecurity,
  ];
  for (const bridge of bridges) {
    if (!bridge || typeof bridge !== 'object') continue;
    if (
      readBridgeBool(bridge.isMockLocation) ||
      readBridgeBool(bridge.mockLocation)
    ) {
      return true;
    }
  }
  return false;
}

function haversineKmInternal(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function extractPositionMockFlag(pos: GeolocationPosition): boolean {
  const anyPos = pos as unknown as {
    mocked?: boolean;
    isFromMockProvider?: boolean;
    coords: GeolocationCoordinates & {
      mocked?: boolean;
      isFromMockProvider?: boolean;
    };
  };
  return Boolean(
    anyPos.mocked ||
      anyPos.isFromMockProvider ||
      anyPos.coords?.mocked ||
      anyPos.coords?.isFromMockProvider ||
      isFakeGpsBridgeActive()
  );
}

export function evaluateGpsPositionForSpoofing(
  pos: GeolocationPosition,
  prevSample: GpsSample | null
): FakeGpsDetectionResult {
  const isMocked = extractPositionMockFlag(pos);
  if (isMocked) {
    return {
      isFake: true,
      reason: 'Provedor de localização simulada (Mock Location) detectado.',
    };
  }

  const acc = Number(pos.coords.accuracy);
  if (Number.isFinite(acc) && acc <= 0) {
    return {
      isFake: true,
      reason: 'Precisão artificial (0 m) compatível com Fake GPS.',
    };
  }

  const nowTs = pos.timestamp || Date.now();
  if (prevSample) {
    const dtSec = (nowTs - prevSample.timestamp) / 1000;
    if (dtSec >= 0.4 && dtSec <= 30) {
      const distKm = haversineKmInternal(
        prevSample.lat,
        prevSample.lng,
        pos.coords.latitude,
        pos.coords.longitude
      );
      const speedKmh = distKm / (dtSec / 3600);
      if (distKm > 0.5 && speedKmh > 200) {
        return {
          isFake: true,
          reason: `Teleporte de GPS detectado (${distKm.toFixed(2)} km em ${dtSec.toFixed(1)}s).`,
        };
      }
    }
  }

  return { isFake: false };
}

export function getDeviceId(): string {
  if (typeof window === 'undefined') return 'server-device';
  try {
    let existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (!existing) {
      existing =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, existing);
    }
    return existing;
  } catch {
    return 'fallback-device';
  }
}

export function getDeviceInfoLabel(): string {
  if (typeof navigator === 'undefined') return 'Dispositivo Desconhecido';
  const ua = navigator.userAgent || '';

  let os = 'Desktop';
  if (/android/i.test(ua)) os = 'Celular Android';
  else if (/iPhone/i.test(ua)) os = 'iPhone (iOS)';
  else if (/iPad/i.test(ua)) os = 'iPad (iPadOS)';
  else if (/Windows/i.test(ua)) os = 'PC Windows';
  else if (/Mac OS/i.test(ua)) os = 'Mac';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Navegador';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\//i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';

  const screenInfo =
    typeof window !== 'undefined' && window.screen
      ? ` · ${window.screen.width}x${window.screen.height}`
      : '';

  return `${os} · ${browser}${screenInfo}`;
}

export function getCurrentGpsOptional(): Promise<{
  lat: number | null;
  lng: number | null;
}> {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve({ lat: null, lng: null });
      return;
    }

    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve({ lat: null, lng: null });
      }
    }, 3200);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve({ lat: null, lng: null });
      },
      { enableHighAccuracy: true, timeout: 3000, maximumAge: 15000 }
    );
  });
}
