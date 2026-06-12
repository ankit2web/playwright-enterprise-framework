import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment file based on ENV var
const environment = process.env.ENV || 'QA';
dotenv.config({ path: path.resolve(__dirname, 'config', `${environment.toLowerCase()}.env`) });

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI and locally for handling flaky tests */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 4 : undefined,
  /* Reporter list */
  reporter: [
    ['line'],
    ['html', { outputFolder: 'playwright-report' }],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],
  /* Shared settings */
  use: {
    /* Base URL to use in actions */
    baseURL: process.env.BASE_URL || 'https://qa-shop.example.com',

    /* Generate Trace file on retry (Feat 9) */
    trace: 'on-first-retry',

    /* Capture screenshots for flaky/failed tests (Feat 7) */
    screenshot: 'only-on-failure',

    /* Record video strictly when failure occurs (Feat 8) */
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
