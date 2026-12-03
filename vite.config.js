import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// The site is served from https://<account>.github.io/<repo>/, so the build needs that folder
// as its base path. The deploy workflow sets BASE_PATH from the repository name; locally it is /.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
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
});
