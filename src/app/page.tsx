"use server";

import GoalStatus from "@/app/components/GoalStatus";
import MoodCalendar from "@/app/components/MoodCalendar";
import StreakTracker from "@/app/components/StreakTracker";
import { getUser, getGoalStreak } from "@/lib/dal";
import styles from "./HomePage.module.css";
import HeroMessage from "./HeroMessage";
import Affirmation from "./components/AffirmationGen";

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {user && (
          <HeroMessage
            firstName={user.firstName ?? ""}
            streak={(await getGoalStreak(user.id)).current}
            isFirstLogin={!user.initComplete}
          />
        )}

        {user && <Affirmation />}
        {user && <StreakTracker />}
        {user && <GoalStatus />}
        {user && <MoodCalendar />}
      </main>
    </div>
  );
}
