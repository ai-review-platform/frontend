import { useEffect, useState } from 'react';
import { ru, en } from './translations';

export function App() {
  const [language, setLanguage] = useState<'ru' | 'en'>('ru');
  const translations = language === 'ru' ? ru : en;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <h1>{translations.app.title}</h1>
      <button
        type="button"
        onClick={() => {
          setLanguage('ru');
        }}
      >
        {translations.language.russian}
      </button>
      <button
        type="button"
        onClick={() => {
          setLanguage('en');
        }}
      >
        {translations.language.english}
      </button>
    </>
  );
}
