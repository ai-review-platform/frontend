import '@testing-library/jest-dom/vitest';
import { cleanup, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { bootstrapPage } from '@shared/lib/test-utils';

afterEach(cleanup);

it('отображает страницу 404 для неизвестного маршрута', async () => {
  await bootstrapPage('/unknown');

  expect(
    screen.getByRole('heading', {
      name: '404 — Страница не найдена',
    }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole('link', {
      name: 'Вернуться на главную',
    }),
  ).toHaveAttribute('href', '/');
});
