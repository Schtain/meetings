import { FormTextField } from '@/components/FormTextField/FormTextField';
import { StyledButtonsWrapper, StyledFormWrapper } from '@/pages/RegisterPage/RegisterForm/styled';
import { Alert, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/pages/RegisterPage/RegisterForm/registerSchema';
import { type RegisterFormValue } from '@/pages/RegisterPage/RegisterForm/registerSchema';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/providers/router-provider/routes';
import { signUpWithEmail } from '@/api/authService';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const RegisterForm = () => {
  const [authError, setAuthError] = useState<string | null>(null);
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<RegisterFormValue>({
    defaultValues: { email: '', password: '', passwordConfirm: '' },
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });
  const onSubmit = async (data: RegisterFormValue) => {
    setAuthError(null);
    try {
      await signUpWithEmail(data.email, data.password);
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error(error);

      setAuthError(error instanceof Error ? error.message : 'Fail to register');
    }
  };

  return (
    <StyledFormWrapper onSubmit={handleSubmit(onSubmit)}>
      {authError && <Alert severity="error">{authError}</Alert>}
      <FormTextField name="email" control={control} label="Email" />
      <FormTextField name="password" type="password" control={control} label="Password" />
      <FormTextField
        name="passwordConfirm"
        type="password"
        control={control}
        label="Confirm Password"
      />
      <p>
        Have an account? <NavLink to={ROUTES.LOGIN}>Login</NavLink>
      </p>
      <StyledButtonsWrapper>
        <Button type="submit" variant="contained" disabled={isSubmitting}>
          Register
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => {
            setAuthError(null);
            reset();
          }}
        >
          Reset
        </Button>
      </StyledButtonsWrapper>
    </StyledFormWrapper>
  );
};
