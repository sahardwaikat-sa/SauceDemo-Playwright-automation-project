import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  timeout: 60_000,

  // Console summary locally, rich HTML report everywhere, JUnit XML for CI systems,
  // and inline GitHub annotations when running in Actions.
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ...(isCI ? [['github']] : []),
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',

    // Keep traces on the first retry in CI to save storage, but retain them locally
    // whenever a test fails so the failure can be inspected with `npm run trace`.
    trace: {
      mode: isCI ? 'on-first-retry' : 'retain-on-failure',
      screenshots: true,
      snapshots: true,
      sources: true,
      attachments: true,
    },

    // Capture a full-page screenshot and a video only when a test fails.
    screenshot: { mode: 'only-on-failure', fullPage: true },
    video: { mode: 'retain-on-failure', size: { width: 1280, height: 720 } },
  },

  projects: [
    { name: 'setup', testMatch: /auth\.setup\.js/ },
    {
      name: 'chromium',
      testIgnore: /auth\.setup\.js/,
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/standard.json' },
      dependencies: ['setup'],
    },
  ],
});