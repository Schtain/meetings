import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { TabButton } from '../TabButton/TabButton';

import { ProfileButton } from '../ProfileButton/ProfileButton';
import { StyledTabContainer, StyledWrapper } from './styled';
import type { NavItem } from '../types';

interface AppNavBarProps {
  items: NavItem[];
}

export const AppNavBar = ({ items }: AppNavBarProps) => {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <StyledWrapper>
          <StyledTabContainer>
            {items.map((item) => (
              <TabButton path={item.path} key={item.title} icon={item.icon} title={item.title} />
            ))}
          </StyledTabContainer>
          <ProfileButton />
        </StyledWrapper>
      </Toolbar>
    </AppBar>
  );
};
