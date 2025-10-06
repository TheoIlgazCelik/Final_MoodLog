'use client';

import { useState, useEffect } from 'react';
import styles from './AffirmationGen.module.css';

export default function AffirmationGen() {
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAffirmation = async () => {
      try {
        const storedAffirmation = localStorage.getItem('dailyAffirmation');
        const storedDate = localStorage.getItem('dailyAffirmationDate');
        const today = new Date().toDateString();

        if (storedAffirmation && storedDate === today) {
          setAffirmation(storedAffirmation);
          setLoading(false);
          return;
        }

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messages: [
              {
                role: 'user',
                content: 'Generate a positive and empowering daily affirmation. Keep it short and impactful.',
              },
            ],
          }),
        });

        const data = await response.json();
        const newAffirmation = data.reply;

        localStorage.setItem('dailyAffirmation', newAffirmation);
        localStorage.setItem('dailyAffirmationDate', today);
        
        setAffirmation(newAffirmation);
      } catch (error) {
        console.error('Error fetching affirmation:', error);
        setAffirmation('I am capable of amazing things');
      } finally {
        setLoading(false);
      }
    };

    fetchAffirmation();
  }, []); // Empty dependency array means this runs once on component mount

   return (
    <div className={styles.quoteContainer}>
      <div className={styles.header}>Daily Reminder</div>
      {loading ? (
        <p className={styles.quote}>Loading your daily inspiration...</p>
      ) : (
        <p className={styles.quote}>{affirmation}</p>
      )}
    </div>
  );
}