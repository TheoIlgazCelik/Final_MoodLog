'use server';

import GoalStatus from '@/app/components/GoalStatus';
import LogoutButton from '@/app/components/LogoutButton';
import MoodCalendar from '@/app/components/MoodCalendar';
import StreakTracker from '@/app/components/StreakTracker';
import { getUser } from '@/lib/dal';
import styles from './HomePage.module.css';

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>Welcome to MoodLog</h1>
          <p className={styles.tagline}>
            Track your mood quickly — simple, private, and useful.
          </p>
        </section>

        {user && <StreakTracker />}
        {user && <GoalStatus />}
        {user && <MoodCalendar />}
      </main>
    </div>
  );
}

