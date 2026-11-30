import { test } from 'node:test';
import assert from 'node:assert/strict';

import { validateStructure } from '../validate-structure.mjs';

const feature = 'src/app/features/code-review';
const page = 'src/app/pages/review';
const shared = 'src/app/shared/ui/button';

function expectValid(files) {
  assert.deepEqual(validateStructure(files), []);
}

function expectInvalid(files, code) {
  const errors = validateStructure(files);

  assert.ok(
    errors.some((error) => error.code === code),
    `Expected ${code}, received: ${JSON.stringify(errors)}`,
  );
}

test('Project structure rules', async (t) => {
  await t.test('Allows Angular root files', () => {
    expectValid(['src/index.html', 'src/styles.scss', 'src/app/app.html', 'src/app/app.scss']);
  });

  await t.test('Allows feature component files', () => {
    expectValid([
      `${feature}/ui/review.component.ts`,
      `${feature}/ui/review.component.html`,
      `${feature}/ui/review.component.scss`,
    ]);
  });

  await t.test('Allows page component files', () => {
    expectValid([`${page}/ui/review.component.ts`, `${page}/ui/review.component.html`]);
  });

  await t.test('Allows shared component files', () => {
    expectValid([
      `${shared}/button.component.ts`,
      `${shared}/button.component.html`,
      `${shared}/button.component.scss`,
    ]);
  });

  await t.test('Allows nested component directories', () => {
    expectValid([
      `${feature}/ui/form/review-form.component.ts`,
      `${feature}/ui/form/review-form.component.html`,
      `${feature}/ui/form/review-form.component.scss`,
    ]);
  });

  await t.test('Forbids templates outside ui', () => {
    expectInvalid(
      [`${feature}/model/review.component.ts`, `${feature}/model/review.component.html`],
      'INVALID_SEGMENT',
    );
  });

  await t.test('Forbids styles outside ui', () => {
    expectInvalid(
      [`${feature}/api/review.component.ts`, `${feature}/api/review.component.scss`],
      'INVALID_SEGMENT',
    );
  });

  await t.test('Forbids missing component suffix', () => {
    expectInvalid([`${feature}/ui/review.html`], 'INVALID_FILENAME');
  });

  await t.test('Forbids PascalCase template names', () => {
    expectInvalid([`${feature}/ui/ReviewForm.component.html`], 'INVALID_FILENAME');
  });

  await t.test('Forbids templates without components', () => {
    expectInvalid([`${feature}/ui/review.component.html`], 'MISSING_COMPONENT');
  });

  await t.test('Forbids styles without components', () => {
    expectInvalid([`${feature}/ui/review.component.scss`], 'MISSING_COMPONENT');
  });

  await t.test('Supports Windows paths', () => {
    expectValid([
      `${feature}/ui/review.component.ts`.replace(/\//g, '\\'),
      `${feature}/ui/review.component.html`.replace(/\//g, '\\'),
    ]);
  });

  await t.test('Ignores unrelated file extensions', () => {
    expectValid([
      'src/main.ts',
      `${feature}/model/review.types.ts`,
      `${feature}/index.ts`,
      'src/assets/logo.svg',
    ]);
  });
});
