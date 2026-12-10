import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { installAppLinkLockdown } from './lib/app-lockdown.ts';
import { warmNonSensitiveLocalMediaCache } from './lib/local-media-cache.ts';
import { initPWAInstallListener } from './hooks/usePWAInstall.ts';

installAppLinkLockdown();
initPWAInstallListener();

(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

createRoot(document.getElementById('root')!).render(<App />);

const initServiceWorkerAndCache = () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .catch(() => {});
  }
  // Pré-armazena apenas mídias estáticas não sensíveis (imagens/áudio) no dispositivo em segundo plano
  warmNonSensitiveLocalMediaCache();
};

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    initServiceWorkerAndCache();
  } else {
    window.addEventListener('load', initServiceWorkerAndCache, { once: true });
  }
}
