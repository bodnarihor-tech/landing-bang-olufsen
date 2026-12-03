import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  base: '/landing-bang-olufsen/',
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
    },
  },
});
