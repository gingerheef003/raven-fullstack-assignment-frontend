import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Performance optimizations
    target: 'es2015',
    minify: 'terser',
    rollupOptions: {
      output: {
        // Code splitting for better performance
        manualChunks: {
          vendor: ['react', 'react-dom'],
          markdown: ['react-markdown', 'remark-gfm'],
          syntax: ['react-syntax-highlighter'],
          utils: ['zustand'],
        },
      },
    },
    // Reduce bundle size
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    // Pre-bundle dependencies for faster dev server
    include: [
      'react',
      'react-dom',
      'react-markdown',
      'remark-gfm',
      'react-syntax-highlighter',
      'zustand',
    ],
  },
  server: {
    // Performance optimizations for dev server
    hmr: {
      overlay: false, // Disable error overlay for better performance
    },
  },
})
