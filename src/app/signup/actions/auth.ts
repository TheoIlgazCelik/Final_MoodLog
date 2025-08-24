'use server';

import { createOTP, verifyOTP } from '@/lib/otp';

import db from '@/lib/db';
import { usersTable } from '@/lib/schema';
import { eq } from 'drizzle-orm';

import { z } from 'zod';

async function userWithEmailExists(email: string) : boolean {
  try {
    const result = await db.query.usersTable.findFirst({
      where: eq(usersTable.email, email)
    });
    return result != null;
  } catch (err) {
    throw err; // So we have traceback.
  }

  return false;
}

const EmailSchema = z.string()
          .min(1, { message: 'This field must be filled.'})
          .email("This is not a valid email.")
          .refine(async (e) => !await userWithEmailExists(e), "A user with this email already exists.");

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

  // Create user..
  const user: typeof usersTable.$inferInsert = {
    email: fields.email,
    firstName: fields.firstname,
    lastName: fields.lastname,
    personality: null, 
  };

  try {
    await db.insert(usersTable).values(user);
  } catch (err) {
    throw err;
  }

  // TODO: Manage user sesssion
}
