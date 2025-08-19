'use server'

import { SignupFormScheme, FormState } from '@/app/lib/definitions';

export async function signup(state: FormState, formData: FormData) {
  const validatedFields = SignupFormScheme.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // TODO: Call database
}
