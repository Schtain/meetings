import PersonIcon from '@mui/icons-material/Person';
import { StyledIconButton } from './styled';
import { useState, type MouseEvent } from 'react';
import { Box, Menu, MenuItem, Popover, Typography } from '@mui/material';
import { signOut } from '@/api/authService';

export const ProfileButton = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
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
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <MenuItem>Profile</MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuItem onClick={signOut}>Logout</MenuItem>
      </Menu>
    </>
  );
};
