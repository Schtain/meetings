import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';

import { StyledLoaderOverlay, StyledMapContainer } from './styled';

import { useCurrentPosition } from '@/hooks/useGetCurrentPosition';
import type { Coordinates } from '@/pages/ExplorePage/ExplorePage';

import { Alert, CircularProgress, Snackbar, Paper, Stack, Button, Typography } from '@mui/material';

interface MapLayoutProps {
  isSelectingLocation: boolean;
  draftLocation: Coordinates | null;
  onLocationChange: (coords: Coordinates) => void;
  onConfirmLocation: () => void;
  onCancelLocation: () => void;
}

// Центрирование карты на пользователе.
const MapCenter = ({ position }: { position: [number, number] }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo(position, map.getZoom());
  }, [map, position[0], position[1]]);

  return null;
};

// Обработка клика по карте и перемещения маркера.
const LocationSelection = ({
  location,
  onChange,
}: {
  location: Coordinates | null;
  onChange: (coords: Coordinates) => void;
}) => {
  useMapEvents({
    click(e) {
      onChange({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });

  if (!location) return null;

  return (
    <Marker
      position={[location.lat, location.lng]}
      draggable
      eventHandlers={{
        dragend(e) {
          const { lat, lng } = e.target.getLatLng();

          onChange({ lat, lng });
        },
      }}
    >
      <Popup>Activity location</Popup>
    </Marker>
  );
};

export const MapLayout = ({
  isSelectingLocation,
  draftLocation,
  onLocationChange,
  onConfirmLocation,
  onCancelLocation,
}: MapLayoutProps) => {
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

      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapCenter position={position} />

        <Marker position={position}>
          <Popup>You are here</Popup>
        </Marker>

        {isSelectingLocation && (
          <LocationSelection location={draftLocation} onChange={onLocationChange} />
        )}
      </MapContainer>

      {isSelectingLocation && (
        <Paper
          elevation={4}
          sx={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            width: 'min(420px, calc(100% - 32px))',
            p: 2,
          }}
        >
          <Stack spacing={1.5}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Select activity location
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Click on the map or drag the marker to select the exact location.
            </Typography>

            {draftLocation && (
              <Typography variant="caption">
                {draftLocation.lat.toFixed(5)}, {draftLocation.lng.toFixed(5)}
              </Typography>
            )}

            <Stack direction="row" spacing={1}>
              <Button type="button" onClick={onCancelLocation}>
                Cancel
              </Button>

              <Button
                type="button"
                variant="contained"
                disabled={!draftLocation}
                onClick={onConfirmLocation}
                sx={{ flex: 1 }}
              >
                Confirm location
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}
    </StyledMapContainer>
  );
};
