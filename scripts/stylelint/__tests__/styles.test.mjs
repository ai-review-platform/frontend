import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import stylelint from 'stylelint';

const configFile = path.resolve('stylelint.config.mjs');

async function lint(code) {
  const result = await stylelint.lint({
    code,
    codeFilename: path.resolve('src/stylelint-test.scss'),
    configFile,
  });

  return result.results.flatMap((result) => result.warnings);
}

async function expectValid(code) {
  const warnings = await lint(code);

  assert.deepEqual(warnings, []);
}

async function expectInvalid(code, rule) {
  const warnings = await lint(code);

  assert.ok(
    warnings.some((warning) => warning.rule === rule),
    `Expected ${rule}, received: ${JSON.stringify(warnings)}`,
  );
}

test('Stylelint rules', async (t) => {
  await t.test('Allows kebab-case class names', async () => {
    await expectValid('.review-card { color: red; }');
  });

  await t.test('Forbids camelCase class names', async () => {
    await expectInvalid('.reviewCard { color: red; }', 'selector-class-pattern');
  });

  await t.test('Allows kebab-case SCSS variables', async () => {
    await expectValid('$primary-color: red;');
  });

  await t.test('Forbids camelCase SCSS variables', async () => {
    await expectInvalid('$primaryColor: red;', 'scss/dollar-variable-pattern');
  });

  await t.test('Forbids important declarations', async () => {
    await expectInvalid('.card { color: red !important; }', 'declaration-no-important');
  });

  await t.test('Forbids ID selectors', async () => {
    await expectInvalid('#card { color: red; }', 'selector-max-id');
  });

  await t.test('Forbids duplicate properties', async () => {
    await expectInvalid(
      '.card { color: red; color: blue; }',
      'declaration-block-no-duplicate-properties',
    );
  });

  await t.test('Forbids duplicate selectors', async () => {
    await expectInvalid('.card { color: red; } .card { color: blue; }', 'no-duplicate-selectors');
  });

  await t.test('Forbids empty blocks', async () => {
    await expectInvalid('.card {}', 'block-no-empty');
  });

  await t.test('Allows empty stylesheets', async () => {
    await expectValid('');
  });

  await t.test('Forbids unknown pseudo elements', async () => {
    await expectInvalid('::ng-deep .card { color: red; }', 'selector-pseudo-element-no-unknown');
  });

  await t.test('Forbids excessive nesting', async () => {
    await expectInvalid(
      `
      .first {
        .second {
          .third {
            .fourth {
              .fifth {
                color: red;
              }
            }
          }
        }
      }
      `,
      'max-nesting-depth',
    );
  });
});
