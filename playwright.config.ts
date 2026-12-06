import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000,
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4176',
    channel: 'chrome',
    headless: false,
    launchOptions: {
      args: ['--window-position=-2400,-2400'],
    },
    viewport: { width: 1440, height: 900 },
    actionTimeout: 10000,
  },
  webServer: {
    command: 'npx vite preview --port 4176 --host 127.0.0.1',
    url: 'http://127.0.0.1:4176',
    reuseExistingServer: true,
    timeout: 30000,
  },
});
