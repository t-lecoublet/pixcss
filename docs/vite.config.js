import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import seo from './tools/seo.mjs';

export default defineConfig({
  // seo: build only, one HTML file per page + sitemap.xml + robots.txt (see tools/seo.mjs)
  plugins: [vue(), tailwindcss(), seo()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    host: true
  }
});
