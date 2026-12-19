import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PagePlaceholder } from '@/components/PagePlaceholder';
import { ROUTES } from './routes';
import App from '@/App';
import { ExplorePage } from '@/pages/ExplorePage/ExplorePage';
import { LoginPage } from '@/pages/LoginPage/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage/RegisterPage';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <App />,
    children: [
      { index: true, element: <Navigate to={ROUTES.EXPLORE} replace /> },
      { element: <ExplorePage />, path: ROUTES.EXPLORE },
      { element: <PagePlaceholder />, path: ROUTES.MY_ACTIVITIES },
      { element: <PagePlaceholder />, path: ROUTES.CREATE_ACTIVITY },
      { element: <PagePlaceholder />, path: ROUTES.NOTIFICATIONS },

      {
        element: <PagePlaceholder />,
        path: ROUTES.PROFILE,
      },
      { element: <PagePlaceholder />, path: '*' },
    ],
  },
  { element: <LoginPage />, path: ROUTES.LOGIN },
  { element: <RegisterPage />, path: ROUTES.REGISTER },
  {
    element: <PagePlaceholder />,
    path: ROUTES.LOGIN,
  },
  { element: <PagePlaceholder />, path: '*' },
]);
