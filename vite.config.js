import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures all asset paths (images, CSS, JS) stay relative
// and work reliably on https://jyotish.rkdigital.store/ or local preview.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
  },
  server: {
    port: 5173,
    strictPort: false,
    open: false,
  },
});
