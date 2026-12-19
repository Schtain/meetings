import { MapLayout } from '@/pages/ExplorePage/Components/MapLayout/MapLayout';
import { FilterBar } from './Components/FilterBar/FilterBar';
import { StyledLayoutContainer } from '@/pages/ExplorePage/styled';

export const ExplorePage = () => {
  return (
    <StyledLayoutContainer>
      <FilterBar />
      <MapLayout />
    </StyledLayoutContainer>
  );
};
