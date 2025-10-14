"use server";

import GoalStatus from '@/app/components/GoalStatus';
import MoodCalendar from '@/app/components/MoodCalendar';
import StreakTracker from '@/app/components/StreakTracker';
import { getUser, hasCheckedInToday } from '@/lib/dal';
import HeroMessage from './HeroMessage';
import styles from './HomePage.module.css';
import Affirmation from './components/AffirmationGen';
import ToDoList from './components/ToDoList';
import CheckIn from './components/CheckIn';

export default async function HomePage() {
  const user = await getUser();
  if (!user) return null;

  const hasCheckedIn = await hasCheckedInToday(user.id);

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div className={styles.topSection}>
          <HeroMessage
            firstName={user.firstName ?? ""}
            streak={user.currentGoalStreak || 0}
            isFirstLogin={!user.initComplete}
          />
          <Affirmation />
        </div>
        <div className={styles.mainLayout}>
          {/* conditionally render check in if they haven't checked in today */}
          {hasCheckedIn && 
            <div className={styles.checkinWrapper}>
              <CheckIn />
            </div>
          }
          <div className={styles.mainLayout2}>
            <div className={styles.streakContainer}>
              <StreakTracker />
              <GoalStatus />
            </div>

            <div className={styles.todoWrapper}>
              <ToDoList />
            </div>

            <div className={styles.moodWrapper}>
              <MoodCalendar />
            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
}
