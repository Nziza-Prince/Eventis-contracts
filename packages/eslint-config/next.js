import base from './base.js';
import globals from 'globals';

/**
 * Next.js apps. Encodes the frontend layering: app -> features -> components -> lib.
 */
export default [
  ...base,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [{ name: 'next/router', message: 'App Router only. Use next/navigation.' }],
        },
      ],
    },
  },
  {
    // shadcn primitives are owned and shared. They know nothing about features.
    files: ['src/components/ui/**/*.tsx', 'src/components/ui/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*', '@/app/*'],
              message:
                'Primitives must not depend on features. Compose in src/components/<feature>/ instead.',
            },
          ],
        },
      ],
    },
  },
  {
    // Presentation does not fetch. Data lives in features/.
    files: ['src/components/**/*.tsx'],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message:
            'Components do not fetch. Put the call in src/features/<name>/ and pass data in.',
        },
      ],
    },
  },
];
