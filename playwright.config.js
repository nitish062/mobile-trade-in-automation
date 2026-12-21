const { defineConfig } = require('@playwright/test');

// true only for `npm run demo`
const demo = process.env.npm_lifecycle_event === 'demo';

module.exports = defineConfig({
  testDir: './tests',
  timeout: demo ? 90000 : 30000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:3000', screenshot: 'only-on-failure', trace: 'retain-on-failure', launchOptions: { slowMo: demo ? 1500 : 0 } },
  webServer: { command: 'node app/server.js', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI },
});
