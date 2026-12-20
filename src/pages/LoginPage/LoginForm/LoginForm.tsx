import { FormTextField } from '@/components/FormTextField/FormTextField';
import { StyledFormWrapper } from '@/pages/LoginPage/LoginForm/styled';
import { ROUTES } from '@/providers/router-provider/routes';
import { Alert, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate } from 'react-router-dom';
import { signInWithEmail } from '@/api/authService';
import { useState } from 'react';

type LoginFormValue = {
  email: string;
  password: string;
};

export const LoginForm = () => {
  const navigate = useNavigate();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormValue>({
    defaultValues: { email: '', password: '' },
  });
  const onSubmit = async (data: LoginFormValue) => {
    try {
      await signInWithEmail(data.email, data.password);
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error(error);
      setAuthError(error instanceof Error ? error.message : 'Fail to login');
    }
  };

  return (
    <StyledFormWrapper onSubmit={handleSubmit(onSubmit)}>
      {authError && <Alert severity="error">{authError}</Alert>}
      <FormTextField name="email" control={control} label="Email" />
      <FormTextField name="password" type="password" control={control} label="Password" />
      <p>
        Don't have an account? <NavLink to={ROUTES.REGISTER}>Register</NavLink>
      </p>
      <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ width: 150 }}>
        {isSubmitting ? 'Loading...' : 'Login'}
      </Button>
    </StyledFormWrapper>
  );
};
