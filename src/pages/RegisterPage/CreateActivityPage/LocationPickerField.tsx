import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { FormHelperText, Box } from '@mui/material';
import { useCurrentPosition, userPositionOptions } from '@/hooks/useGetCurrentPosition';
import { useEffect } from 'react';

function LocationMarker({
  value,
  onChange,
}: {
  value: { lat: number; lng: number };
  onChange: (coords: { lat: number; lng: number }) => void;
}) {
  useMapEvents({
    click(e) {
      onChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });

  return value.lat !== 0 && value.lng !== 0 ? (
    <Marker
      position={[value.lat, value.lng]}
      draggable
      eventHandlers={{
        dragend: (e) => {
          const { lat, lng } = e.target.getLatLng();
          onChange({ lat, lng });
        },
      }}
    />
  ) : null;
}

interface LocationPickerFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
}
const MapCenter = ({
  position,
  hasSelectedLocation,
}: {
  position: [number, number];
  hasSelectedLocation: boolean;
}) => {
  const map = useMap();

  useEffect(() => {
    if (!hasSelectedLocation) {
      map.flyTo(position, map.getZoom());
    }
  }, [map, position]);
  return null;
};

export const LocationPickerField = <T extends FieldValues>({
  control,
  name,
}: LocationPickerFieldProps<T>) => {
  const { position } = useCurrentPosition();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <Box>
          {/* Сюда можно добавить строку поиска (например, через Nominatim / Photon API) */}
          <Box
            sx={{
              height: 250,
              borderRadius: 2,
              overflow: 'hidden',
              border: error ? '1px solid red' : '1px solid #ccc',
            }}
          >
            <MapContainer center={position} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationMarker value={value} onChange={onChange} />
              <MapCenter
                position={position}
                hasSelectedLocation={value.lat !== 0 && value.lng !== 0}
              />
            </MapContainer>
          </Box>
          {error && <FormHelperText error>{error.message}</FormHelperText>}
        </Box>
      )}
    />
  );
};
