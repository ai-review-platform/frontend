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
  assert.ok(validateStructure(files).some((error) => error.code === code));
}

test('React project structure rules', async (t) => {
  await t.test('Allows Vite root files', () => {
    expectValid(['src/index.html', 'src/styles.css']);
  });

  await t.test('Allows styles next to feature TSX', () => {
    expectValid([`${feature}/ui/review.component.tsx`, `${feature}/ui/review.component.css`]);
  });

  await t.test('Allows styles next to page TSX', () => {
    expectValid([`${page}/ui/review.component.tsx`, `${page}/ui/review.component.css`]);
  });

  await t.test('Allows styles next to shared TSX', () => {
    expectValid([`${shared}/button.component.tsx`, `${shared}/button.component.css`]);
  });

  await t.test('Forbids component styles outside ui', () => {
    expectInvalid([`${feature}/model/review.component.css`], 'INVALID_SEGMENT');
  });

  await t.test('Forbids invalid CSS filenames', () => {
    expectInvalid([`${feature}/ui/ReviewForm.css`], 'INVALID_FILENAME');
  });

  await t.test('Requires a TSX component for component CSS', () => {
    expectInvalid([`${feature}/ui/review.component.css`], 'MISSING_COMPONENT');
  });

  await t.test('Supports Windows paths', () => {
    expectValid([
      `${feature}/ui/review.component.tsx`.replace(/\//g, '\\'),
      `${feature}/ui/review.component.css`.replace(/\//g, '\\'),
    ]);
  });

  await t.test('Ignores unrelated file extensions', () => {
    expectValid(['src/main.tsx', `${feature}/model/review.types.ts`, 'src/assets/logo.svg']);
  });
});
