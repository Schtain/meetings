import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#245C49',
      light: '#36765D',
      dark: '#194534',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#D6A75C',
      light: '#E8C88F',
      dark: '#AD803C',
      contrastText: '#202923',
    },

    background: {
      default: '#F7F8F5',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#202923',
      secondary: '#68736B',
      disabled: '#B7C0B9',
    },

    divider: '#E8EBE7',

    success: {
      main: '#27845B',
    },

    warning: {
      main: '#C58B32',
    },

    error: {
      main: '#C45C55',
    },
  },

  typography: {
    fontFamily: '"Manrope", sans-serif',

    h1: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.25,
    },

    h2: {
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },

    h3: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },

    h4: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },

    h5: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },

    h6: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },

    subtitle1: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },

    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },

    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },

    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },

    button: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.4,
      textTransform: 'none',
    },

    caption: {
      fontSize: '0.75rem',
      fontWeight: 400,
      lineHeight: 1.4,
    },

    overline: {
      fontSize: '0.6875rem',
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
    },
  },

  shape: {
    borderRadius: 12,
  },
});
