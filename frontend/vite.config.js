import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANTE: cambia 'Bienestar-Hoy' si tu repositorio de GitHub tiene otro nombre.
// Debe coincidir EXACTO (mayusculas/minusculas) con el nombre del repo, con / al inicio y al final.
const REPO_NAME = 'Bienestar-Hoy'

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? `/${REPO_NAME}/` : '/',
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
