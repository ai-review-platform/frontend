import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { CodeIcon } from '@primer/octicons-react';
import styles from './auth-layout.module.css';

export const AuthLayout = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation();

  return (
    <div className={styles['layout']}>
      <header className={styles['header']}>
        <CodeIcon size={28} />
        <span>{t('app.title')}</span>
      </header>

      <main className={styles['main']}>
        <div className={styles['content']}>{children}</div>
      </main>
    </div>
  );
};
