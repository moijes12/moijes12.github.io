import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (https://moijes12.github.io/) is served from the root path.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    cssMinify: true,
  },
});
