import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using './' allows the built site to work on both Netlify (root domain)
// and GitHub Pages (https://<username>.github.io/<repo-name>/).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['gsap', 'lenis'],
          'vendor-charts': ['chart.js'],
        },
      },
    },
  },
});
