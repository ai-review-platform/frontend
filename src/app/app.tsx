import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '@shared/config/i18n';

export function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? 'ru';
  }, [i18n.resolvedLanguage]);

  return (
    <>
      <h1>{t('app.title')}</h1>
      <button
        type="button"
        onClick={() => {
          void i18n.changeLanguage('ru');
        }}
      >
        {t('language.russian')}
      </button>
      <button
        type="button"
        onClick={() => {
          void i18n.changeLanguage('en');
        }}
      >
        {t('language.english')}
      </button>
    </>
  );
}
