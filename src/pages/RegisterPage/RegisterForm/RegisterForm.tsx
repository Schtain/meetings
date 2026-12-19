import { FormTextField } from '@/components/FormTextField/FormTextField';
import { StyledButtonsWrapper, StyledFormWrapper } from '@/pages/RegisterPage/RegisterForm/styled';
import { Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/pages/RegisterPage/RegisterForm/registerSchema';
import { type RegisterFormValue } from '@/pages/RegisterPage/RegisterForm/registerSchema';
import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/providers/router-provider/routes';

export const RegisterForm = () => {
  const { control, handleSubmit, reset } = useForm<RegisterFormValue>({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });
  const onSubmit = (data: RegisterFormValue) => console.log(data);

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
      <p>
        Have an account? <NavLink to={ROUTES.LOGIN}>Login</NavLink>
      </p>
      <StyledButtonsWrapper>
        <Button type="submit" variant="contained">
          Register
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => {
            reset();
          }}
        >
          Reset
        </Button>
      </StyledButtonsWrapper>
    </StyledFormWrapper>
  );
};
