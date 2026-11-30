// @ts-check

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      forbidden: 'Nested ternary expressions are forbidden in Angular templates.',
    },
  },

  create(context) {
    let conditionalDepth = 0;

    return {
      /** @param {import('eslint').Rule.Node} node */
      Conditional(node) {
        if (conditionalDepth > 0) {
          context.report({
            node,
            messageId: 'forbidden',
          });
        }

        conditionalDepth++;
      },

      'Conditional:exit'() {
        conditionalDepth--;
      },
    };
  },
};
