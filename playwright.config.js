import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4175';

export default defineConfig({
  testDir: './tests',
  expect: { timeout: 3000 },
  use: { baseURL, channel: process.env.PLAYWRIGHT_BROWSER_CHANNEL },
  webServer: {
    command: 'npm start',
    url: baseURL,
    reuseExistingServer: false,
  },
});
