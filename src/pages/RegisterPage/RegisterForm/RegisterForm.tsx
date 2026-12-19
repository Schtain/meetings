import { FormTextField } from '@/components/FormTextField/FormTextField';
import { StyledFormWrapper } from '@/pages/RegisterPage/RegisterForm/styled';
import { Button } from '@mui/material';
import { useForm } from 'react-hook-form';

type LoginFormValue = {
  email: string;
  password: string;
  passwordConfirm: string;
};

export const LoginForm = () => {
  const { control, handleSubmit } = useForm<LoginFormValue>({
    defaultValues: { email: '', password: '' },
  });
  const onSubmit = (data: LoginFormValue) => console.log(data);

  return (
    <StyledFormWrapper onSubmit={handleSubmit(onSubmit)}>
      <FormTextField name="email" control={control} label="Email" />
      <FormTextField name="password" type="password" control={control} label="Password" />
      <FormTextField
        name="passwordConfirm"
        type="password"
        control={control}
        label="Confirm Password"
      />
      <Button type="submit" variant="contained">
        Login
      </Button>
    </StyledFormWrapper>
  );
};
