"use server";

import { getUser, getGoalStreak } from "@/lib/dal";
import styles from "./StreakTracker.module.css";

export default async function StreakTracker() {
  const user = await getUser();
  if (user == null) {
    return null;
  }

  const { currentStreak, currentStreakStarted, longestStreak } =
    getGoalStreak(user);

  let percent: number;
  if (longestStreak === 0) {
    percent = 1;
  } else {
    percent = currentStreak / longestStreak;
  }

  const progressBarStyle = {
    height: "12px",
    width: percent * 100 + "%",
  };

  const streakStartString = currentStreakStarted?.toLocaleString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className={styles.roundedShadowBox}>
      <p>Daily Goals Completed</p>
      <div className={styles.container}>
        <div className={styles.panel}>
          <p>
            <span
              className={`${styles.circleIndicator} ${styles.mainColor}`}
            ></span>
            Current Streak
          </p>
          <p className={styles.largeFont}>{currentStreak}</p>
        </div>
        <div className={styles.panel}>
          <p>
            <span
              className={`${styles.circleIndicator} ${styles.otherColor}`}
            ></span>
            Longest Streak
          </p>
          <p className={styles.largeFont}>{longestStreak}</p>
        </div>
      </div>

      <div className={styles.progressBarOuter}>
        <div className={styles.progressBarInner} style={progressBarStyle}></div>
      </div>

      {streakStartString && (
        <p>
          Start Date <strong>{streakStartString}</strong>
        </p>
      )}
    </div>
  );
}
