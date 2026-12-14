import { createInstance } from 'i18next';
import HttpBackend from 'i18next-http-backend';

export const i18n = createInstance();

void i18n.use(HttpBackend).init({
  lng: 'ru',
  fallbackLng: 'en',
  supportedLngs: ['ru', 'en'],
  backend: { loadPath: '/i18n/{{lng}}.json' },
  interpolation: { escapeValue: false },
});
