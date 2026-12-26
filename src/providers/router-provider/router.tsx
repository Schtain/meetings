import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PagePlaceholder } from '@/components/PagePlaceholder';
import { ROUTES } from './routes';
import App from '@/App';
import { ExplorePage } from '@/pages/ExplorePage/ExplorePage';
import { LoginPage } from '@/pages/LoginPage/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage/RegisterPage';
import { ProtectedRoute } from '@/providers/router-provider/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.EXPLORE} replace />,
      },
      {
        path: ROUTES.EXPLORE,
        element: <ExplorePage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          { path: ROUTES.MY_ACTIVITIES, element: <PagePlaceholder /> },
          { path: ROUTES.NOTIFICATIONS, element: <PagePlaceholder /> },
          { path: ROUTES.PROFILE, element: <PagePlaceholder /> },
        ],
      },
      {
        path: '*',
        element: <PagePlaceholder />,
      },
    ],
  },
  { path: ROUTES.LOGIN, element: <LoginPage /> },
  { path: ROUTES.REGISTER, element: <RegisterPage /> },
  { path: '*', element: <PagePlaceholder /> },
]);
