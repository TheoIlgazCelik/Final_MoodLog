"use client"; // use client for interactivity

import StreakTracker from "./StreakTracker";
import GoalStatus from "./GoalStatus"; // your goal card
import styles from "./GoalTrackerWrapper.module.css";

export default function GoalTrackerWrapper() {
  return (
    <div className={styles.goalTrackerWrapper}>
      <StreakTracker />
      <GoalStatus />
    </div>
  );
}
