import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { TabButton } from '../TabButton/TabButton';
import { ProfileButton } from '../ProfileButton/ProfileButton';
import { StyledTabContainer, StyledWrapper } from './styled';
import type { NavItem } from '../types';
import { useAuth } from '@/providers/authProvider';
import { Button } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/providers/router-provider/routes';

interface AppNavBarProps {
  items: NavItem[];
}

export const AppNavBar = ({ items }: AppNavBarProps) => {
  const { session } = useAuth();

  return (
    <AppBar position="sticky">
      <Toolbar>
        <StyledWrapper>
          <StyledTabContainer>
            {items
              .filter((item) => !item.protected || Boolean(session))
              .map((item) => (
                <TabButton path={item.path} key={item.title} icon={item.icon} title={item.title} />
              ))}
          </StyledTabContainer>
          {session ? (
            <ProfileButton />
          ) : (
            <Button variant="contained" component={NavLink} to={ROUTES.LOGIN}>
              Login
            </Button>
          )}
        </StyledWrapper>
      </Toolbar>
    </AppBar>
  );
};
