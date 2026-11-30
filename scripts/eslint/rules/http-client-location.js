const path = require('node:path');
/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      forbidden: 'HttpClient must be imported only inside an api segment.',
    },
  },

  create(context) {
    const filename = path.relative(context.cwd, context.physicalFilename).replace(/\\/g, '/');

    const parts = filename.split('/');
    const layer = parts[2];

    const segment = layer === 'shared' ? parts[3] : parts[4];

    if (segment === 'api') {
      return {};
    }

    return {
      ImportDeclaration(node) {
        if (node.source.value !== '@angular/common/http') {
          return;
        }

        for (const specifier of node.specifiers) {
          if (
            specifier.type === 'ImportNamespaceSpecifier' ||
            (specifier.type === 'ImportSpecifier' && specifier.imported.name === 'HttpClient')
          ) {
            context.report({
              node: specifier,
              messageId: 'forbidden',
            });
          }
        }
      },
    };
  },
};
