import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/self-service': {
        target: 'http://127.0.0.1:4433',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/self-service/, '/self-service'),
      },
    },
  },
})
