import { expect, test } from '@playwright/test';

test.describe('Language switching', () => {
  test('should display Russian by default', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('ИИ-ассистент для ревью кода');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });

  test('should switch between Russian and English', async ({ page }) => {
    await page.goto('/');

    const heading = page.getByRole('heading', { level: 1 });

    await expect(heading).toHaveText('ИИ-ассистент для ревью кода');

    await page.getByRole('button', { name: 'Английский' }).click();

    await expect(heading).toHaveText('AI Code Review Assistant');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('button', { name: 'Russian' }).click();

    await expect(heading).toHaveText('ИИ-ассистент для ревью кода');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });
});
