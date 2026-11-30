/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],

  ignoreFiles: ['node_modules/**', 'dist/**', 'coverage/**', '.angular/**'],

  rules: {
    // Naming conventions
    'selector-class-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',
    'custom-property-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',
    'scss/dollar-variable-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',

    // Specificity
    'selector-max-id': 0,
    'selector-max-specificity': '0,4,2',
    'max-nesting-depth': 3,
    'no-empty-source': null,

    // Code quality
    'declaration-no-important': true,
    'declaration-block-no-duplicate-properties': true,
    'no-duplicate-selectors': true,
    'block-no-empty': true,

    // Angular
    'selector-pseudo-element-no-unknown': [
      true,
      {
        ignorePseudoElements: ['ng-deep'],
      },
    ],

    'selector-disallowed-list': ['/::ng-deep/'],
  },
};
