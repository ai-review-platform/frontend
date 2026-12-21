import { useQuery } from '@tanstack/react-query';
import { getSession } from '@shared/api/session';
import { HttpError } from '@shared/api/http-client';
export const SESSION_QUERY_KEY = ['auth', 'session'] as const;
export const useSession = () => {
  return useQuery({
    queryKey: SESSION_QUERY_KEY,
    queryFn: getSession,
    retry: (failureCount, error) => {
      if (error instanceof HttpError && error.status === 401) {
        return false;
      }

      return failureCount < 2;
    },
  });
};
