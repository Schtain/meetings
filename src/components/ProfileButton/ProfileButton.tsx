import PersonIcon from '@mui/icons-material/Person';
import { StyledIconButton } from './styled';
import { useState, type MouseEvent } from 'react';
import { ListItemIcon, ListItemText, Menu, MenuItem } from '@mui/material';
import { signOut } from '@/api/authService';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/providers/router-provider/routes';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsIcon from '@mui/icons-material/Settings';

export const ProfileButton = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const navigate = useNavigate();

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleGoToProfile = () => {
    handleClose();
    navigate(ROUTES.PROFILE);
  };

  const handleLogout = async () => {
    handleClose();
    try {
      await signOut();
      navigate(ROUTES.EXPLORE);
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };
  const open = Boolean(anchorEl);

  return (
    <>
      <StyledIconButton aria-label="Профиль" onClick={handleOpen}>
        <PersonIcon />
      </StyledIconButton>

      <Menu
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleGoToProfile}>
          <ListItemIcon>
            <PersonIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Profile</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleClose}>
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
};
