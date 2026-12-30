import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/portafolioCCruzado/",
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        portfolio: 'index.html',
        project: 'infoPortafolio.html',
      },
    },
  },
})
