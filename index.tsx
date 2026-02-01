
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// PWA service worker registration removed because the PWA plugin caused a dependency conflict.
// To re-enable PWA safely:
// 1) add a worker (e.g., Workbox-generated `sw.js`) to `public/` or `src/` and copy it to `dist` during build
// 2) register it here with `navigator.serviceWorker.register('/sw.js')`
// import { registerSW } from 'virtual:pwa-register';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// No service worker registration here. Previously, registration used `virtual:pwa-register` which
// depended on `vite-plugin-pwa`. That plugin caused incompatible peer dependencies with Vite v6
// so the registration has been removed to ensure clean installs and deployment on Vercel.
// If you later add a compatible service worker, register it here with `navigator.serviceWorker.register('/sw.js')`.

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
