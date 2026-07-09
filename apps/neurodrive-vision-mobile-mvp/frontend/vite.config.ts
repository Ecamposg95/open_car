import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Frontend build served as a static SPA by the FastAPI backend.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
