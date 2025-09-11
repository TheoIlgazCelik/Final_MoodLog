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

// Request an OTP to be sent to the user's email
export async function requestOneTimePassword(form: FormData): Promise<void> {
  const result = RequestOTPSchema.safeParse({
    email: form.get("email"),
  });

  if (!result.success) {
    return; // stop if validation fails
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

  // OTP check
  if (!(await verifyOTP(fields.email, fields.otp))) {
    return { errors: { otp: ["Invalid one time password."] } };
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
  try {
    // Try insert
    const inserted = await db
      .insert(usersTable)
      .values({ email })
      .onConflictDoNothing({ target: usersTable.email })
      .returning();

    if (inserted.length > 0) return inserted[0];

    // Otherwise fetch existing
    return await db.query.usersTable.findFirst({
      where: eq(usersTable.email, email),
    });
  } catch (err) {
    console.error("Database error while fetching/creating user:", err);
    return undefined;
  }
}

const RequestOTPSchema = z.object({
  email: z.email(),
});

const LoginSchema = RequestOTPSchema.extend({
  otp: z.string().length(OTP_DIGITS),
});

// State type for form error handling
type LoginState =
  | {
      errors: z.core.$ZodFlattenedError<
        (typeof LoginSchema)["shape"]
      >["fieldErrors"];
    }
  | null
  | undefined;
