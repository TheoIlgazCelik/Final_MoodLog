'use client';

import React, { useRef, useState } from 'react';
import styles from './CalmingSounds.module.css';

interface Track {
  title: string;
  url?: string; // Put YouTube embed URL (https://www.youtube.com/embed/VIDEO_ID) for now
}

const tracks: Record<string, Track[]> = {
  '🌊 Nature Sounds': [
    { title: 'Ocean Waves', url: 'https://www.youtube.com/embed/bn9F19Hi1Lk?si=pIgIvK5VEP00OGgF' },
    { title: 'Forest Rain', url: 'https://www.youtube.com/embed/ubNfkpbxXUs?si=GOPXjLbd82i2mgiS' },
    { title: 'Birds Chirping', url: 'https://www.youtube.com/embed/rYoZgpAEkFs?si=eiqNir0kU-SKLTpE' },
    { title: 'Wind in Trees', url: 'https://www.youtube.com/embed/sT5f1jBJHng?si=fOxlnX25KdO6NQ4f' },
  ],
  '🌫️ Ambient Sounds': [
    { title: 'White Noise', url: 'https://www.youtube.com/embed/5dden6Vqj4A?si=hHkJmCyPqIuQgJpq' },
    { title: 'Brown Noise', url: 'https://www.youtube.com/embed/RqzGzwTY-6w?si=Qyzf8wkPU54nVUGN' },
    { title: 'Pink Noise', url: 'https://www.youtube.com/embed/HIkAOMw_sjw?si=Dij9cu_nbALRKcfn' },
    { title: 'Cafe Ambience', url: 'https://www.youtube.com/embed/h2zkV-l_TbY?si=4BgeVBUgg8mTEFqH' },
  ],
  '🎶 Instrumental': [
    { title: 'Piano Melodies', url: 'https://www.youtube.com/embed/3NycM9lYdRI?si=cmgsxx0T9X7Hu9x' },
    { title: 'Soft Guitar', url: 'https://www.youtube.com/embed/j4OuCMnY43E?si=qhfzDXKc5MINO-w-'},
    { title: 'Tibetan Bowl', url: 'https://www.youtube.com/embed/J943xU4mmXY?si=mi8_oM8I8se4iMVV' },
    { title: 'Flute Serenity', url: 'https://www.youtube.com/embed/XfCgm3ggPWc?si=tQm-b2Fw7NgwFVTs' },
  ],
};

export default function CalmingSoundsPage() {
  const scrollRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [searchTerm, setSearchTerm] = useState('');

  const scrollCards = (category: string, distance: number) => {
    scrollRefs.current[category]?.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calming Sounds</h1>

      <input
        type="text"
        placeholder="Search"
        className={styles.searchBar}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search tracks"
      />

      {Object.keys(tracks).map((category) => {
        const filtered = tracks[category].filter((t) =>
          t.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (filtered.length === 0) return null;
        return (
          <section key={category} className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>{category}</h2>

            <div className={styles.cardsWrapper}>
              <button
                aria-label={`Scroll ${category} left`}
                className={`${styles.arrow} ${styles.arrowLeft}`}
                onClick={() => scrollCards(category, -320)}
              >
                ‹
              </button>

              <div
                className={styles.cardsContainer}
                ref={(el) => (scrollRefs.current[category] = el)}
              >
                {filtered.map((track, idx) => (
                  <div key={idx} className={styles.card}>
                    {track.url ? (
                      <iframe
                        className={styles.videoFrame}
                        src={track.url}
                        title={track.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className={styles.placeholder}>Embed URL missing — paste YouTube embed here</div>
                    )}

                    <h3 className={styles.cardTitle}>{track.title}</h3>
                  </div>
                ))}
              </div>

              <button
                aria-label={`Scroll ${category} right`}
                className={`${styles.arrow} ${styles.arrowRight}`}
                onClick={() => scrollCards(category, 320)}
              >
                ›
              </button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
