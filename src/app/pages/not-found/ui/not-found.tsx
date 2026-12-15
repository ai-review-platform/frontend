import { Blankslate, Stack } from '@primer/react/experimental';
import { SearchIcon } from '@primer/octicons-react';
import { useTranslation } from 'react-i18next';

export const NotFoundPage = () => {
  const { t } = useTranslation();
  return (
    <Stack
      direction="vertical"

      justify="center"
      padding="spacious"
      style={{
        minHeight: '100dvh',
        backgroundColor: 'var(--bgColor-default)',
        color: 'var(--fgColor-default)',
        boxSizing: 'border-box',
      }}
    >
      <Blankslate>
        <Blankslate.Visual>
          <SearchIcon size={48} />
        </Blankslate.Visual>

        <Blankslate.Heading>{t('notFound.heading')}</Blankslate.Heading>

        <Blankslate.Description>{t('notFound.description')}</Blankslate.Description>

        <Blankslate.PrimaryAction href="/">{t('notFound.returnHome')}</Blankslate.PrimaryAction>
      </Blankslate>
    </Stack>
  );
};
