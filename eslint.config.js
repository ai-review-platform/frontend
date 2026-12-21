// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const prettier = require('eslint-config-prettier/flat');
const architecture = require('./scripts/eslint/configs/architecture.js');
const naming = require('./scripts/eslint/configs/naming.js');
const project = require('./scripts/eslint/index.js');

module.exports = defineConfig([
  {
    ignores: [
      'node_modules/**',
      'node_modules-angular-backup/**',
      'src/node_modules/**',
      'dist/**',
      'coverage/**',
      'src/coverage/**',
    ],
  },
  { linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: 'error' } },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: __dirname } },
    rules: {
      'no-nested-ternary': 'error',
      'no-debugger': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/no-confusing-void-expression': [
        'error',
        {
          ignoreArrowShorthand: true,
        },
      ],
    },
  },
  architecture,
  naming,
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { project },
    rules: {
      'project/project-structure': 'error',
      'project/feature-flags': 'error',
      'project/no-untranslated-text': 'error',
    },
  },
  prettier,
]);
