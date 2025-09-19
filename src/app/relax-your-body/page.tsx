'use client';
import { useRef, useState } from 'react';
import styles from './RelaxYourBody.module.css';

interface Video {
  title: string;
  url: string;
  channel?: string;
  views?: string;
  time?: string;
}

interface Exercises {
  [category: string]: Video[];
}

const exercises: Exercises = {
  '🌬️ Breathing Exercises': [
    {
      title: 'Box Breathing Relaxation Technique',
      url: 'https://www.youtube.com/embed/tEmt1Znux58',
    },
    {
      title: 'Belly Breathing: Calming the Body & Mind',
      url: 'https://www.youtube.com/embed/7Ep5mKuRmAA',
    },
    {
      title: '4-7-8 Calm Breathing Exercise',
      url: 'https://www.youtube.com/embed/1Dv-ldGLnIY',
    },
    {
      title: 'Relaxed Breathing Training (Version B)',
      url: 'https://www.youtube.com/embed/gLbK0o9Bk7Q',
    },
    {
      title: '5 Minute Deep Breathing Exercise',
      url: 'https://www.youtube.com/embed/bvdzTs0m510',
    },
    {
      title: 'Breathing Techniques to Help You Relax',
      url: 'https://www.youtube.com/embed/RHpTR2wRc8c',
    },
  ],
  '🌿 Calming Exercises': [
    {
      title: 'Mountain Meditation',
      url: 'https://www.youtube.com/embed/ZToicYcHIOU',
    },
    {
      title: 'Sunset Stretch',
      url: 'https://www.youtube.com/embed/Nw2oBIrQGLo',
    },
    {
      title: 'Breath Awareness',
      url: 'https://www.youtube.com/embed/ZToicYcHIOU',
    },
    {
      title: 'Grounding Exercise for Racing Minds',
      url: 'https://www.youtube.com/embed/LgRd1Mzhb_Q',
    },
    {
      title: '5 Minute Calming Breathwork',
      url: 'https://www.youtube.com/embed/9fEo9my03Ks',
    },
  ],
  '🧘‍♂️ Yoga For Relaxation': [
    {
      title: 'Regulate Your Nervous System',
      url: 'https://www.youtube.com/embed/j4-7XX2AhAs',
    },
    {
      title: '10 minute BEDTIME Yoga for Stress',
      url: 'https://www.youtube.com/embed/8S4WOgXyQMo',
    },
    {
      title: 'Wind Down Yoga',
      url: 'https://www.youtube.com/embed/BiWDsfZ3zbo',
    },
    {
      title: '6-Minute Relaxing Home Yoga',
      url: 'https://www.youtube.com/embed/7fZ0nD1DeIg',
    },
    {
      title: '5 Min Morning Yoga to FEEL AMAZING!',
      url: 'https://www.youtube.com/embed/nvFm30ZAZRY',
    },
  ],
  '✨ Guided Meditations': [
    {
      title: 'Guided Meditation for Deep Relaxation',
      url: 'https://www.youtube.com/embed/-MOXDi_hWUk',
    },
    {
      title: 'Meditation for Inner Peace',
      url: 'https://www.youtube.com/embed/d4S4twjeWTs',
    },
    {
      title: '10 Minute Guided Meditation',
      url: 'https://www.youtube.com/embed/rKBEGpzK25s',
    },
    {
      title: 'Voice Only Guided Meditation for Calm',
      url: 'https://www.youtube.com/embed/7uuyQubU3ik',
    },
    {
      title: 'Pure Blissful Relaxation',
      url: 'https://www.youtube.com/embed/7jnS-rb6xzg',
    },
  ],
  '⏱️ Quick Breaks': [
    {
      title: 'Mental Reset in 5 Minutes',
      url: 'https://www.youtube.com/embed/ztTexqGQ0VI',
    },
    {
      title: 'Watch this if you want to feel better',
      url: 'https://www.youtube.com/embed/_1OfB3DGwpA',
    },
    {
      title: 'Watch This When You Feel Lost & Alone',
      url: 'https://www.youtube.com/embed/_G7ERJA1mRI',
    },
    { title: 'Influenced', url: 'https://www.youtube.com/embed/0Ken0127nEE' },
    {
      title: 'The mindset that changed my life',
      url: 'https://www.youtube.com/embed/Vp-TVkqaCrQ',
    },
  ],
};

export default function RelaxYourBodyPage() {
  const scrollRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [searchTerm, setSearchTerm] = useState('');

  const scrollCards = (category: string, distance: number) => {
    scrollRefs.current[category]?.scrollBy({
      left: distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Relax Your Body</h1>
      <input
        type="text"
        placeholder="Search"
        className={styles.searchBar}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {Object.keys(exercises).map((category) => {
        const filteredVideos = exercises[category].filter((video) =>
          video.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (filteredVideos.length === 0) return null;
        return (
          <div key={category} className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>{category}</h2>
            <div className={styles.cardsWrapper}>
              <button
                className={`${styles.arrow} ${styles.arrowLeft}`}
                onClick={() => scrollCards(category, -320)}
              >
                ‹
              </button>

              <div
                className={styles.cardsContainer}
                ref={(el) => {
                  scrollRefs.current[category] = el;
                }}
              >
                {filteredVideos.map((video, index) => (
                  <div key={index} className={styles.card}>
                    <iframe
                      className={styles.videoFrame}
                      width="300"
                      height="170"
                      src={video.url}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                    <h3>{video.title}</h3>
                  </div>
                ))}
              </div>

              <button
                className={`${styles.arrow} ${styles.arrowRight}`}
                onClick={() => scrollCards(category, 320)}
              >
                ›
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
