import { styled } from '@mui/material';

export const AppStyledLayout = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100dvh',
  width: '100%',
  overflow: 'hidden',
  minHeight: 0,

  '& > *:last-child': {
    flex: 1,
    minHeight: 0,
  },
}));
