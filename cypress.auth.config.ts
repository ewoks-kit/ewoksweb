import { defineConfig } from 'cypress';

import baseConfig from './cypress.config';

// Tests run against an `ewoksserver` with authentication enabled and an
// `ewoksweb` instance started with `VITE_EWOKSSERVER_AUTH_ENABLED=true`
export default defineConfig({
  ...baseConfig,
  e2e: { ...baseConfig.e2e, specPattern: 'cypress/auth/**/*.cy.ts' },
});
