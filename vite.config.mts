import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': fileURLToPath(new URL('./src/app/', import.meta.url)),
      '@pages': fileURLToPath(new URL('./src/app/pages/', import.meta.url)),
      '@features': fileURLToPath(new URL('./src/app/features/', import.meta.url)),
      '@shared': fileURLToPath(new URL('./src/app/shared/', import.meta.url)),
      '@locale': fileURLToPath(new URL('./src/locale/', import.meta.url)),
    },
  },
  root: 'src',
  publicDir: '../public',
  cacheDir: '../node_modules/.vite',
  build: { outDir: '../dist', emptyOutDir: true },
  server: {
    port: 4200,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    server: { deps: { inline: ['@primer/react'] } },
    include: ['**/*.test.tsx'],
    coverage: { reportsDirectory: '../coverage' },
  },
});
