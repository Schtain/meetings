import {
  createActivitySchema,
  type CreateActivityFormType,
} from '@/pages/RegisterPage/CreateActivityPage/CreateActivityForm/createActivitySchema';
import { Form, useForm } from 'react-hook-form';
import { useCreateNewActivity } from '@/api/useActivities';
import type { CreateActivityDto } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyledFormWrapper } from '@/pages/LoginPage/LoginForm/styled';
import { FormTextField } from '@/components/FormTextField/FormTextField';
import { useState } from 'react';
import { Box, Checkbox, FormControlLabel } from '@mui/material';
import {
  StyledFormColumnWrapper,
  StyledFormMapContainer,
  StyledFormRowWrapper,
} from '@/pages/RegisterPage/CreateActivityPage/styled';
import { LocationPickerField } from '@/pages/RegisterPage/CreateActivityPage/LocationPickerField';

const DEFAULT_VALUES: CreateActivityFormType = {
  title: '',
  description: '',
  capacity: '',
  location: { lat: 0, lng: 0 },
  date: '',
  start_time: '',
  end_time: '',
  duration: '',
  tag: 'other',
};

export const CreateAcitivityPage = () => {
  const [isCapacityLimited, setIsCapacityLimited] = useState<Boolean>(true);

  const {
    control,
    formState,
    reset,
    handleSubmit,
    resetField,
    formState: { isSubmitting },
  } = useForm<CreateActivityFormType>({
    resolver: zodResolver(createActivitySchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onBlur',
  });

  const { mutateAsync, isPending, error } = useCreateNewActivity();

  const onSubmit = async (formData: CreateActivityFormType) => {
    const dto: CreateActivityDto = {
      title: formData.title,
      description: formData.description,
      capacity: formData.capacity ? Number(formData.capacity) : null,
      location: `POINT(${formData.location.lng} ${formData.location.lat})`,
      date: formData.date,
      start_time: formData.start_time,
      end_time: formData.end_time || null,
      tag: formData.tag,
    };

    try {
      await mutateAsync(dto);
      reset();
    } catch (err) {
      console.log('Failed to create new activity', err);
    }
  };

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <h1>Create new activity</h1>
      <StyledFormWrapper onSubmit={handleSubmit(onSubmit)}>
        <StyledFormRowWrapper>
          <StyledFormColumnWrapper>
            <FormTextField control={control} label="Title" name="title" />
            <FormTextField control={control} label="Description" name="description" />
            <StyledFormRowWrapper>
              <FormTextField
                control={control}
                label="Capacity"
                name="capacity"
                disabled={!isCapacityLimited}
              />
              <FormControlLabel
                label="Unlimited"
                labelPlacement="end"
                control={
                  <Checkbox
                    checked={!isCapacityLimited}
                    onChange={() => {
                      setIsCapacityLimited((prev) => !prev);
                      resetField('capacity');
                    }}
                  />
                }
              />
            </StyledFormRowWrapper>
          </StyledFormColumnWrapper>
          <StyledFormMapContainer>
            <LocationPickerField name="location" control={control} />
          </StyledFormMapContainer>
        </StyledFormRowWrapper>
      </StyledFormWrapper>
    </Box>
  );
};
