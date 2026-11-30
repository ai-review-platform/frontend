// @ts-check

const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');
const prettier = require('eslint-config-prettier/flat');

const architecture = require('./scripts/eslint/configs/architecture.js');
const naming = require('./scripts/eslint/configs/naming.js');
const project = require('./scripts/eslint/index.js');

module.exports = defineConfig([
  {
    ignores: ['node_modules/**', 'dist/**', '.angular/**', 'coverage/**'],
  },

  // ESLint configuration protection
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
    },
  },

  // TypeScript and Angular
  {
    files: ['src/**/*.ts'],

    extends: [
      eslint.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      angular.configs.tsRecommended,
    ],

    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: __dirname,
      },
    },

    processor: angular.processInlineTemplates,

    rules: {
      // Readability
      'no-nested-ternary': 'error',
      'no-debugger': 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],

      // TypeScript
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',

      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-ignore': true,
          'ts-nocheck': true,
          'ts-expect-error': 'allow-with-description',
          minimumDescriptionLength: 10,
        },
      ],

      // Angular
      '@angular-eslint/prefer-inject': 'error',
      '@angular-eslint/prefer-standalone': 'error',
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',

      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],

      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },

  // Angular templates

  {
    files: ['**/*.html'],

    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],

    plugins: {
      project,
    },

    rules: {
      '@angular-eslint/template/prefer-control-flow': 'error',
      '@angular-eslint/template/eqeqeq': 'error',
      'project/no-nested-template-ternary': 'error',
    },
  },
  // Architecture boundaries
  architecture,

  // Naming conventions
  naming,

  // Project-specific rules
  {
    files: ['src/**/*.ts'],

    plugins: {
      project,
    },

    rules: {
      'project/project-structure': 'error',
      'project/http-client-location': 'error',
      'project/feature-flags': 'error',
    },
  },

  // Prettier compatibility
  prettier,
]);
