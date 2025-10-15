"use server";

import { possibleMoods, checkInsTable } from "@/lib/schema";
import { redirect } from "next/navigation";
import { z } from "zod";
import db from "@/lib/db";
import { getUser } from "@/lib/dal";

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

  // Ensure local (not UTC) date, so midnight boundaries are correct
  const now = new Date();
  const localDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  try {
    await db
      .insert(checkInsTable)
      .values({
        userId: user.id,
        date: localDate,
        mood: result.data.mood,
      })
      // If user + date pair exists, update mood so as to not violate unique constraint
      .onConflictDoUpdate({
        target: [checkInsTable.userId, checkInsTable.date],
        set: { mood: result.data.mood },
      });

    console.log(`Mood for ${localDate.toDateString()} set to: ${result.data.mood}`);
  } catch (err) {
    console.error("Error logging mood:", err);
    return { message: "Something went wrong saving your mood." };
  }

  return { message: "Mood logged", mood: result.data.mood };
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
      mood?: (typeof possibleMoods)[number];
    }
  | null
  | undefined;
