const { defineConfig } = require('eslint/config');
const checkFile = require('eslint-plugin-check-file');

module.exports = defineConfig([
  {
    files: ['src/**/*.{ts,tsx}'],

    plugins: {
      'check-file': checkFile,
    },

    rules: {
      // TypeScript naming conventions
      '@typescript-eslint/naming-convention': [
        'error',

        {
          selector: 'variable',
          format: ['camelCase'],
        },

        {
          selector: 'variable',
          modifiers: ['const'],
          format: ['camelCase', 'UPPER_CASE'],
        },
        {
          selector: 'variable',
          modifiers: ['const'],
          types: ['function'],
          format: ['camelCase', 'PascalCase'],
        },

        {
          selector: ['variable', 'classProperty'],
          filter: '\\$$',
          format: null,
          custom: {
            regex: '^[a-z][a-zA-Z0-9]*\\$$',
            match: true,
          },
        },

        {
          selector: 'function',
          format: ['camelCase', 'PascalCase'],
        },

        {
          selector: 'parameter',
          format: ['camelCase'],
          leadingUnderscore: 'allow',
        },

        {
          selector: 'typeLike',
          format: ['PascalCase'],
        },

        {
          selector: 'classProperty',
          format: ['camelCase'],
        },

        {
          selector: 'classProperty',
          modifiers: ['static', 'readonly'],
          format: ['camelCase', 'UPPER_CASE'],
        },

        {
          selector: 'classMethod',
          format: ['camelCase'],
        },

        {
          selector: 'enumMember',
          format: ['PascalCase', 'UPPER_CASE'],
        },
      ],

      // File naming conventions
      'check-file/filename-naming-convention': [
        'error',
        {
          'src/**/*.{ts,tsx}': 'KEBAB_CASE',
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],

      // Folder naming conventions
      'check-file/folder-naming-convention': [
        'error',
        {
          'src/**/!(__tests__)/': 'KEBAB_CASE',
        },
      ],
    },
  },
]);
