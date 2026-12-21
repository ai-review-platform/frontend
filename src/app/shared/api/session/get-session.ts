import { httpClient } from '@shared/api/http-client';
interface Session {
  userId: string;
}
export const getSession = () => {
  return httpClient.get<Session>('/auth/session');
};
