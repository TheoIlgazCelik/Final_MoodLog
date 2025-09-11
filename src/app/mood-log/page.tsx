import styles from "./MoodLog.module.css";

export default function MoodLogPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Mood Log</h1>
      <p className={styles.subtitle}>
        Track your mood each day and monitor your emotional well-being.
      </p>

      <form className={styles.form}>
        <label className={styles.formLabel}>
          How are you feeling today?
          <select className={styles.selectInput}>
            <option>Happy</option>
            <option>Sad</option>
            <option>Anxious</option>
            <option>Excited</option>
            <option>Tired</option>
          </select>
        </label>

        <label className={styles.formLabel}>
          Notes:
          <textarea
            className={styles.textareaInput}
            placeholder="Write something about your day..."
          />
        </label>

        <button type="submit" className={styles.submitButton}>Log Mood</button>
      </form>
    </div>
  );
}
