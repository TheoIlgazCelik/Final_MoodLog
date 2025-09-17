import styles from './RelaxYourBody.module.css';

const exercises = {
  'Breathing Exercises': [
    {
      title: 'Mindful Breathing Exercise',
      channel: 'Every Mind Matters',
      views: '645K views',
      time: '2:22',
      url: 'https://www.youtube.com/watch?v=aNXKjGFUlMs',
    },
    {
      title: 'Mindful Breathing Exercise',
      channel: 'Every Mind Matters',
      views: '645K views',
      time: '2:22',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      title: 'Take a deep breath',
      channel: 'Calm',
      views: '1.5M views',
      time: '3:08',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      title: 'Take a deep breath',
      channel: 'Calm',
      views: '1.5M views',
      time: '3:08',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
  ],
  'Calming Exercises': [
    {
      title: 'Mountain Meditation',
      channel: 'Calm',
      views: '2M views',
      time: '3:15',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      title: 'Sunset Stretch',
      channel: 'Calm',
      views: '1.2M views',
      time: '4:00',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      title: 'Breath Awareness',
      channel: 'Calm',
      views: '800K views',
      time: '2:50',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      title: 'Breath Awareness',
      channel: 'Calm',
      views: '800K views',
      time: '2:50',
      url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
  ],
};

export default function RelaxYourBodyPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Relax Your Body</h1>
      <input type="text" placeholder="Search" className={styles.searchBar} />

      {Object.keys(exercises).map((category) => (
        <div key={category} className={styles.categorySection}>
          <h2 className={styles.categoryTitle}>{category}</h2>
          <div className={styles.cardsContainer}>
            {exercises[category].map((video, index) => (
              <div key={index} className={styles.card}>
                <iframe
                  width="300"
                  height="170"
                  src={video.url}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <h3>{video.title}</h3>
                <p>{video.channel}</p>
                <p>
                  {video.views} • {video.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
