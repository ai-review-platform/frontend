import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useQueryClient } from '@tanstack/react-query';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { i18n } from '@shared/config/i18n';
import { App } from '../app';
import { AppProviders } from '../providers/app-providers';

vi.mock('@shared/config/i18n', async () => {
  const { createInstance } = await import('i18next');
  return { i18n: createInstance() };
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function loadTranslation(language: 'ru' | 'en'): Record<string, unknown> {
  const file = resolve('public', 'i18n', `${language}.json`);
  const translation: unknown = JSON.parse(readFileSync(file, 'utf8'));
  if (!isRecord(translation)) {
    throw new Error(`Invalid translation file: ${language}`);
  }
  return translation;
}

beforeAll(async () => {
  await i18n.init({
    resources: {
      ru: { translation: loadTranslation('ru') },
      en: { translation: loadTranslation('en') },
    },
    lng: 'ru',
    fallbackLng: 'en',
    initAsync: false,
  });
});

async function renderApp() {
  await i18n.changeLanguage('ru');
  return render(
    <AppProviders>
      <App />
    </AppProviders>,
  );
}

afterEach(cleanup);

it('preserves cached data across renders and isolates separate app roots', () => {
  const first = renderHook(() => useQueryClient(), { wrapper: AppProviders });
  first.result.current.setQueryData(['session'], 'active');
  first.rerender();
  expect(first.result.current.getQueryData(['session'])).toBe('active');

  const second = renderHook(() => useQueryClient(), { wrapper: AppProviders });
  expect(second.result.current.getQueryData(['session'])).toBeUndefined();
});

describe('App', () => {
  it('renders the Russian title by default', async () => {
    await renderApp();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'ИИ-ассистент для ревью кода',
    );
  });

  it('switches between Russian and English', async () => {
    await renderApp();
    fireEvent.click(screen.getByRole('button', { name: 'Английский' }));
    expect(await screen.findByRole('heading', { name: 'AI Code Review Assistant' })).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: 'Russian' }));
    expect(
      await screen.findByRole('heading', { name: 'ИИ-ассистент для ревью кода' }),
    ).toBeDefined();
  });
});
