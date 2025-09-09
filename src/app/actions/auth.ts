"use server";

import { redirect } from "next/navigation";

import { createOTP, verifyOTP, OTP_DIGITS } from "@/lib/otp";
import { initSession, terminateSession } from "@/lib/session";

import { z } from "zod";

import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable } from "@/lib/schema";

async function loginDev(form: FormData): Promise<void> {
  const result = RequestOTPSchema.safeParse({
    email: form.get("email"),
  });

  if (!result.success) {
    return;
  }

  const user = await getOrCreateUser(result.data.email);
  if (!user) return;

  await terminateSession(); // If the user was already logged in.
  await initSession(user.id);

  redirect("/");
}

export async function requestOneTimePassword(form: FormData): Promise<void> {
  const result = RequestOTPSchema.safeParse({
    email: form.get("email"),
  });

  if (!result.success) {
    return;
  }

  const email = result.data.email;
  await createOTP(email);
}

export async function login(
  state: LoginState,
  form: FormData,
): Promise<LoginState> {
  if (process.env.NODE_ENV == "development") {
    await loginDev(form);
    return null;
  }

  // Parse and validate form
  const result = LoginSchema.safeParse({
    email: form.get("email"),
    otp: form.get("otp"),
  });

  // Check for error
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const fields = result.data;

  if (!(await verifyOTP(fields.email, fields.otp))) {
    return; // invalid otp
  }

  const user = await getOrCreateUser(fields.email);
  if (!user) return;

  await terminateSession(); // If the user was already logged in.
  await initSession(user.id);

  redirect("/");
}

export async function logout() {
  await terminateSession();
}

// Gets or creates a user in the backend.
async function getOrCreateUser(
  email: string,
): Promise<typeof usersTable.$inferSelect | undefined> {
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

const RequestOTPSchema = z.object({
  email: z.email(),
});

const LoginSchema = RequestOTPSchema.extend({
  otp: z.string().length(OTP_DIGITS),
});

type LoginState =
  | {
      errors: z.core.$ZodFlattenedError<
        (typeof LoginSchema)["shape"]
      >["fieldErrors"];
    }
  | null
  | undefined;
