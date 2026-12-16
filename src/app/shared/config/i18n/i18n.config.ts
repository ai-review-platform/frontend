import { createInstance } from 'i18next';

import ru from '@locale/ru.json';
import en from '@locale/en.json';
export const i18n = createInstance();

void i18n.init({
  lng: 'ru',
  fallbackLng: 'en',
  supportedLngs: ['ru', 'en'],
  resources: {
    ru: { translation: ru },
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
});
