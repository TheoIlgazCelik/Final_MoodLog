"use server";

import { getDailyGoal, getUser } from "@/lib/dal";
import { createDailyGoal } from "@/app/actions/goals";

import CompleteGoalButton from "@/app/components/CompleteGoalButton";
import styles from "./StreakTracker.module.css"; // Temp

export default async function GoalStatus() {
  const user = await getUser();
  if (user == null) return;

  const goal = await getDailyGoal(user.id);

  if (goal == null) {
    return (
      <div className={styles.roundedShadowBox}>
        <p>Goal not set today. (Note: This is temporary)</p>
        <form action={createDailyGoal}>
          <label htmlFor="input"></label>
          <input id="text" name="text"></input>

          <button type="submit">Submit</button>
        </form>
      </div>
    );
  } else {
    return (
      <div className={styles.roundedShadowBox}>
        <p>{goal.text}</p>
        {!goal.completed && <CompleteGoalButton />}
      </div>
    );
  }
}
