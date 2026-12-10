import { createConfig, detectOpts } from '@esrf/eslint-config';
import { defineConfig, globalIgnores } from 'eslint/config';

const opts = detectOpts(import.meta.dirname);

const config = defineConfig([
  globalIgnores(['build/', 'pybuild/', 'pysrc/', '.venv/']),
  ...createConfig(opts),
  {
    rules: {
      '@typescript-eslint/promise-function-async': 'off',
      '@typescript-eslint/no-misused-promises': [
        'error',
        // Allows async handlers on JSX attributes, e.g. react-hook-form's `handleSubmit`
        { checksVoidReturn: { attributes: false } },
      ],
      // Too opinionated rules
      'unicorn/consistent-conditional-object-spread': 'off',
      'unicorn/prefer-combined-guards': 'off',
    },
  },
]);

export default config;
