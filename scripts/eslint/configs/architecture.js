const { defineConfig } = require('eslint/config');
const boundaries = require('eslint-plugin-boundaries');
const importX = require('eslint-plugin-import-x');
const path = require('node:path');

const rootPath = path.resolve(__dirname, '../../..');

module.exports = defineConfig([
  {
    files: ['src/**/*.{ts,tsx}'],

    plugins: {
      boundaries,
      'import-x': importX,
    },

    settings: {
      'boundaries/root-path': rootPath,

      // Architecture layers
      'boundaries/elements': [
        {
          type: 'page',
          pattern: 'src/app/pages/*',
        },
        {
          type: 'feature',
          pattern: 'src/app/features/*',
        },
        {
          type: 'shared',
          pattern: 'src/app/shared/*/*',
        },
      ],

      // Individual files
      'boundaries/files': [
        {
          pattern: 'src/app/*.{ts,tsx}',
          category: 'app',
        },
        {
          pattern: 'src/app/providers/*.tsx',
          category: 'app',
        },
        {
          pattern: 'src/app/__tests__/**',
          category: 'app',
        },
        {
          pattern: 'src/app/router/*.{ts,tsx}',
          category: 'app',
        },
        {
          pattern: 'src/main.tsx',
          category: 'bootstrap',
        },
        {
          pattern: 'src/app/shared/lib/test-utils/**',
          category: 'test-utils',
        },
        {
          pattern: '**/__tests__/**',
          category: 'test',
        },
        {
          pattern: 'src/locale/*.json',
          category: 'locale',
        },
        {
          pattern: '**/*.test.ts',
          category: 'test',
        },
      ],

      // TypeScript alias resolution
      'import/resolver': {
        typescript: {
          project: path.join(rootPath, 'tsconfig.json'),
        },
      },

      'import-x/resolver': {
        typescript: {
          project: path.join(rootPath, 'tsconfig.json'),
        },
      },

      'import-x/extensions': ['.ts', '.tsx', '.js'],

      'import-x/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },
    },

    rules: {
      ...boundaries.configs.strict.rules,

      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          checkUnknownLocals: true,
          checkInternals: true,

          policies: [
            // Bootstrap
            {
              from: {
                file: { categories: 'bootstrap' },
              },
              allow: {
                to: {
                  file: { categories: 'app' },
                },
              },
            },

            // App
            {
              from: {
                file: { categories: 'app' },
              },
              allow: {
                to: [
                  {
                    file: { categories: 'app' },
                  },
                  {
                    element: {
                      type: ['page', 'feature', 'shared'],
                    },
                  },
                ],
              },
            },

            // Pages
            {
              from: {
                element: { type: 'page' },
              },
              allow: {
                to: {
                  element: { type: ['feature', 'shared'] },
                },
              },
            },

            // Features
            {
              from: {
                element: { type: 'feature' },
              },
              allow: {
                to: {
                  element: { type: 'shared' },
                },
              },
            },

            // Shared
            {
              from: {
                element: { type: 'shared' },
              },
              allow: {
                to: [
                  {
                    element: { type: 'shared' },
                  },
                  {
                    file: { categories: 'locale' },
                  },
                ],
              },
            },

            // Public API enforcement
            {
              to: {
                element: {
                  type: ['page', 'feature', 'shared'],
                },
              },
              disallow: {
                to: {
                  element: {
                    fileInternalPath: ['!index.ts'],
                  },
                },
              },
              message: 'Import modules through their public index.ts.',
            },

            // Cross-slice imports must use aliases
            {
              to: {
                element: {
                  type: ['page', 'feature', 'shared'],
                },
              },
              disallow: {
                dependency: {
                  source: '!@{pages,features,shared}/**',
                },
              },
              message: 'Use path aliases for cross-slice imports.',
            },
            // Allow internal dependencies
            {
              allow: {
                dependency: {
                  relationship: { to: 'internal' },
                },
              },
            },

            // Disallow aliases within the same slice
            {
              disallow: {
                dependency: {
                  relationship: { to: 'internal' },
                  source: '@{app,pages,features,shared}/**',
                },
              },
              message: 'Use relative imports within the same slice.',
            },

            // Disallow importing own Public API
            {
              disallow: {
                dependency: {
                  relationship: { to: 'internal' },
                },
                to: {
                  element: {
                    fileInternalPath: 'index.ts',
                  },
                },
              },
              message: 'Do not import your own slice Public API.',
            },
            // Disallow imports of test code by default
            {
              disallow: {
                to: {
                  file: {
                    categories: 'test',
                  },
                },
              },
              message: 'Production code must not import test files.',
            },

            // Allow test files to import other test files within the same slice
            {
              from: {
                file: {
                  categories: 'test',
                },
              },
              allow: {
                to: {
                  file: {
                    categories: 'test',
                  },
                },
                dependency: {
                  relationship: {
                    to: 'internal',
                  },
                },
              },
            },
            // Allow test utilities to import application infrastructure
            {
              from: {
                file: { categories: 'test-utils' },
              },
              allow: {
                to: {
                  file: { categories: 'app' },
                },
              },
            },
            // Disallow importing test utilities by default
            {
              disallow: {
                to: {
                  file: { categories: 'test-utils' },
                },
              },
            },

            // Allow tests and test utilities to import test utilities
            {
              from: {
                file: { categories: ['test', 'test-utils'] },
              },
              allow: {
                to: {
                  file: { categories: 'test-utils' },
                },
              },
            },
          ],
        },
      ],

      // Import validation
      'import-x/no-cycle': 'error',
      'import-x/no-self-import': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/no-unresolved': 'error',

      // Explicit named exports
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportAllDeclaration',
          message: 'Use explicit named exports instead of export *.',
        },
      ],
    },
  },
]);
