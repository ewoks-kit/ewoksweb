import { defineConfig } from 'cypress';

import baseConfig from './cypress.config';

// Tests run against an `ewoksserver` with authentication enabled
export default defineConfig({
  ...baseConfig,
  e2e: { ...baseConfig.e2e, specPattern: 'cypress/auth/**/*.cy.ts' },
});
