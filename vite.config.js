import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src', // Optional: Set up alias for the `src` folder (if needed)
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Backend (json-server) URL
        changeOrigin: true, // Allow cross-origin requests
        rewrite: (path) => path.replace(/^\/api/, ''), // Optionally remove /api prefix
      },
    },
  },
});
