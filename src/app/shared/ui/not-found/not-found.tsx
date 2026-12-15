import { Blankslate, Stack } from '@primer/react/experimental';
import { SearchIcon } from '@primer/octicons-react';

export const NotFoundPage = () => {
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

        <Blankslate.Heading>404 — Страница не найдена</Blankslate.Heading>

        <Blankslate.Description>
          Возможно, страница была удалена или перемещена.
        </Blankslate.Description>

        <Blankslate.PrimaryAction href="/">Вернуться на главную</Blankslate.PrimaryAction>
      </Blankslate>
    </Stack>
  );
};
