import { Navigate, Outlet } from 'react-router';
import { useSession } from '@shared/model/session';
import { HttpError } from '@shared/api/http-client';
import { PageLoader } from '@shared/ui/page-loader';
export const AuthGuard = () => {
  const { isPending, error } = useSession();

  if (isPending) {
    return <PageLoader />;
  }

  if (error instanceof HttpError && error.status === 401) {
    return <Navigate to="/login" replace />;
  }

  if (error) {
    throw error;
  }

  return <Outlet />;
};
