import { useAuth } from '@/providers/authProvider';
import { Navigate, Outlet } from 'react-router-dom';
import { CircularProgress } from '@mui/material';
import { ROUTES } from '@/providers/router-provider/routes';

export const ProtectedRoute = () => {
  const { session, loading } = useAuth();

  if (loading) return <CircularProgress size={28} aria-label="Loading..." />;

  if (!session) return <Navigate to={ROUTES.LOGIN} replace />;

  return <Outlet />;
};
