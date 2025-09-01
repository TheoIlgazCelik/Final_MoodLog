"use server";

import Link from "next/link";
import styles from "./HomePage.module.css";

import { getUser } from "@/lib/dal";

import LogoutButton from "@/app/components/LogoutButton";

export default async function HomePage() {
  const user = await getUser();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>MoodLog</h1>
        <nav>
          {!!user ? <LogoutButton /> : <Link href="/login">Sign In</Link>}
        </nav>
      </header>

      <main className={styles.main}>
        <h2>Track Your Mood</h2>
        <p>A simple way to monitor & improve your daily emotional well-being</p>

        {!!user && (
          <div>
            <p>
              Hi {user.firstName} {user.lastName}!
            </p>

            <Link href="/details">Update Details</Link>
          </div>
        )}
      </main>
    </div>
  );
}
