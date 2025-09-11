import styles from "./RelaxYourBody.module.css";

export default function RelaxYourBodyPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Relax Your Body</h1>
      <p className={styles.subtitle}>
        Take a break, stretch, and release tension with this guided exercise.
      </p>

      <div className={styles.videoContainer}>
        <iframe
          width="600"
          height="340"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="Relaxation Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}


