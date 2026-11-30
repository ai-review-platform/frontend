const ROOT_FILES = new Set([
  'src/index.html',
  'src/styles.scss',
  'src/app/app.html',
  'src/app/app.scss',
]);

const COMPONENT_FILE_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*\.component\.(html|scss|css)$/;

function isUiSegment(parts) {
  const layer = parts[2];

  if (layer === 'pages' || layer === 'features') {
    return parts.length >= 6 && parts[4] === 'ui';
  }

  if (layer === 'shared') {
    return parts.length >= 6 && parts[3] === 'ui';
  }

  return false;
}

export function validateStructure(files) {
  const normalizedFiles = files.map((file) => file.replace(/\\/g, '/'));

  const knownFiles = new Set(normalizedFiles);
  const errors = [];

  for (const file of normalizedFiles) {
    if (!/\.(html|scss|css)$/.test(file)) {
      continue;
    }

    if (ROOT_FILES.has(file)) {
      continue;
    }

    const parts = file.split('/');
    const basename = parts.at(-1);

    if (!COMPONENT_FILE_PATTERN.test(basename)) {
      errors.push({
        file,
        code: 'INVALID_FILENAME',
        message: 'Expected kebab-case component filename.',
      });

      continue;
    }

    if (!isUiSegment(parts)) {
      errors.push({
        file,
        code: 'INVALID_SEGMENT',
        message: 'Component templates and styles must be located in ui.',
      });
    }

    const componentFile = file.replace(/\.(html|scss|css)$/, '.ts');

    if (!knownFiles.has(componentFile)) {
      errors.push({
        file,
        code: 'MISSING_COMPONENT',
        message: 'Corresponding TypeScript component was not found.',
      });
    }
  }

  return errors;
}
