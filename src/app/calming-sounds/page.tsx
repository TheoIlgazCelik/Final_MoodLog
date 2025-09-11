import styles from "./CalmingSounds.module.css";

export default function CalmingSoundsPage() {
  const sounds = [
    { name: "Ocean Waves", src: "/sounds/ocean-waves.mp3" },
    { name: "Rainforest", src: "/sounds/rainforest.mp3" },
    { name: "Meditation Chimes", src: "/sounds/chimes.mp3" },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calming Sounds</h1>
      <p className={styles.subtitle}>
        Listen to relaxing sounds to help you focus or unwind.
      </p>

      <div className={styles.soundGrid}>
        {sounds.map((sound) => (
          <div key={sound.name} className={styles.soundCard}>
            <h2>{sound.name}</h2>
            <audio controls>
              <source src={sound.src} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        ))}
      </div>
    </div>
  );
}

