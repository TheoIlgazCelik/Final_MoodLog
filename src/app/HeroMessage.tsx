"use client";

import { useEffect, useState } from "react";
import styles from "./HomePage.module.css";

interface HeroMessageProps {
  firstName: string;
  streak?: number; 
  isFirstLogin?: boolean;
}

export default function HeroMessage({ firstName, streak = 0, isFirstLogin = false }: HeroMessageProps) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isFirstLogin) {
      setMessage(
        `Welcome to MoodLog, ${firstName}!🌞 — Start tracking your mood today, simple and private.`
      );
    } else if (streak > 0) {
      setMessage(
        `Welcome back, ${firstName}! — You're on a ${streak}-day streak. Keep logging your mood and celebrating small wins!`
      );
    } else {
      setMessage(
        `Welcome back, ${firstName}!🌞 — Take a moment to track your mood today and reflect on your day.`
      );
    }
  }, [firstName, streak, isFirstLogin]);

  const parts = message.split(" — "); // heading / tagline

  return (
    <section className={styles.hero}>
      <h1>{parts[0]}</h1>
      {parts[1] && <p className={styles.tagline}>{parts[1]}</p>}
    </section>
  );
}
