'use server';
// this is the homepage 
import GoalStatus from '@/app/components/GoalStatus';
import MoodCalendar from '@/app/components/MoodCalendar';
import StreakTracker from '@/app/components/StreakTracker';
import { getUser } from '@/lib/dal';
import HeroMessage from './HeroMessage';
import styles from './HomePage.module.css';
import Affirmation from './components/AffirmationGen';

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {user && (
          <div className={styles.mainLayout}>
            {/* Streak + Goal stacked */}
            <div className={styles.goalTrackerWrapper}>
              <StreakTracker />
              <GoalStatus />
            </div>

            {/* Hero Message Section */}
            <div className={styles.heroContainer}>
              <HeroMessage
                firstName={user.firstName ?? ''}
                streak={user.currentGoalStreak || 0}
                isFirstLogin={!user.initComplete}
              />
              <Affirmation />
            </div>
          </div>
        )}

        {/* Mood Calendar Section */}
        {user && <MoodCalendar />}
      </main>
    </div>
  );
}
