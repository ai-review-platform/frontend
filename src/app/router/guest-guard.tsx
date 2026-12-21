import { PageLoader } from '@shared/ui/page-loader';
import { useSession } from '@shared/model/session';
import { HttpError } from '@shared/api/http-client';
import { Navigate, Outlet } from 'react-router';
export const GuestGuard = () => {
  const { isPending, error } = useSession();

  if (isPending) {
    return <PageLoader />;
  }

  if (error instanceof HttpError && error.status === 401) {
    return <Outlet />;
  }

  if (error) {
    throw error;
  }

  return <Navigate to="/" replace />;
};
