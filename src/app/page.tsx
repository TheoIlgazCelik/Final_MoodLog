"use server";

import GoalStatus from '@/app/components/GoalStatus';
import MoodCalendar from '@/app/components/MoodCalendar';
import StreakTracker from '@/app/components/StreakTracker';
import { getUser } from '@/lib/dal';
import HeroMessage from './HeroMessage';
import styles from './HomePage.module.css';
import Affirmation from './components/AffirmationGen';
import ToDoList from './components/ToDoList';

export default async function HomePage() {
  const user = await getUser();
  if (!user) return null;

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {/* Hero + Affirmation directly under navbar */}
        <div className={styles.topSection}>
          <HeroMessage
            firstName={user.firstName ?? ""}
            streak={user.currentGoalStreak || 0}
            isFirstLogin={!user.initComplete}
          />
          <Affirmation />
        </div>

        {/* Streak + Goal side-by-side below hero */}
        <div className={styles.mainLayout}>
          <div className={styles.goalTrackerWrapper}>
            <StreakTracker />
            <GoalStatus />
          </div>

          <div className={styles.todoWrapper}>
            <ToDoList />
             {/* Mood Calendar below everything */}
        <MoodCalendar />
          </div>
        </div>

       
      </main>
    </div>
  );
}
