'use client';

import { useState, useEffect } from 'react';
import styles from './AffirmationGen.module.css';

export default function AffirmationGen() {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messages: [
              {
                role: 'user',
                content: 'Generate an inspiring quote for the day. Keep it short and impactful.',
              },
            ],
          }),
        });

        const data = await response.json();
        setQuote(data.reply);
      } catch (error) {
        console.error('Error fetching quote:', error);
        setQuote('Error loading daily quote');
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, []); // Empty dependency array means this runs once on component mount

   return (
    <div className={styles.quoteContainer}>
      <div className={styles.header}>Daily Reminder</div>
      {loading ? (
        <p className={styles.quote}>Loading your daily inspiration...</p>
      ) : (
        <p className={styles.quote}>{quote}</p>
      )}
    </div>
  );
}