import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Checkbox,
  FormControlLabel,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  createActivitySchema,
  type CreateActivityFormType,
} from './CreateActivityForm/createActivitySchema';

import { FormTextField } from '@/components/FormTextField/FormTextField';
import { useCreateNewActivity } from '@/api/useActivities';
import type { CreateActivityDto } from '@/types';
import type { Coordinates } from '@/pages/ExplorePage/ExplorePage';

interface Props {
  open: boolean;
  selectedLocation: Coordinates | null;
  onSelectLocation: () => void;
  onClose: () => void;
}

const DEFAULT_VALUES: CreateActivityFormType = {
  title: '',
  description: '',
  capacity: '',
  location: null,
  date: '',
  start_time: '',
  end_time: '',
  tag: 'other',
};

export const CreateActivityDialog = ({
  open,
  selectedLocation,
  onSelectLocation,
  onClose,
}: Props) => {
  const {
    control,
    handleSubmit,
    setValue,
    reset,
    resetField,
    formState: { errors },
  } = useForm<CreateActivityFormType>({
    resolver: zodResolver(createActivitySchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onBlur',
    shouldUnregister: false,
  });
  const { mutateAsync, isPending, error, reset: resetMutation } = useCreateNewActivity();

  const [isCapacityLimited, setIsCapacityLimited] = useState(true);

  useEffect(() => {
    setValue('location', selectedLocation, {
      shouldDirty: selectedLocation !== null,
      shouldValidate: selectedLocation !== null,
    });
  }, [selectedLocation, setValue]);

  const closeForm = () => {
    reset(DEFAULT_VALUES);
    resetMutation();
    setIsCapacityLimited(true);
    onClose();
  };

  const onSubmit = async (data: CreateActivityFormType) => {
    if (!data.location) return;

    const dto: CreateActivityDto = {
      title: data.title,
      description: data.description,
      capacity: isCapacityLimited && data.capacity ? Number(data.capacity) : null,
      location: `POINT(${data.location.lng} ${data.location.lat})`,
      date: data.date,
      start_time: data.start_time,
      end_time: data.end_time || null,
      tag: data.tag,
    };

    try {
      await mutateAsync(dto);
      closeForm();
    } catch (err) {
      console.error('Failed to create activity', err);
    }
  };

  return (
    <Dialog open={open} onClose={isPending ? undefined : closeForm} fullWidth maxWidth="sm">
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
        }}
      >
        <DialogTitle>Create activity</DialogTitle>

        <DialogContent dividers>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              pt: 1,
              '& .MuiFormControl-root': {
                width: '100%',
                minWidth: 0,
              },
            }}
          >
            <FormTextField control={control} name="title" label="Title" />

            <FormTextField control={control} name="description" label="Description" />

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, minmax(0, 1fr))',
                },
                gap: 2,
              }}
            >
              <FormTextField control={control} name="date" label="Date" type="date" />

              <FormTextField control={control} name="start_time" label="Start time" type="time" />

              <FormTextField control={control} name="end_time" label="End time" type="time" />

              <FormTextField
                control={control}
                name="capacity"
                label="Capacity"
                disabled={!isCapacityLimited}
              />
            </Box>

            <FormControlLabel
              label="Unlimited capacity"
              control={
                <Checkbox
                  checked={!isCapacityLimited}
                  onChange={(_, checked) => {
                    setIsCapacityLimited(!checked);
                    resetField('capacity');
                  }}
                />
              }
            />

            <Controller
              control={control}
              name="tag"
              render={({ field, fieldState }) => (
                <FormControl fullWidth error={!!fieldState.error}>
                  <InputLabel id="activity-tag-label">Tag</InputLabel>
                  <Select {...field} labelId="activity-tag-label" label="Tag">
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                </FormControl>
              )}
            />

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button type="button" variant="outlined" onClick={onSelectLocation}>
                {selectedLocation ? 'Change location' : 'Select location on map'}
              </Button>

              {selectedLocation && (
                <Box sx={{ color: 'text.secondary', fontSize: 13 }}>
                  {selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}
                </Box>
              )}

              {errors.location && (
                <Alert severity="error">
                  {errors.location.message || 'Select a location on the map'}
                </Alert>
              )}
            </Box>

            {error && <Alert severity="error">Failed to create activity. Please try again.</Alert>}
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button type="button" onClick={closeForm} disabled={isPending}>
            Cancel
          </Button>

          <Button type="submit" variant="contained" disabled={isPending}>
            {isPending ? 'Creating...' : 'Create activity'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
