import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

export const i18nProviders = provideTranslateService({
  loader: provideTranslateHttpLoader({
    prefix: './i18n/',
    suffix: '.json',
    failOnError: true,
  }),
  fallbackLang: 'en',
  lang: 'ru',
});
