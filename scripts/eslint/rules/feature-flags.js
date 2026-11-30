// @ts-check

const path = require('node:path');

const FLAGS_FILE = 'src/app/shared/config/feature-flags/feature-flags.constants.ts';

const FLAG_PATTERN = /^FEATURE_[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/;

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      invalidName: 'Feature flag names must follow FEATURE_UPPER_SNAKE_CASE.',
      invalidLocation: 'Feature flags must be declared in feature-flags.constants.ts.',
      invalidDeclaration: 'Feature flags must be declared using const.',
      invalidValue: 'Feature flags must have a boolean literal value.',
    },
  },

  create(context) {
    const filename = path.relative(context.cwd, context.physicalFilename).replace(/\\/g, '/');

    const isFlagsFile = filename === FLAGS_FILE;

    return {
      VariableDeclarator(node) {
        if (node.id.type !== 'Identifier') {
          return;
        }

        const name = node.id.name;

        if (!isFlagsFile && !name.startsWith('FEATURE_')) {
          return;
        }

        if (!FLAG_PATTERN.test(name)) {
          context.report({
            node,
            messageId: 'invalidName',
          });
        }

        if (!isFlagsFile) {
          context.report({
            node,
            messageId: 'invalidLocation',
          });
        }

        if (node.parent.type === 'VariableDeclaration' && node.parent.kind !== 'const') {
          context.report({
            node,
            messageId: 'invalidDeclaration',
          });
        }

        if (node.init?.type !== 'Literal' || typeof node.init.value !== 'boolean') {
          context.report({
            node,
            messageId: 'invalidValue',
          });
        }
      },
    };
  },
};
