'use server';

import GoalStatus from '@/app/components/GoalStatus';
import MoodCalendar from '@/app/components/MoodCalendar';
import StreakTracker from '@/app/components/StreakTracker';
import { getUser } from '@/lib/dal';
import HeroMessage from './HeroMessage';
<<<<<<< HEAD
import styles from './HomePage.module.css';
=======
import Affirmation from './components/AffirmationGen';
>>>>>>> 1e0f4bdad6da99b1c2248dea69bdd90a41ccb3bc

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {user && (
          <HeroMessage
            firstName={user.firstName ?? ''}
            streak={user.currentGoalStreak || 0}
            isFirstLogin={!user.initComplete}
          />
        )}

        {user && <Affirmation />}
        {user && <StreakTracker />}
        {user && <GoalStatus />}

        {/* Only render MoodCalendar if it is a valid React component, not an async function */}
        {user && <MoodCalendar />}
      </main>
    </div>
  );
}
