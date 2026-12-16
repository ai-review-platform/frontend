// @ts-check

/** @type {import('eslint').ESLint.Plugin} */
module.exports = {
  meta: {
    name: 'project-eslint-plugin',
    version: '1.0.0',
  },

  rules: {
    'project-structure': require('./rules/project-structure.js'),
    'feature-flags': require('./rules/feature-flags.js'),
    'no-untranslated-text': require('./rules/no-untranslated-text.js'),
  },
};
