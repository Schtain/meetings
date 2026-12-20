import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { theme } from './Theme/theme';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import 'leaflet/dist/leaflet.css';
import { RouterProvider } from 'react-router-dom';
import { router } from './providers/router-provider/router';
import { AuthProvider } from '@/providers/authProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
);
