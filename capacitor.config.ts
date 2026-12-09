import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.btmfood.cliente',
  appName: 'BTMFood',
  webDir: 'dist',
  backgroundColor: '#FF6A00',
  android: {
    backgroundColor: '#FF6A00',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: true,
      backgroundColor: '#FF6A00',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      backgroundColor: '#FF6A00',
      style: 'LIGHT',
      overlaysWebView: false,
    },
  },
};

export default config;
