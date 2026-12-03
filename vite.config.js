import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// The live site is served from https://vmwangi.github.io/datacareers/, so the deploy build
// (npm run deploy, which uses --mode pages) needs that folder as its base path. Locally it is /.
// For a custom domain, change PAGES_BASE to '/'.
const PAGES_BASE = '/datacareers/';

export default defineConfig(({ mode }) => ({
  base: process.env.BASE_PATH || (mode === 'pages' ? PAGES_BASE : '/'),
  plugins: [
    react(),
    // Offline support: after the first visit, every screen, the font and the illustrations are
    // cached on the phone, so a refresh still works if the venue wifi drops. A new version is
    // picked up on the next visit after a deploy.
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2,svg,png}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true
      }
    })
  ],
  test: { environment: 'node', setupFiles: ['src/tests/setup.js'] }
}));
