import { styled } from '@mui/material';

export const StyledLayoutContainer = styled('div')(() => ({
  display: 'flex',
  flexDirection: 'row',
  flex: 1,
  width: '100%',
  minWidth: 0,
  minHeight: 0,
  overflow: 'hidden',
}));
