import { styled } from '@mui/material/styles';

export const StyledMapContainer = styled('div')(() => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  minHeight: 0,
  minWidth: 0,
}));
export const StyledLoaderOverlay = styled('div')(() => ({
  position: 'absolute',
  top: 16,
  right: 16,
  zIndex: 1000,
  pointerEvents: 'none',
}));
