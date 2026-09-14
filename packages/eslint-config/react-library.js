import base from './base.js';
import globals from 'globals';

export default [
  ...base,
  {
    languageOptions: { globals: { ...globals.browser } },
    rules: {
      // ui-web ships to the browser. React Native has no DOM and must never import it.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['react-native', 'react-native/*', 'expo', 'expo/*'],
              message: '@eventis/ui-web is web-only. Mobile consumes @eventis/tokens instead.',
            },
          ],
        },
      ],
    },
  },
];
