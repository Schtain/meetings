import { StyledTabButton } from './styled';
import { type ButtonProps } from '@mui/material/Button';
import { NavLink } from 'react-router-dom';
import type { AppRoute } from '@/providers/router-provider/routes';

interface TabButtonProps extends ButtonProps {
  icon: React.ReactNode;
  title: string;
  path: AppRoute;
}

export const TabButton = ({ path, icon, title, ...rest }: TabButtonProps) => {
  return (
    <StyledTabButton
      LinkComponent={NavLink}
      to={path}
      end={path === '/'}
      startIcon={icon}
      variant="contained"
      aria-label={title}
      {...rest}
    >
      {title}
    </StyledTabButton>
  );
};
