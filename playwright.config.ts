import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:4321/professional-portfolio/',
    channel: process.env.CI ? undefined : 'chrome',
  },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npm run preview -- --port 4321', url: 'http://localhost:4321/professional-portfolio/', reuseExistingServer: true },
});
