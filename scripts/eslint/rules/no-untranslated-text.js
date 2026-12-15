// @ts-check

const path = require('node:path');

const USER_TEXT_ATTRIBUTES = new Set([
  'alt',
  'aria-description',
  'aria-label',
  'placeholder',
  'title',
]);

const hasWords = (value) => /\p{L}/u.test(value);

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      untranslated: 'Move user-facing text to the translation dictionaries.',
    },
  },

  create(context) {
    const filename = path.relative(context.cwd, context.physicalFilename).replace(/\\/g, '/');

    if (filename.includes('/__tests__/') || filename.endsWith('.test.tsx')) {
      return {};
    }

    return {
      JSXText(node) {
        if (hasWords(node.value)) {
          context.report({ node, messageId: 'untranslated' });
        }
      },
      JSXAttribute(node) {
        if (node.name.type !== 'JSXIdentifier' || !USER_TEXT_ATTRIBUTES.has(node.name.name)) {
          return;
        }

        const value = node.value;
        if (value?.type === 'Literal' && typeof value.value === 'string' && hasWords(value.value)) {
          context.report({ node, messageId: 'untranslated' });
        }

        if (
          value?.type === 'JSXExpressionContainer' &&
          value.expression.type === 'Literal' &&
          typeof value.expression.value === 'string' &&
          hasWords(value.expression.value)
        ) {
          context.report({ node, messageId: 'untranslated' });
        }
      },
    };
  },
};
