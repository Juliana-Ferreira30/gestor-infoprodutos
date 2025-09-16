/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  testDir: 'tests/e2e',
  use: {
    headless: true,
    baseURL: 'http://localhost:3000',
  },
}
