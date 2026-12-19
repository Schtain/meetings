import { FormTextField } from '@/components/FormTextField/FormTextField';
import { StyledFormWrapper } from '@/pages/LoginPage/LoginForm/styled';
import { ROUTES } from '@/providers/router-provider/routes';
import { Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { NavLink } from 'react-router-dom';

type LoginFormValue = {
  email: string;
  password: string;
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
      <p>
        Don't have an account? <NavLink to={ROUTES.REGISTER}>Register</NavLink>
      </p>
      <Button type="submit" variant="contained" sx={{ width: 150 }}>
        Login
      </Button>
    </StyledFormWrapper>
  );
};
