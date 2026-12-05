import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let sharedDeferredPrompt: BeforeInstallPromptEvent | null = null;
let sharedInstalled = false;
let listenerInitialized = false;
const subscribers = new Set<() => void>();

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function notifySubscribers(): void {
  subscribers.forEach((fn) => fn());
}

/**
 * Captura o evento `beforeinstallprompt` imediatamente na inicialização do app
 * para que nenhum componente perca o prompt ao trocar de tela.
 */
export function initPWAInstallListener(): void {
  if (typeof window === 'undefined' || listenerInitialized) return;
  listenerInitialized = true;
  sharedInstalled = detectStandaloneMode();

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    sharedDeferredPrompt = e as BeforeInstallPromptEvent;
    notifySubscribers();
  });

  window.addEventListener('appinstalled', () => {
    sharedInstalled = true;
    sharedDeferredPrompt = null;
    notifySubscribers();
  });

  const standaloneMedia = window.matchMedia('(display-mode: standalone)');
  const onDisplayModeChange = () => {
    sharedInstalled = detectStandaloneMode();
    if (sharedInstalled) {
      sharedDeferredPrompt = null;
    }
    notifySubscribers();
  };
  if (typeof standaloneMedia.addEventListener === 'function') {
    standaloneMedia.addEventListener('change', onDisplayModeChange);
  }
}

export function usePWAInstall() {
  initPWAInstallListener();

  const [, setTick] = useState(0);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const onUpdate = () => setTick((n) => n + 1);
    subscribers.add(onUpdate);
    onUpdate();

    return () => {
      subscribers.delete(onUpdate);
    };
  }, []);

  const install = async () => {
    if (!sharedDeferredPrompt) return false;
    const promptEvent = sharedDeferredPrompt;
    await promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') {
      sharedInstalled = true;
      sharedDeferredPrompt = null;
      notifySubscribers();
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(sharedDeferredPrompt) && !sharedInstalled,
    isInstalled: sharedInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
