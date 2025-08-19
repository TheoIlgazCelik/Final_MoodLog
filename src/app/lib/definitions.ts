import { z } from 'zod';

export const SignupFormScheme = z.object({
  email: z.string().email({ message: "Please enter a valid email. "}).trim(),
  password: z.string()
    .min(8, { message: "Be at least 8 characters long."} )
    .regex(/[a-zA-Z]/, { message: "Contain at least 1 letter."} )
    .regex(/[0-9]/, { message: "Contain at least 1 number."})
    .regex(/[^a-zA-Z0-9]/, { message: "Contain at least one special character" })
    .trim(),
});

export type FormState = 
  | {
      errors?: {
        email?: string[]
        password?: string[]
      }
      message?: string
    }
  | undefined;

export type SessionPayload = {
  account_id: number
  expires: Date
};
