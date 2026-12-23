import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// Use PDF.js's compatibility build for system WebViews.
export default defineConfig({
  // Keep the HTML source out of the project root so vercel dev routes / to Vite.
  root: 'src',
  envDir: '..',
  plugins: [tailwindcss()],
  build: { outDir: '../dist', emptyOutDir: true },
  base: './',
  optimizeDeps: { exclude: ['@dopamindlabs/writer-pdf'] },
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      { find: /^pdfjs-dist$/, replacement: 'pdfjs-dist/legacy/build/pdf.mjs' },
      { find: 'pdfjs-dist/web', replacement: 'pdfjs-dist/legacy/web' },
    ],
  },
});
