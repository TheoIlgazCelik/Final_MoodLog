'use server';

import { createOTP, verifyOTP } from '@/lib/otp';
import { pool } from '@/lib/db';
import { z } from 'zod';

// NOTE: Not safe to use anywhere except in LoginSchema because it returns false on an error.
async function userWithEmailExists(email: string) : boolean {
  const queryText = 'SELECT 1 FROM users WHERE email=$1;';
  const client = await pool.connect();
  try {
    const res = await client.query(queryText, [email]);
    if (res.rowCount === 1) {
      return false;
      // return true;
    }
  } catch (err) {
    console.log('18', err);
  } finally {
    client.release();
  }

  // Something went wrong but just assume its bad.
  return true;
}

const EmailSchema = z.string()
          .min(1, { message: 'This field must be filled.'})
          .email("This is not a valid email.")
          .refine(userWithEmailExists, "A user with this email already exists.");

const LoginSchema = z.object({
  email: EmailSchema,
  otp: z.string() // TODO: check for digits
        .length(8, {message: 'This field must be exactly 8 digits.'}),
  firstname: z.string()
              .min(1, {message: 'This field must be filled.'}),
  lastname: z.string()
             .min(1, {message: 'This field must be filled.'})
});

// Note: This action needs to be rate limited
export async function requestOneTimePassword(form: FormData) {
  const result = await EmailSchema.safeParseAsync(form.get('email'));

  if (!result.success) {
      return {errors: {email: result.error.flatten().formErrors}};
  }

  const email = result.data;
  await createOTP(email);
}

export async function createAccount(form: FormData) {  
  const result = await LoginSchema.safeParseAsync({
    firstname: form.get('firstname'),
    lastname: form.get('lastname'),
    email: form.get('email'),
    otp: form.get('otp'),
  });

  if (!result.success) {
    console.log('63', result.error);
    return {errors: result.error.flatten().fieldErrors};
  }

  // console.log(result);
  const fields = result.data;

  if (!await verifyOTP(fields.email, fields.otp)) {
    console.log('invalid otp');
    return;
  }

  console.log('valid otp');

  // TODO
  // Create-Account
  // Login
}
