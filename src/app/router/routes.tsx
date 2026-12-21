import { NotFoundPage } from '@pages/not-found';
import type { RouteObject } from 'react-router';
import { LoginPage } from '@pages/login';
import { AuthGuard } from './auth-guard';
import { HomePage } from '@pages/home-page';
import { GuestGuard } from './guest-guard';
export const routes: RouteObject[] = [
  {
    element: <AuthGuard />,
    children: [{ path: '/', element: <HomePage /> }],
  },
  {
    element: <GuestGuard />,
    children: [
      {
        path: '/login',
        element: <LoginPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];
