// @ts-check

/** @type {import('eslint').ESLint.Plugin} */
module.exports = {
  meta: {
    name: 'project-eslint-plugin',
    version: '1.0.0',
  },

  rules: {
    'project-structure': require('./rules/project-structure.js'),
    'http-client-location': require('./rules/http-client-location.js'),
    'no-nested-template-ternary': require('./rules/no-nested-template-ternary.js'),
    'feature-flags': require('./rules/feature-flags.js'),
  },
};
