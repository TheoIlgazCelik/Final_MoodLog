"use server";

import styles from "./HomePage.module.css";
import { getUser } from "@/lib/dal";
import LogoutButton from "@/app/components/LogoutButton";
import StreakTracker from "@/app/components/StreakTracker";
import GoalStatus from "@/app/components/GoalStatus";
import MoodCalendar from "@/app/components/MoodCalendar";
import Link from "next/link";

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      {/* Top bar with username, edit button, logout/login */}
      <div className={styles.topBar}>
        {user ? (
          <>
            <span className={styles.userName}>
              {user.firstName} {user.lastName}
            </span>
            <Link href="/details" className={styles.editButton}>
              Edit
            </Link>
            <LogoutButton />
          </>
        ) : (
          <Link href="/login" className={styles.loginLink}>
            Login
          </Link>
        )}
      </div>

      {/*Is this needed??*/}
      {/* Navbar */}
      <nav className={styles.navbar}>
        {/* Your existing Navbar component */}
      </nav>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>Welcome to MoodLog</h1>
          <p className={styles.tagline}>
            Track your mood quickly — simple, private, and useful.
          </p>
        </section>

        {user?.firstName && user?.lastName && (
          <p className={styles.welcome}>
            Welcome, {user.firstName} {user.lastName}!
          </p>
        )}

        {user && <StreakTracker />}
        {user && <GoalStatus />}

        {user && <MoodCalendar />}
      </main>
    </div>
  );
}
