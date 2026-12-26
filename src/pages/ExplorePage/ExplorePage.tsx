import { useState } from 'react';
import { Box, Button, Collapse } from '@mui/material';

import { MapLayout } from './Components/MapLayout/MapLayout';
import { FilterBar } from './Components/FilterBar/FilterBar';
import { CreateActivityDialog } from '@/pages/CreateActivityDialog/CreateActivityDialog';
import { StyledLayoutContainer } from './styled';

export type Coordinates = {
  lat: number;
  lng: number;
};

export const ExplorePage = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSelectingLocation, setIsSelectingLocation] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState<Coordinates | null>(null);
  const [draftLocation, setDraftLocation] = useState<Coordinates | null>(null);

  const startLocationSelection = () => {
    setDraftLocation(selectedLocation);
    setIsSelectingLocation(true);
  };

  const confirmLocation = () => {
    if (!draftLocation) return;

    setSelectedLocation(draftLocation);
    setIsSelectingLocation(false);
  };

  const cancelLocation = () => {
    setDraftLocation(null);
    setIsSelectingLocation(false);
  };

  const closeCreateDialog = () => {
    setIsCreateOpen(false);
    setIsSelectingLocation(false);
    setSelectedLocation(null);
    setDraftLocation(null);
  };

  return (
    <StyledLayoutContainer>
      <Collapse
        in={isFiltersOpen}
        orientation="horizontal"
        sx={{
          flexShrink: 0,
          height: '100%',
          '& .MuiCollapse-wrapperInner': {
            height: '100%',
          },
        }}
      >
        <Box
          sx={{
            width: 280,
            height: '100%',
            overflowY: 'auto',
          }}
        >
          <FilterBar />
        </Box>
      </Collapse>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
          minHeight: 0,
        }}
      >
        <Box sx={{ p: 2, flexShrink: 0, display: 'flex', gap: 1 }}>
          <Button variant="outlined" onClick={() => setIsFiltersOpen((prev) => !prev)}>
            {isFiltersOpen ? 'Hide filters' : 'Filters'}
          </Button>

          <Button
            variant="contained"
            onClick={() => setIsCreateOpen(true)}
            disabled={isSelectingLocation}
          >
            Create activity
          </Button>
        </Box>

        <Box sx={{ flex: 1, minHeight: 0, minWidth: 0 }}>
          <MapLayout
            isSelectingLocation={isSelectingLocation}
            draftLocation={draftLocation}
            onLocationChange={setDraftLocation}
            onConfirmLocation={confirmLocation}
            onCancelLocation={cancelLocation}
          />
        </Box>
      </Box>

      <CreateActivityDialog
        open={isCreateOpen && !isSelectingLocation}
        selectedLocation={selectedLocation}
        onSelectLocation={startLocationSelection}
        onClose={closeCreateDialog}
      />
    </StyledLayoutContainer>
  );
};
