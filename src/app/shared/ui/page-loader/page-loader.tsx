import { Spinner, Stack } from '@primer/react';

export const PageLoader = () => {
  return (
    <Stack
      align="center"
      justify="center"
      style={{
        minHeight: '100dvh',
        backgroundColor: 'var(--bgColor-default)',
      }}
    >
      <Spinner size="large" delay={200} />
    </Stack>
  );
};
