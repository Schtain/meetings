import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

export const FilterBarWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
  height: '100%',
  width: 200,
}));
