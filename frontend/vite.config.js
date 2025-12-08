import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true,
    },
    // The Internal Tunnel
    proxy: {
      '/api': {
        target: 'http://localhost:4001', // Talks to backend internally
        changeOrigin: true,
        secure: false,
      },
    },
  }
})