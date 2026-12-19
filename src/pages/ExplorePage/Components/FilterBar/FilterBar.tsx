import Button from '@mui/material/Button';
import { FilterBarWrapper } from './styled';

export const FilterBar = () => {
  return (
    <FilterBarWrapper>
      <h1>Filters</h1>
      <h3>Activity Type</h3>
      <p>Options</p>
      <h3>When</h3>
      <p>Options</p>
      <h3>Participants</h3>
      <Button>Apply</Button>
      <Button>Reset</Button>
    </FilterBarWrapper>
  );
};
