// ========================================
// CONFIGURACIÓN DE VITE - TURNERO NEWWABE
// ========================================
// Vite es el bundler y dev server para el frontend React
// Proporciona hot reload, optimización y build production

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Plugin de React para JSX y Hot Reload
  plugins: [react()],
  
  // Configuración del servidor de desarrollo
  server: {
    port: 5173,           // Puerto del frontend (por defecto)
    host: true,           // Permite acceso desde red local
    // proxy: {            // Descomentar para proxy al backend
    //   '/api': {
    //     target: 'http://localhost:3001',
    //     changeOrigin: true
    //   }
    // }
  },
  
  // Configuración de build para producción
  build: {
    outDir: 'dist',       // Carpeta de salida
    sourcemap: true,      // Generar source maps para debugging
  }
})
