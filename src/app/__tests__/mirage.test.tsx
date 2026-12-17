import { createServer } from 'miragejs';
import { expect, it } from 'vitest';

it('получает текущую сессию пользователя', async () => {
  const server = createServer({
    environment: 'test',

    routes() {
      this.namespace = 'api';

      this.get('/auth/session', () => {
        return {
          id: 1,
          name: 'Ivan',
        };
      });
    },
  });

  try {
    const response = await fetch('/api/auth/session', {
      credentials: 'include',
    });

    const data: unknown = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual({
      id: 1,
      name: 'Ivan',
    });
  } finally {
    server.shutdown();
  }
});
