"use server";

import { redirect } from "next/navigation";

import { createOTP, verifyOTP, OTP_DIGITS } from "@/lib/otp";
import { createSession, deleteSession } from "@/lib/session";

import { z } from "zod";

import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable } from "@/lib/schema";

export async function requestOneTimePassword(form: FormData) {
  const result = EmailSchema.safeParse(form.get("email"));

  if (!result.success) {
    // TODO: make this return error in same fmt as below
    return { errors: result.error.flatten().fieldErrors };
  }

  const email = result.data;
  await createOTP(email);
}

export async function login(initialState: any, form: FormData) {
  // Parse and validate form
  const result = LoginSchema.safeParse({
    email: form.get("email"),
    otp: form.get("otp"),
  });

  // Check for error
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  const fields = result.data;

  if (!(await verifyOTP(fields.email, fields.otp))) {
    return; // invalid otp
  }

  const user = await getOrCreateUser(fields.email);
  if (!user) return; // TODO: handle error.

  await deleteSession(); // If the user was already logged in.
  await createSession(user.id);

  redirect("/");
}

// Gets or creates a user in the backend.
async function getOrCreateUser(
  email: string,
): Promise<typeof usersTable.$inferInsert | undefined> {
  // Attempt to insert user
  const inserted = await db
    .insert(usersTable)
    .values({ email: email })
    .onConflictDoNothing({ target: usersTable.email })
    .returning();
  // Return what was inserted
  if (inserted.length > 0) return inserted[0];

  // On failure retrieve the user
  return await db.query.usersTable.findFirst({
    where: eq(usersTable.email, email),
  });
}

const EmailSchema = z.email();
const LoginSchema = z.object({
  email: EmailSchema,
  otp: z.string().length(OTP_DIGITS),
});

export async function logout(form: FormData) {
  await deleteSession();
}
