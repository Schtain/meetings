import {
  StyledLoaderOverlay,
  StyledMapContainer,
} from '@/pages/ExplorePage/Components/MapLayout/styled';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useCurrentPosition } from '@/pages/ExplorePage/Components/MapLayout/hooks/useGetCurrentPosition';
import { useEffect } from 'react';
import { Alert, CircularProgress, Snackbar } from '@mui/material';

const MapCenter = ({ position }: { position: [number, number] }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo(position, map.getZoom());
  }, [map, position]);
  return null;
};

export const MapLayout = () => {
  const { isLoading, position, error } = useCurrentPosition();

  return (
    <StyledMapContainer>
      {isLoading && (
        <StyledLoaderOverlay>
          <CircularProgress size={28} aria-label="Loading position..." />
        </StyledLoaderOverlay>
      )}

      <Snackbar open={Boolean(error)} autoHideDuration={5000}>
        <Alert severity="warning">{error}</Alert>
      </Snackbar>

      <MapContainer center={position} zoom={13} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>You are here</Popup>
        </Marker>
        <MapCenter position={position} />
      </MapContainer>
    </StyledMapContainer>
  );
};
