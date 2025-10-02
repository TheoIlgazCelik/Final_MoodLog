'use server';

import GoalStatus from '@/app/components/GoalStatus';
import MoodCalendar from '@/app/components/MoodCalendar';
import StreakTracker from '@/app/components/StreakTracker';
import { getUser } from '@/lib/dal';
import styles from './HomePage.module.css';
import HeroMessage from './HeroMessage';

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {user && (
          <HeroMessage
            firstName={user.firstName}
            streak={user.streak || 0}        // replace with actual streak value from your DB
            isFirstLogin={user.isFirstLogin} // replace with firstLogin flag from your DB
          />
        )}

        {user && <StreakTracker />}
        {user && <GoalStatus />}
        {user && <MoodCalendar />}
      </main>
    </div>
  );
}
