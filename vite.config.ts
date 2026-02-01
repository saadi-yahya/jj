import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
// `vite-plugin-pwa` was removed to avoid a peer-dependency conflict with Vite v6.
// If you need PWA functionality later, either upgrade Vite/plugin to compatible versions
// or add a custom service worker (Workbox) and register it manually.
// import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react(),
        // PWA plugin removed. If you want offline support in the future:
        // - Use Workbox in a custom `sw.js` and register it in `index.tsx`, OR
        // - Add a PWA plugin version compatible with your Vite version.
        // The plugin previously injected a service worker and generated manifest/workbox artifacts,
        // but that caused a dependency conflict during install. Removing it keeps CI/CD (Vercel) clean.
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
