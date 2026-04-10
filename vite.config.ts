import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/predict':           { target: 'http://localhost:8000', changeOrigin: true },
      '/retrain':           { target: 'http://localhost:8000', changeOrigin: true },
      '/eda':               { target: 'http://localhost:8000', changeOrigin: true },
      '/feature-importance':{ target: 'http://localhost:8000', changeOrigin: true },
      '/chat':              { target: 'http://localhost:8000', changeOrigin: true },
    },
  },
})
