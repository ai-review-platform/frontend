const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { ESLint } = require('eslint');

const root = path.resolve(__dirname, '../../..');
const app = path.join(root, 'src/app');

const fixtures = {
  feature: 'features/architecture-test',
  secondFeature: 'features/architecture-test-second',
  shared: 'shared/lib/architecture-test',
  page: 'pages/architecture-test',
};

const createdDirectories = [];

async function writeFile(relativePath, content) {
  const filePath = path.join(app, relativePath);

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf8');

  return filePath;
}

async function lint(relativePath) {
  const eslint = new ESLint({
    cwd: root,
    overrideConfigFile: path.join(root, 'eslint.config.js'),
  });

  const results = await eslint.lintFiles([path.join(app, relativePath)]);

  assert.equal(results.length, 1);

  return results.flatMap((result) => result.messages);
}

async function expectValid(relativePath) {
  const messages = await lint(relativePath);

  assert.deepEqual(messages, []);
}

async function expectInvalid(relativePath, ruleId, message) {
  const messages = await lint(relativePath);

  assert.ok(
    messages.some(
      (error) => error.ruleId === ruleId && (!message || error.message.includes(message)),
    ),
    `Expected ${ruleId}, received: ${JSON.stringify(messages)}`,
  );
}

after(async () => {
  for (const directory of createdDirectories) {
    await fs.rm(directory, {
      recursive: true,
      force: true,
    });
  }
});

test('Architecture rules', async (t) => {
  // Create isolated test modules
  for (const directory of Object.values(fixtures)) {
    const target = path.join(app, directory);

    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.mkdir(target);

    createdDirectories.push(target);
  }

  await writeFile(`${fixtures.shared}/value.constants.ts`, 'export const SHARED_VALUE = 10;');

  await writeFile(
    `${fixtures.shared}/index.ts`,
    "export { SHARED_VALUE } from './value.constants';",
  );

  await writeFile(
    `${fixtures.feature}/model/value.constants.ts`,
    'export const FEATURE_VALUE = 20;',
  );

  await writeFile(
    `${fixtures.feature}/index.ts`,
    "export { FEATURE_VALUE } from './model/value.constants';",
  );

  await writeFile(`${fixtures.secondFeature}/index.ts`, 'export const SECOND_VALUE = 30;');

  await writeFile(`${fixtures.page}/index.ts`, 'export const PAGE_VALUE = 40;');

  // ==========================================
  // Architecture boundaries
  // ==========================================

  await t.test('Allows feature to import shared', async () => {
    const file = `${fixtures.feature}/model/valid.constants.ts`;

    await writeFile(
      file,
      `
      import { SHARED_VALUE } from '@shared/lib/architecture-test';
      export const VALUE = SHARED_VALUE;
      `,
    );

    await expectValid(file);
  });

  await t.test('Allows page to import feature', async () => {
    const file = `${fixtures.page}/model/valid.constants.ts`;

    await writeFile(
      file,
      `
      import { FEATURE_VALUE } from '@features/architecture-test';
      export const VALUE = FEATURE_VALUE;
      `,
    );

    await expectValid(file);
  });

  await t.test('Forbids shared to import feature', async () => {
    const file = `${fixtures.shared}/invalid.constants.ts`;

    await writeFile(
      file,
      `
      import { FEATURE_VALUE } from '@features/architecture-test';
      export const VALUE = FEATURE_VALUE;
      `,
    );

    await expectInvalid(file, 'boundaries/dependencies');
  });

  await t.test('Forbids feature to import page', async () => {
    const file = `${fixtures.feature}/model/invalid-page.constants.ts`;

    await writeFile(
      file,
      `
      import { PAGE_VALUE } from '@pages/architecture-test';
      export const VALUE = PAGE_VALUE;
      `,
    );

    await expectInvalid(file, 'boundaries/dependencies');
  });

  await t.test('Forbids cross-feature imports', async () => {
    const file = `${fixtures.feature}/model/cross-feature.constants.ts`;

    await writeFile(
      file,
      `
      import { SECOND_VALUE } from '@features/architecture-test-second';
      export const VALUE = SECOND_VALUE;
      `,
    );

    await expectInvalid(file, 'boundaries/dependencies');
  });

  // ==========================================
  // Public API and imports
  // ==========================================

  await t.test('Forbids bypassing Public API', async () => {
    const file = `${fixtures.feature}/model/deep-import.constants.ts`;

    await writeFile(
      file,
      `
      import { SHARED_VALUE } from '@shared/lib/architecture-test/value.constants';
      export const VALUE = SHARED_VALUE;
      `,
    );

    await expectInvalid(
      file,
      'boundaries/dependencies',
      'Import modules through their public index.ts',
    );
  });

  await t.test('Forbids cross-slice relative imports', async () => {
    const file = `${fixtures.feature}/model/relative-import.constants.ts`;

    await writeFile(
      file,
      `
      import { SHARED_VALUE } from '../../../shared/lib/architecture-test';
      export const VALUE = SHARED_VALUE;
      `,
    );

    await expectInvalid(
      file,
      'boundaries/dependencies',
      'Use path aliases for cross-slice imports',
    );
  });

  await t.test('Allows internal relative imports', async () => {
    const file = `${fixtures.feature}/model/internal-relative.constants.ts`;

    await writeFile(
      file,
      `
      import { FEATURE_VALUE } from './value.constants';
      export const VALUE = FEATURE_VALUE;
      `,
    );

    await expectValid(file);
  });

  await t.test('Forbids internal aliases', async () => {
    const file = `${fixtures.feature}/model/internal-alias.constants.ts`;

    await writeFile(
      file,
      `
      import { FEATURE_VALUE } from '@features/architecture-test/model/value.constants';
      export const VALUE = FEATURE_VALUE;
      `,
    );

    await expectInvalid(
      file,
      'boundaries/dependencies',
      'Use relative imports within the same slice',
    );
  });

  await t.test('Forbids importing own Public API', async () => {
    const file = `${fixtures.feature}/model/own-public-api.constants.ts`;

    await writeFile(
      file,
      `
      import { FEATURE_VALUE } from '../index';
      export const VALUE = FEATURE_VALUE;
      `,
    );

    await expectInvalid(file, 'boundaries/dependencies', 'Do not import your own slice Public API');
  });

  await t.test('Forbids circular dependencies', async () => {
    const first = `${fixtures.feature}/model/first.util.ts`;
    const second = `${fixtures.feature}/model/second.util.ts`;

    await writeFile(
      first,
      `
      import { getSecondValue } from './second.util';

      export function getFirstValue(): number {
        return getSecondValue();
      }
      `,
    );

    await writeFile(
      second,
      `
      import { getFirstValue } from './first.util';

      export function getSecondValue(): number {
        return getFirstValue();
      }
      `,
    );

    await expectInvalid(first, 'import-x/no-cycle');
    await expectInvalid(second, 'import-x/no-cycle');
  });

  await t.test('Forbids wildcard exports', async () => {
    const file = `${fixtures.feature}/model/wildcard.types.ts`;

    await writeFile(file, "export * from './value.constants';");

    await expectInvalid(file, 'no-restricted-syntax');
  });

  // ==========================================
  // Naming conventions
  // ==========================================

  await t.test('Allows camelCase variables', async () => {
    const file = `${fixtures.feature}/model/valid-naming.constants.ts`;

    await writeFile(file, 'export const reviewCount = 10;');

    await expectValid(file);
  });

  await t.test('Forbids PascalCase variables', async () => {
    const file = `${fixtures.feature}/model/invalid-naming.constants.ts`;

    await writeFile(file, 'export const ReviewCount = 10;');

    await expectInvalid(file, '@typescript-eslint/naming-convention');
  });

  await t.test('Allows PascalCase types', async () => {
    const file = `${fixtures.feature}/model/valid.types.ts`;

    await writeFile(file, 'export type ReviewStatus = string;');

    await expectValid(file);
  });

  await t.test('Forbids camelCase types', async () => {
    const file = `${fixtures.feature}/model/invalid.types.ts`;

    await writeFile(file, 'export type reviewStatus = string;');

    await expectInvalid(file, '@typescript-eslint/naming-convention');
  });

  await t.test('Forbids uppercase file names', async () => {
    const file = `${fixtures.feature}/model/InvalidFile.constants.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectInvalid(file, 'check-file/filename-naming-convention');
  });

  await t.test('Forbids invalid folder names', async () => {
    const file = `${fixtures.feature}/model/InvalidFolder/value.constants.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectInvalid(file, 'check-file/folder-naming-convention');
  });

  await t.test('Allows observable naming', async () => {
    const file = `${fixtures.feature}/model/observable.store.ts`;

    await writeFile(file, "import { of } from 'rxjs'; export const reviews$ = of(10);");

    await expectValid(file);
  });

  // ==========================================
  // Project structure
  // ==========================================

  await t.test('Forbids unknown segments', async () => {
    const file = `${fixtures.feature}/helpers/value.util.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectInvalid(file, 'project/project-structure', 'Invalid architecture segment');
  });

  await t.test('Forbids files without approved suffix', async () => {
    const file = `${fixtures.feature}/model/value.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectInvalid(
      file,
      'project/project-structure',
      'File must have an approved architecture suffix',
    );
  });

  await t.test('Allows approved file suffix', async () => {
    const file = `${fixtures.feature}/model/limit.constants.ts`;

    await writeFile(file, 'export const LIMIT = 10;');

    await expectValid(file);
  });

  await t.test('Forbids files outside architecture segments', async () => {
    const file = `${fixtures.feature}/value.constants.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectInvalid(
      file,
      'project/project-structure',
      'File does not follow the project architecture',
    );
  });

  // ==========================================
  // Test isolation
  // ==========================================

  await t.test('Forbids tests outside __tests__', async () => {
    const file = `${fixtures.feature}/model/value.spec.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectInvalid(
      file,
      'project/project-structure',
      'Test files must be located in __tests__',
    );
  });

  await t.test('Allows tests inside __tests__', async () => {
    const file = `${fixtures.feature}/__tests__/value.spec.ts`;

    await writeFile(file, 'export const VALUE = 10;');

    await expectValid(file);
  });

  await t.test('Forbids production imports of test code', async () => {
    await writeFile(`${fixtures.feature}/__tests__/value.mock.ts`, 'export const MOCK_VALUE = 10;');

    const file = `${fixtures.feature}/model/mock-import.constants.ts`;

    await writeFile(
      file,
      `
      import { MOCK_VALUE } from '../__tests__/value.mock';
      export const VALUE = MOCK_VALUE;
      `,
    );

    await expectInvalid(
      file,
      'boundaries/dependencies',
      'Production code must not import test files',
    );
  });

  await t.test('Allows tests to import production code', async () => {
    const file = `${fixtures.feature}/__tests__/production.spec.ts`;

    await writeFile(
      file,
      `
      import { FEATURE_VALUE } from '../model/value.constants';
      export const VALUE = FEATURE_VALUE;
      `,
    );

    await expectValid(file);
  });

  // ==========================================
  // HTTP client isolation
  // ==========================================

  await t.test('Forbids HttpClient outside api', async () => {
    const file = `${fixtures.feature}/model/http.service.ts`;

    await writeFile(
      file,
      `
      import type { HttpClient } from '@angular/common/http';
      export type Client = HttpClient;
      `,
    );

    await expectInvalid(file, 'project/http-client-location');
  });

  await t.test('Allows HttpClient inside api', async () => {
    const file = `${fixtures.feature}/api/http.api.ts`;

    await writeFile(
      file,
      `
      import type { HttpClient } from '@angular/common/http';
      export type Client = HttpClient;
      `,
    );

    await expectValid(file);
  });

  await t.test('Allows HttpClient in shared api', async () => {
    const file = 'shared/api/architecture-test/http.api.ts';
    const directory = path.join(app, 'shared/api/architecture-test');

    await fs.mkdir(path.dirname(directory), { recursive: true });
    await fs.mkdir(directory);

    createdDirectories.push(directory);

    await writeFile(
      file,
      `
      import type { HttpClient } from '@angular/common/http';
      export type Client = HttpClient;
      `,
    );

    await expectValid(file);
  });
});
