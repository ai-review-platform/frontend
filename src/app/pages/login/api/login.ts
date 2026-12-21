import { httpClient } from '@shared/api/http-client';

interface LoginPayload {
  email: string;
  password: string;
}

export const login = (payload: LoginPayload) => {
  return httpClient.post<undefined>('/auth/login', payload);
};
