import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and syncs the compiled static build
      // (index.html, 404.html, cliente/index.html, assets/, .nojekyll, CNAME)
      // to the repository root so GitHub Pages serves btmfood.com.br directly
      // from branch main without 404 or uncompiled /src/main.tsx errors.
      {
        name: 'copy-unbundled-src-assets-and-gh-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = __dirname;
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

          // 2. Rename Vite entry dist/app.html -> dist/index.html
          const builtAppHtml = path.resolve(distDir, 'app.html');
          const builtIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(builtAppHtml)) {
            fs.renameSync(builtAppHtml, builtIndex);
          }

          // 3. Ensure manifest copies exist in dist/
          const publicManifestCliente = path.resolve(rootDir, 'public/manifest-cliente.json');
          if (fs.existsSync(publicManifestCliente)) {
            fs.copyFileSync(publicManifestCliente, path.resolve(distDir, 'manifest-cliente.json'));
            fs.copyFileSync(publicManifestCliente, path.resolve(distDir, 'manifest.json'));
          }

          // 4. Populate SPA fallback & subpath HTMLs in dist/ and repository root
          if (fs.existsSync(builtIndex)) {
            const subpaths = ['cliente', 'entregador', 'negocios', 'adm'];
            for (const sub of subpaths) {
              const distSubDir = path.resolve(distDir, sub);
              fs.mkdirSync(distSubDir, {recursive: true});
              fs.copyFileSync(builtIndex, path.resolve(distSubDir, 'index.html'));
            }
            fs.copyFileSync(builtIndex, path.resolve(distDir, '404.html'));

            // Mirror compiled HTML to repository root for GitHub Pages (branch main /)
            fs.copyFileSync(builtIndex, path.resolve(rootDir, 'index.html'));
            fs.copyFileSync(builtIndex, path.resolve(rootDir, '404.html'));
            const rootClienteDir = path.resolve(rootDir, 'cliente');
            fs.mkdirSync(rootClienteDir, {recursive: true});
            fs.copyFileSync(builtIndex, path.resolve(rootClienteDir, 'index.html'));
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

          // 7. Mirror public/ root files (icons, manifests, sw.js, etc.) to repo root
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
        input: path.resolve(__dirname, 'app.html'),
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
