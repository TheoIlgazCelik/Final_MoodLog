"use client";

import React from "react";
import Link from "next/link";
import styles from "./HomePage.module.css";

const HomePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>MoodLog</h1>
        <nav>
          <Link href="/signin">Sign In</Link>
          <Link href="/signup">Sign Up</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <h2>Track Your Mood</h2>
        <p>A simple way to monitor & improve your daily emotional well-being</p>
      </main>
    </div>
  );
};

export default HomePage;