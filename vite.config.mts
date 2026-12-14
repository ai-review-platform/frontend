import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: 'src',
  publicDir: false,
  cacheDir: '../node_modules/.vite',
  build: { outDir: '../dist', emptyOutDir: true },
  server: { port: 4200 },
  test: {
    environment: 'jsdom',
    include: ['**/*.test.tsx'],
    coverage: { reportsDirectory: '../coverage' },
  },
});
