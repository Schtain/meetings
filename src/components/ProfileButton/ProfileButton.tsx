import PersonIcon from '@mui/icons-material/Person';
import { StyledIconButton } from './styled';

export const ProfileButton = () => {
  return (
    <StyledIconButton aria-label="Профиль">
      <PersonIcon />
    </StyledIconButton>
  );
};
