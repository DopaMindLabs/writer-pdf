import { defineConfig } from 'vite';

/** Serves the built Storybook for its tests. */
export default defineConfig({
  build: { outDir: 'storybook-static' },
  preview: { host: '127.0.0.1' },
});
