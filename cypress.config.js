// cypress.config.js  (CommonJS)
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://superhome.co.il',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    // אין setupNodeEvents כאן (אין cy.task) — זה פשוט וקולח
  }
});