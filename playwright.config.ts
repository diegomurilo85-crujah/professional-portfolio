import { defineConfig, devices } from '@playwright/test';

// BROWSERS=all adds Firefox and WebKit (run `npx playwright install firefox webkit` first).
const extra = process.env.BROWSERS === 'all'
  ? [{ name: 'firefox', use: { ...devices['Desktop Firefox'] } }, { name: 'webkit', use: { ...devices['Desktop Safari'] } }]
  : [];

// Explicit IPv4: preview binds only to ::1 for "localhost", which Firefox/WebKit try after 127.0.0.1.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:4321/professional-portfolio/' },
  projects: [{ name: 'chromium', use: { channel: process.env.CI ? undefined : 'chrome' } }, ...extra],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npm run preview -- --host 127.0.0.1 --port 4321', url: 'http://127.0.0.1:4321/professional-portfolio/', reuseExistingServer: true },
});
