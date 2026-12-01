import { globalIgnores } from 'eslint/config';
import dewemNextConfig from '@dewem/config/eslint/next';

export default [
  ...dewemNextConfig,
  {
    settings: {
      react: {
        version: '19.3.1',
      },
    },
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
    },
  },
  globalIgnores([
    '**/.next/**',
    '**/node_modules/**',
    '**/dist/**',
    '**/.turbo/**',
    '**/public/swagger-ui/**',
    '**/next-env.d.ts',
  ]),
];
