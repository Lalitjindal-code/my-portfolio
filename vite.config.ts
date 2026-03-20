import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion', 'gsap'],
          audio: ['tone'],
          particles: ['@tsparticles/react', '@tsparticles/slim'],
          state: ['zustand', 'immer'],
          persistence: ['idb-keyval', 'zod'],
        },
      },
    },
  },
})
