import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'   // le plugin Tailwind

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),                           // on active Tailwind
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)), // @ = le dossier src
    },
  },
})