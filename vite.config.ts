import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '');
  const firebaseApiKey = (
    env.FIREBASE_API_KEY ||
    env.VITE_FIREBASE_API_KEY ||
    process.env.FIREBASE_API_KEY ||
    process.env.VITE_FIREBASE_API_KEY ||
    ''
  ).trim();
  const googleMapsApiKey = (
    env.VITE_GOOGLE_MAPS_API_KEY ||
    env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();

  const rawAppUrl = (
    env.VITE_BTM_BACKEND_ORIGIN ||
    env.APP_URL ||
    process.env.VITE_BTM_BACKEND_ORIGIN ||
    process.env.APP_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '');
  const publicBackendOrigin =
    rawAppUrl.startsWith('https://') && !rawAppUrl.includes('localhost')
      ? rawAppUrl
      : '';

  return {
    base: '/',
    define: {
      'import.meta.env.VITE_FIREBASE_API_KEY': JSON.stringify(firebaseApiKey),
      'import.meta.env.VITE_GOOGLE_MAPS_API_KEY': JSON.stringify(googleMapsApiKey),
      'import.meta.env.VITE_BTM_BACKEND_ORIGIN': JSON.stringify(publicBackendOrigin),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Builds from vite-entry.html and outputs compiled production HTML
      // (with hashed /assets/*.js and /assets/*.css, zero /src/main.tsx) to
      // dist/ AND mirrors exact byte-for-byte compiled index.html, app.html,
      // 404.html, cliente/index.html, assets/, .nojekyll, and CNAME to root
      // for GitHub Pages (btmfood.com.br).
      {
        name: 'copy-unbundled-src-assets-and-gh-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          // 1. Copy src/assets -> dist/src/assets
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // 2. Rename Vite entry dist/vite-entry.html -> dist/index.html
          const builtEntryHtml = path.resolve(distDir, 'vite-entry.html');
          const builtIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(builtEntryHtml)) {
            fs.renameSync(builtEntryHtml, builtIndex);
          }

          // 3. Ensure manifest copies & MapLibre Web Worker exist in dist/ and root
          const publicManifestCliente = path.resolve(rootDir, 'public/manifest-cliente.json');
          if (fs.existsSync(publicManifestCliente)) {
            fs.copyFileSync(publicManifestCliente, path.resolve(distDir, 'manifest-cliente.json'));
            fs.copyFileSync(publicManifestCliente, path.resolve(distDir, 'manifest.json'));
          }
          const maplibreWorkerSrc = path.resolve(
            rootDir,
            'node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs'
          );
          if (fs.existsSync(maplibreWorkerSrc)) {
            for (const fileName of ['maplibre-gl-worker.js', 'maplibre-gl-worker.mjs']) {
              fs.copyFileSync(maplibreWorkerSrc, path.resolve(distDir, fileName));
              fs.copyFileSync(maplibreWorkerSrc, path.resolve(rootDir, fileName));
            }
          }

          // 4. Populate compiled production HTML in dist/ and repository root
          if (fs.existsSync(builtIndex)) {
            const builtHtml = fs.readFileSync(builtIndex, 'utf8');
            const noIndexHtml = builtHtml
              .replace(
                /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
                '<meta name="robots" content="noindex, nofollow" />'
              )
              .replace(
                /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
                '<meta name="googlebot" content="noindex, nofollow" />'
              );
            const staticNotFoundHtml = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 - Página não encontrada</title>
    <meta name="robots" content="noindex, nofollow" />
    <meta name="googlebot" content="noindex, nofollow" />
    <style>
      body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;background:#fff;color:#171717;padding:24px;text-align:center}
      main{max-width:420px}
      h1{font-size:56px;line-height:1;margin:0 0 12px;font-weight:900}
      h2{font-size:20px;margin:0 0 8px;font-weight:700}
      p{font-size:14px;color:#737373;margin:0}
    </style>
  </head>
  <body>
    <main>
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>O endereço que você tentou acessar não existe ou foi removido.</p>
    </main>
  </body>
</html>
`;

            const publicSubpaths = ['cliente', 'loja', 'negocios'];
            for (const sub of publicSubpaths) {
              const distSubDir = path.resolve(distDir, sub);
              fs.mkdirSync(distSubDir, {recursive: true});
              fs.writeFileSync(path.resolve(distSubDir, 'index.html'), builtHtml, 'utf8');
            }

            const privateNoIndexSubpaths = [
              'administracaobtm1234567',
              'entregador',
              'delivery',
            ];
            for (const sub of privateNoIndexSubpaths) {
              const distSubDir = path.resolve(distDir, sub);
              fs.mkdirSync(distSubDir, {recursive: true});
              fs.writeFileSync(path.resolve(distSubDir, 'index.html'), noIndexHtml, 'utf8');
            }

            const blockedLegacyAdmSubpaths = ['adm', 'admin', 'painel'];
            for (const sub of blockedLegacyAdmSubpaths) {
              const distSubDir = path.resolve(distDir, sub);
              fs.mkdirSync(distSubDir, {recursive: true});
              fs.writeFileSync(
                path.resolve(distSubDir, 'index.html'),
                staticNotFoundHtml,
                'utf8'
              );
            }

            fs.copyFileSync(builtIndex, path.resolve(distDir, '404.html'));

            // Mirror exact compiled production HTML to root: index.html === app.html === 404.html
            fs.copyFileSync(builtIndex, path.resolve(rootDir, 'app.html'));
            fs.copyFileSync(builtIndex, path.resolve(rootDir, 'index.html'));
            fs.copyFileSync(builtIndex, path.resolve(rootDir, '404.html'));
            for (const sub of ['cliente', 'loja']) {
              const rootPublicDir = path.resolve(rootDir, sub);
              fs.mkdirSync(rootPublicDir, {recursive: true});
              fs.writeFileSync(path.resolve(rootPublicDir, 'index.html'), builtHtml, 'utf8');
            }
            for (const sub of ['administracaobtm1234567', 'entregador']) {
              const rootPrivateDir = path.resolve(rootDir, sub);
              fs.mkdirSync(rootPrivateDir, {recursive: true});
              fs.writeFileSync(path.resolve(rootPrivateDir, 'index.html'), noIndexHtml, 'utf8');
            }
            for (const sub of blockedLegacyAdmSubpaths) {
              const rootBlockedDir = path.resolve(rootDir, sub);
              fs.mkdirSync(rootBlockedDir, {recursive: true});
              fs.writeFileSync(
                path.resolve(rootBlockedDir, 'index.html'),
                staticNotFoundHtml,
                'utf8'
              );
            }
          }

          // 5. Mirror compiled JS/CSS + static assets from dist/assets -> /assets
          const distBuiltAssets = path.resolve(distDir, 'assets');
          const rootAssets = path.resolve(rootDir, 'assets');
          if (fs.existsSync(distBuiltAssets)) {
            fs.rmSync(rootAssets, {recursive: true, force: true});
            fs.cpSync(distBuiltAssets, rootAssets, {recursive: true, force: true});
          }

          // 6. Ensure CNAME (btmfood.com.br) and .nojekyll exist in both root and dist/
          const cnameContent = 'btmfood.com.br\n';
          fs.writeFileSync(path.resolve(rootDir, 'CNAME'), cnameContent, 'utf8');
          fs.writeFileSync(path.resolve(distDir, 'CNAME'), cnameContent, 'utf8');
          fs.writeFileSync(path.resolve(rootDir, '.nojekyll'), '', 'utf8');
          fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '', 'utf8');

          // 7. Mirror public/ root files (icons, manifests, sw.js, etc.) and .well-known to repo root
          const publicDir = path.resolve(rootDir, 'public');
          if (fs.existsSync(publicDir)) {
            for (const entry of fs.readdirSync(publicDir, {withFileTypes: true})) {
              if (entry.name === 'assets' || entry.name === 'CNAME') {
                continue;
              }
              const srcPath = path.resolve(publicDir, entry.name);
              const destPath = path.resolve(rootDir, entry.name);
              if (entry.isFile()) {
                fs.copyFileSync(srcPath, destPath);
              } else if (
                entry.isDirectory() &&
                (entry.name === '.well-known' || entry.name === 'face-models')
              ) {
                fs.cpSync(srcPath, destPath, {recursive: true, force: true});
              }
            }
          }

          // 8. Patch firebase-messaging-sw.js with FIREBASE_API_KEY secret when provided
          if (firebaseApiKey) {
            const swTargets = [
              path.resolve(distDir, 'firebase-messaging-sw.js'),
              path.resolve(rootDir, 'firebase-messaging-sw.js'),
            ];
            for (const swPath of swTargets) {
              if (fs.existsSync(swPath)) {
                const rawSw = fs.readFileSync(swPath, 'utf8');
                const patchedSw = rawSw.replace(
                  /apiKey:\s*['"][^'"]*['"]/,
                  `apiKey: ${JSON.stringify(firebaseApiKey)}`
                );
                fs.writeFileSync(swPath, patchedSw, 'utf8');
              }
            }
          }
        },
      },
    ],
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        input: path.resolve(import.meta.dirname, 'vite-entry.html'),
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react-dom') || id.includes('/react/')) {
                return 'vendor-react';
              }
              if (id.includes('firebase')) {
                return 'vendor-firebase';
              }
              if (id.includes('@vis.gl/react-google-maps')) {
                return 'vendor-maps';
              }
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (id.includes('motion') || id.includes('framer-motion')) {
                return 'vendor-motion';
              }
              if (id.includes('@vladmandic/face-api') || id.includes('@tensorflow')) {
                return 'vendor-face';
              }
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio to avoid failing WebSocket connections behind the proxy.
      hmr: false,
      ws: false as const,
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
