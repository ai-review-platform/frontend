const path = require('node:path');

const SEGMENTS = new Set(['ui', 'api', 'model', 'lib', 'config', '__tests__']);

const ROOT_FILES = new Set(['src/main.tsx', 'src/app/app.tsx']);

const FILE_SUFFIX =
  /(?:\.|-)(component|service|api|store|types|dto|mapper|util|validator|guard|interceptor|directive|pipe|constants|config|test|mock|fixture)\.tsx?$/;
/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      invalidSegment: 'Invalid architecture segment: "{{segment}}".',
      invalidSuffix: 'File must have an approved architecture suffix.',
      invalidTestLocation: 'Test files must be located in __tests__.',
      invalidStructure: 'File does not follow the project architecture.',
    },
  },

  create(context) {
    return {
      Program(node) {
        const filename = path.relative(context.cwd, context.physicalFilename).replace(/\\/g, '/');

        if (ROOT_FILES.has(filename)) return;
        if (filename.endsWith('.d.ts')) return;

        const parts = filename.split('/');
        const basename = path.posix.basename(filename);
        const isTest = /\.test\.tsx?$/.test(basename);
        const isTestDirectory = parts.includes('__tests__');

        const report = (messageId, data) => {
          context.report({ node, messageId, data });
        };

        if (isTest && !isTestDirectory) {
          report('invalidTestLocation');
        }

        if (filename.startsWith('src/app/__tests__/')) {
          if (!FILE_SUFFIX.test(basename)) {
            report('invalidSuffix');
          }

          return;
        }

        const layer = parts[2];

        if (layer === 'providers' && parts.length === 4 && basename.endsWith('-providers.tsx')) {
          return;
        }

        if (layer === 'features' || layer === 'pages') {
          const segment = parts[4];

          if (parts.length === 5 && basename === 'index.ts') {
            return;
          }

          if (parts.length < 6) {
            report('invalidStructure');
            return;
          }

          if (!SEGMENTS.has(segment)) {
            report('invalidSegment', { segment });
          }
        } else if (layer === 'shared') {
          const segment = parts[3];

          if (!SEGMENTS.has(segment)) {
            report('invalidSegment', { segment });
          }

          if (parts.length < 6) {
            report('invalidStructure');
          }
        } else {
          report('invalidStructure');
          return;
        }

        if (basename !== 'index.ts' && !FILE_SUFFIX.test(basename)) {
          report('invalidSuffix');
        }
      },
    };
  },
};
