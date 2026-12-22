import { defineConfig } from '@playwright/test';

const port = 6007;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: '.storybook',
  fullyParallel: true,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: `npx vite preview --config .storybook/preview-server.config.ts --port ${port} --strictPort`,
    url: baseURL,
  },
});
