import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import type { NavLinkProps } from 'react-router-dom';

type RouterLinkProps = Pick<NavLinkProps, 'to' | 'end'>;

export const StyledTabButton = styled(Button)<RouterLinkProps>(({ theme }) => ({
  textTransform: 'none',
  '&.active': {
    backgroundColor: theme.palette.primary.dark,
  },

  [theme.breakpoints.down('sm')]: {
    minWidth: 'auto',
    padding: theme.spacing(1),
    fontSize: 0,
    '& .MuiButton-startIcon': {
      margin: 0,
    },
  },
}));
