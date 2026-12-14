import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { validateStructure } from './validate-structure.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const src = path.join(root, 'src');

async function collectFiles(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  const files = [];

  for (const entry of entries) {
    const target = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'coverage') {
        continue;
      }
      files.push(...(await collectFiles(target)));
    } else if (entry.isFile()) {
      files.push(target);
    }
  }

  return files;
}

const files = await collectFiles(src);

const relativeFiles = files.map((file) => path.relative(root, file));

const errors = validateStructure(relativeFiles);

if (errors.length > 0) {
  console.error('\nProject structure violations:\n');

  for (const { file, code, message } of errors) {
    console.error(`  ${file}`);
    console.error(`    [${code}] ${message}\n`);
  }

  console.error(`Found ${errors.length} violation(s).`);

  process.exitCode = 1;
} else {
  console.log('Project structure is valid.');
}
