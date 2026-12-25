import { styled } from '@mui/material';

export const StyledFormWrapper = styled('form')(({ theme }) => ({
  minWidth: 200,
  maxWidth: 900,
  width: '100%',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

export const StyledFormRowWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  width: '100%',
  gap: theme.spacing(3),
}));

export const StyledFormColumnWrapper = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  gap: theme.spacing(2),
}));

export const StyledFormMapContainer = styled('div')({
  flex: 1,
  minHeight: 350,
});
