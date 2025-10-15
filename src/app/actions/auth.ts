"use server";

import { redirect } from "next/navigation";

import { initSession, terminateSession } from "@/lib/session";

import { z } from "zod";

import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable } from "@/lib/schema";

import * as argon2 from "argon2";

export async function signup(
  state: SignupState,
  form: FormData,
): Promise<SignupState> {
  const result = SignupSchema.safeParse({
    email: form.get("email"),
    password: form.get("password"),
  });

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const fields = result.data;

  const user = await createUser(fields.email, fields.password);
  if (!user)
    return { errors: { email: ["User with this email already exists"] } };

  await terminateSession(); // If the user was already logged in.
  await initSession(user.id);

  redirect("/");
}

export async function login(
  state: LoginState,
  form: FormData,
): Promise<LoginState> {
  // Parse and validate form
  const result = LoginSchema.safeParse({
    email: form.get("email"),
    password: form.get("password"),
  });

  // Check for error
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const fields = result.data;

  const user = await checkUserCredentials(fields.email, fields.password);
  if (!user)
    return {
      errors: { password: ["invalid password"] },
    };

  await terminateSession(); // If the user was already logged in.
  await initSession(user.id);

  redirect("/");
}

export async function logout() {
  await terminateSession();
}

export async function checkUserCredentials(
  email: string,
  password: string,
): Promise<typeof usersTable.$inferSelect | null> {
  const user = await db.query.usersTable.findFirst({
    where: eq(usersTable.email, email),
  });

  if (user == null) return null;

  if (await argon2.verify(user.password, password)) {
    return user;
  }

  return null;
}

// Gets or creates a user in the backend.
async function createUser(
  email: string,
  password: string,
): Promise<typeof usersTable.$inferSelect | null> {
  const hash = await argon2.hash(password);

  // Try insert
  const inserted = await db
    .insert(usersTable)
    .values({ email, password: hash })
    .returning()
    .onConflictDoNothing({ target: usersTable.email });

  if (inserted.length > 0) return inserted[0];
  return null;
}

const LoginSchema = z.object({
  email: z.email(),
  password: z.string(),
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

const SignupSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, { message: "password must be at least 8 characters" })
    .max(100, { message: "password cannot exceed 100 characters" })
    .refine((p) => /[A-Z]/.test(p), {
      message: "password must contain at least 1 uppercase letter",
    })
    .refine((p) => /[a-z]/.test(p), {
      message: "password must contain at least 1 lowercase letter",
    })
    .refine((p) => /[0-9]/.test(p), {
      message: "password must contain at least 1 digit",
    })
    .refine((p) => /[!@#$%^&*]/.test(p), {
      message: "password must contain at least 1 special character",
    }),
});

// State type for form error handling
type SignupState =
  | {
      errors: z.core.$ZodFlattenedError<
        (typeof SignupSchema)["shape"]
      >["fieldErrors"];
    }
  | null
  | undefined;
