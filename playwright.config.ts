import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:4173';
export default defineConfig({
  testDir: 'tests',
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: { command: 'node tests/serve.mjs', url: baseURL },
});
