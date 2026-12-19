import { z } from 'zod';

export const registerSchema = z
  .object({
    email: z.email('Please use a valid email'),
    password: z.string().min(5, 'At least 5 characters required'),
    passwordConfirm: z.string(),
  })
  .refine((data) => data.passwordConfirm === data.password, {
    message: "Passwords don't match",
    path: ['passwordConfirm'],
  });

export type RegisterFormValue = z.infer<typeof registerSchema>;
