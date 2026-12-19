import { styled } from '@mui/material';

export const StyledFormWrapper = styled('form')(({ theme }) => ({
  minWidth: 200,
  maxWidth: 500,
  width: '100%',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

export const StyledButtonsWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  gap: theme.spacing(3),
  '& .MuiButton-root': {
    width: '140px',
  },
}));
