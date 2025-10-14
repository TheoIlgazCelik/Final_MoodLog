"use server";

import { possibleMoods } from "@/lib/schema";
import { redirect } from "next/navigation";
import { z } from "zod";

import db from "@/lib/db";
import { checkInsTable } from "@/lib/schema";
import { getUser } from "@/lib/dal";
import { DrizzleQueryError } from "drizzle-orm";
import { DatabaseError } from "pg";

export async function logMood(
  state: LogState,
  form: FormData,
): Promise<LogState> {
  const result = LogSchema.safeParse({
    mood: form.get("mood"),
  });

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const user = await getUser();
  if (user == null) return;

  const now = new Date();
  now.setHours(0,0,0,0);

  try {
    await db.insert(checkInsTable).values({
      userId: user.id,
      date: now,
      mood: result.data.mood,
    });
  } catch (err) {
    if (err instanceof DrizzleQueryError) {
      if (err.cause instanceof DatabaseError) {
        // Unique constraint violation.
        if (err.cause.code === "23505") {
          return { message: "Checkin for today already completed" };
        }
      }
    }

    throw err;
  }

  redirect("/");
}

const LogSchema = z.object({
  mood: z.enum(possibleMoods),
});

type LogState =
  | {
      errors: z.core.$ZodFlattenedError<
        (typeof LogSchema)["shape"]
      >["fieldErrors"];
    }
  | {
      message: string;
    }
  | null
  | undefined;
