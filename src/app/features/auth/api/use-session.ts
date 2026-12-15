import { useQuery } from '@tanstack/react-query';

export const useSession = () => {
  return useQuery({
    queryKey: ['auth', 'session'],
    queryFn: async (): Promise<unknown> => {
      const response = await fetch('/api/auth/session', { credentials: 'include' });
      if (!response.ok) {
        throw new Error(`Session request failed: ${String(response.status)}`);
      }
      return response.json() as Promise<unknown>;
    },
  });
};
