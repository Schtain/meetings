import { styled } from '@mui/material/styles';

export const StyledMapContainer = styled('div')(() => ({
  display: 'flex',
  flex: 1,
  minWidth: 0,
  width: '100%',
  '& .leaflet-container': {
    flex: 1,
    width: '100%',
  },
}));

export const StyledLoaderOverlay = styled('div')(() => ({
  position: 'absolute',
  top: 16,
  right: 16,
  zIndex: 1000,
  pointerEvents: 'none',
}));
