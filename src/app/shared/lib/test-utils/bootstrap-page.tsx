import { render } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { routes } from '@app/router/routes';
import { AppProviders } from '@app/providers/app-providers';
import { i18n } from '@shared/config/i18n';
interface BootstrapPageOptions {
  language?: 'ru' | 'en';
}
export const bootstrapPage = async (
  url: string,
  { language = 'ru' }: BootstrapPageOptions = {},
) => {
  await i18n.changeLanguage(language);

  const router = createMemoryRouter(routes, {
    initialEntries: [url],
  });
  render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  );

  return { router };
};
