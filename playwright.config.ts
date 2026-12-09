import { defineConfig } from '@playwright/test';

const localChannel = process.env.PLAYWRIGHT_CHANNEL;
const localExecutablePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60000,
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4176',
    headless: true,
    ...(localChannel ? { channel: localChannel } : {}),
    ...(localExecutablePath ? { launchOptions: { executablePath: localExecutablePath } } : {}),
    viewport: { width: 1440, height: 900 },
    actionTimeout: 10000,
  },
  webServer: {
    command: 'npx vite preview --port 4176 --host 127.0.0.1',
    url: 'http://127.0.0.1:4176',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
