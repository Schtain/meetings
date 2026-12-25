import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { type TextFieldProps } from '@mui/material';
import { StyledTextField } from '@/components/FormTextField/styled';

type FormTextFieldProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
} & Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'error'>;

export const FormTextField = <T extends FieldValues>({
  name,
  control,
  helperText,
  type,
  ...rest
}: FormTextFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error, invalid, isDirty } }) => {
        const isValid = isDirty && !invalid;

        return (
          <StyledTextField
            {...field}
            {...rest}
            value={field.value ?? ''}
            error={!!error}
            color={isValid ? 'success' : rest.color}
            focused={isValid ? true : undefined}
            helperText={error ? error.message : helperText}
          />
        );
      }}
    />
  );
};
