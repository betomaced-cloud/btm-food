/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_GOOGLE_MAPS_API_KEY?: string;
  readonly VITE_FIREBASE_VAPID_KEY?: string;
  readonly VITE_BTM_BACKEND_ORIGIN?: string;
}

interface Window {
  __BTM_FIREBASE_API_KEY__?: string;
}

declare module '*.mp3?inline' {
  const src: string;
  export default src;
}

