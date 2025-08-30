'use server';

import { redirect } from 'next/navigation';

import { z } from 'zod';

import { getUser } from '@/lib/dal';

import { eq } from 'drizzle-orm';
import db from '@/lib/db';
import { usersTable } from '@/lib/schema';


export async function updateDetails(form: FormData) {
  const user = await getUser();
  if (!user) redirect('/login');

  const result = DetailsForm.safeParse({
    firstName: form.get('firstName'),
    lastName: form.get('lastName'),
  });

  if (!result.success) {
    return {errors: result.error.flatten().fieldErrors};
  }

  await updateUserDetails(user, result.data);

  redirect('/');
}

async function updateUserDetails(user, details: DetailsForm) {
  await db
    .update(usersTable)
    .set({
      firstName: details.firstName,
      lastName: details.lastName,
    })
    .where(eq(usersTable.id, user.id));
}

const DetailsForm = z.object({
  firstName: z
    .string()
    .min(1, ""),
  lastName: z
    .string()
    .min(1, ""),
});
