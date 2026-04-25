import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Requests to /api/* are forwarded server-side to rickandmortyapi.com.
      // secure: false skips SSL certificate verification — fixes 526 Cloudflare errors
      // that occur when the network/ISP intercepts the upstream HTTPS connection.
      '/api': {
        target: 'https://rickandmortyapi.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path,
      },
    },
  },
})
