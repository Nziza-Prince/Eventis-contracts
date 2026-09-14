import base from '@eventis/eslint-config/base';
import react from '@eventis/eslint-config/react-library';

export default [
  {
    ignores: [
      '**/dist/**',
      '**/*.config.js',
      '**/*.config.mjs',
      'packages/eslint-config/**',
      'packages/tokens/tokens.css',
    ],
  },
  ...base.map((c) => ({
    ...c,
    files: c.files ?? ['packages/contracts/**/*.ts', 'packages/tokens/**/*.ts'],
  })),
  ...react.map((c) => ({ ...c, files: c.files ?? ['packages/ui-web/**/*.{ts,tsx}'] })),
];
