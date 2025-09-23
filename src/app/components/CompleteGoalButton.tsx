"use server";

import { getUser, getDailyGoal } from "@/lib/dal";
import { completeGoal } from "@/app/actions/goals";

export default async function CompleteGoalButton() {
  const user = await getUser();
  if (user == null) return;

  const goal = await getDailyGoal(user.id);
  if (goal == null) return;

  return (
    <form action={completeGoal}>
      <input type="hidden" id="goalId" name="goalId" value={goal.id} />
      <button type="submit">Mark as completed</button>
    </form>
  );
}
