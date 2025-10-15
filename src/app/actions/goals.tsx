"use server";

import { redirect } from "next/navigation";

import { getUser, getDailyGoal } from "@/lib/dal";
import db from "@/lib/db";
import { goalsTable } from "@/lib/schema";

import { and, eq } from "drizzle-orm";
import { z } from "zod";

/* creates the daily goal for a user */
export async function createDailyGoal(form: FormData): Promise<void> {
  // Parse the input and check for correctness.
  const result = GoalSchema.safeParse({
    text: form.get("text"),
  });

  if (!result.success) return;

  // Possible to abuse system to insert multiple goals at once (if done quickly)
  // Since these checks + inserts are not atomic. But it's not really a big deal.
  const user = await getUser();
  if (user == null || (await getDailyGoal(user.id)) != null) {
    return;
  }

  // Insert the goal into the database.
  await db.insert(goalsTable).values({
    userId: user.id,
    text: result.data.text,
  });

  redirect("/");
}

const GoalSchema = z.object({
  text: z.string().nonempty(),
});

export async function completeGoal(form: FormData): Promise<void> {
  const result = CompleteGoalSchema.safeParse({
    goalId: form.get("goalId"),
  });
  if (!result.success) return;

  const user = await getUser();
  if (user == null) return;

  await db
    .update(goalsTable)
    .set({ completed: true })
    .where(
      and(
        eq(goalsTable.userId, user.id),
        eq(goalsTable.id, result.data.goalId),
      ),
    );

  redirect("/");
}

const CompleteGoalSchema = z.object({
  goalId: z.coerce
    .string()
    .nonempty()
    .transform((str) => parseInt(str, 10)),
});

/*deletes the daily goal */
export async function deleteDailyGoal(form: FormData): Promise<void> {
  const result = DeleteGoalSchema.safeParse({
    goalId: form.get("goalId"),
  });
  if (!result.success) return;
  const user = await getUser();
  if (user == null) return;
  await db.delete(goalsTable).where(
    and(
      eq(goalsTable.userId, user.id), // Ensure that the user has this permission
      eq(goalsTable.id, result.data.goalId),
    ),
  );
  redirect("/");
}
const DeleteGoalSchema = z.object({
  goalId: z.coerce
    .string()
    .nonempty()
    .transform((str) => parseInt(str, 10)),
});
