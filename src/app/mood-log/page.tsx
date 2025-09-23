"use client";

import { useActionState } from "react";
import { logMood } from "@/app/actions/moodlog";
import styles from "./MoodLog.module.css";

export default function MoodLogPage() {
  const [state, action] = useActionState(logMood, null);

  const hasError = state != null && "errors" in state;
  const hasMessage = state != null && "message" in state;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mood Log</h1>
      <p className={styles.subtitle}>
        Track your mood each day and monitor your emotional well-being.
      </p>

      <form className={styles.form} action={action}>
        <label className={styles.formLabel}>
          How are you feeling today?
          <select name="mood" id="mood" className={styles.selectInput}>
            <option value="Happy">Happy</option>
            <option value="Sad">Sad</option>
            <option value="Anxious">Anxious</option>
            <option value="Excited">Excited</option>
            <option value="Tired">Tired</option>
          </select>
        </label>

        {/*Note: This does nothing.*/}
        <label className={styles.formLabel}>
          Notes:
          <textarea
            className={styles.textareaInput}
            placeholder="Write something about your day..."
          />
        </label>

        {hasError && (
          <ul>
            {state.errors.mood?.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        )}
        {hasMessage && <p>{state.message}</p>}

        <button type="submit" className={styles.submitButton}>
          Log Mood
        </button>
      </form>
    </div>
  );
}
