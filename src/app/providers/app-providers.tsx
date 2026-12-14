import { Suspense, type PropsWithChildren } from 'react';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '@shared/config/i18n';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <I18nextProvider i18n={i18n}>
      <Suspense fallback={<div role="status" aria-busy="true" />}>{children}</Suspense>
    </I18nextProvider>
  );
}
