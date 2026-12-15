import { NotFoundPage } from '@pages/not-found';
import type { RouteObject } from 'react-router';

export const routes: RouteObject[] = [
  {
    path: '*',
    element: <NotFoundPage />,
  },
];
