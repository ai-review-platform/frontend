import { Suspense, useState, type PropsWithChildren } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '@shared/config/i18n';
import '@primer/primitives/dist/css/functional/themes/light.css';
import '@primer/primitives/dist/css/functional/themes/dark.css';
import '@primer/primitives/dist/css/base/motion/motion.css';
import { BaseStyles } from '@primer/react';
import { ThemeProvider } from '@primer/react/next';
import { NotificationProvider } from './notification-provider';
export const AppProviders = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider colorMode="light">
        <BaseStyles>
          <NotificationProvider>
            <QueryClientProvider client={queryClient}>
              <Suspense fallback={<div role="status" aria-busy="true" />}>{children}</Suspense>
            </QueryClientProvider>
          </NotificationProvider>
        </BaseStyles>
      </ThemeProvider>
    </I18nextProvider>
  );
};
