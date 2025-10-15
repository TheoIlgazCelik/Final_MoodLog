"use server"; // Use client because we'll add interactive elements later

import { getUser, getGoalStreak } from "@/lib/dal";
import styles from "./StreakTracker.module.css";

export default async function StreakTracker() {
  const user = await getUser();
  if (!user) return null;

  const {
    current: currentStreak,
    longest: longestStreak,
    started: currentStreakStarted,
  } = await getGoalStreak(user.id);

  const completedPercent =
    longestStreak > 0 ? (currentStreak / longestStreak) * 100 : 0;

  const streakStartString = currentStreakStarted?.toLocaleDateString(
    undefined,
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <div className={styles.streakCardContainer}>
      {/* Header */}
      <h2 className={styles.cardTitle}>Daily Streak Tracker</h2>

      {/* Stats */}
      <div className={styles.streakStats}>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>
            <span
              className={`${styles.circleIndicator} ${styles.mainColor}`}
            ></span>
          </div>
          <div className={styles.statNumber}>{currentStreak}</div>
          <div className={styles.statLabel}>Current Streak</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statIcon}>
            <span
              className={`${styles.circleIndicator} ${styles.otherColor}`}
            ></span>
          </div>
          <div className={styles.statNumber}>{longestStreak}</div>
          <div className={styles.statLabel}>Longest Streak</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className={styles.progressBarOuter}>
        <div
          className={styles.progressBarInner}
          style={{ width: `${completedPercent}%` }}
        ></div>
      </div>

      {/* Start Date */}
      {streakStartString && (
        <p className={styles.goalText}>
          Started <strong>{streakStartString}</strong>
        </p>
      )}
    </div>
  );
}
