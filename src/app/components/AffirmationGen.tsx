'use client';

import { useState, useEffect } from 'react';
import styles from './AffirmationGen.module.css';
import Image from 'next/image';

/* AI generated daily affirmation */ 
export default function AffirmationGen() {
  const [affirmation, setAffirmation] = useState('');
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  /* Function to add/remove the affirmation to/from the users favourite affirmations */
  const saveAffirmation = async (affirmation: string) => {
    const nextSaved = !saved;
    setSaved(nextSaved);
    if(nextSaved){
      // add affirmation to the affirmations table
      try {
        const response = await fetch('/api/affirmations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: affirmation}),
        });

        if (!response.ok) {
          console.error('Failed to save affirmation');
        } else {
          alert("Saved!")
        }
      } catch (err) {
        console.error('Error saving affirmation:', err);
      }
      
    } else {
      // remove affirmation from the affirmations table where the text = affirmations...
      try {
        const response = await fetch('/api/affirmations', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: affirmation})
        });

        if(!response.ok){
          console.error('Failed to remove affirmation');
        } else {
          alert("removed")
        }
      } catch (err) {
        console.error('Error deleting affirmation:', err);
      }
    }
  };

  // When component first loads, get AI to generate it and set the local state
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

  useEffect(() => {
    const isSaved = async () => {
      try {
        const res = await fetch(`/api/affirmations/check?text=${encodeURIComponent(affirmation)}`);
        if(!res.ok){ // if affirmation not in the user's saved affirmations, set saved to false
          return;
        } 
        const data = await res.json();
        setSaved(data.saved);// set the saved value to whatever the endpoint returns
      } catch (err) {
        console.error("Error checking saved status: ", err);
      }
      
    }

    isSaved();
  }, [affirmation])

   return (
    <div className={styles.quoteContainer}>
      <div className={styles.header}>Daily Reminder</div>
      {loading ? (
        <p className={styles.quote}>Loading your daily inspiration...</p>
      ) : (
        <div className={styles.quoteWrapper}>
        <p className={styles.quote}>{affirmation}</p>
        <button className={styles.saveAffirmationButton} onClick={() => saveAffirmation(affirmation)}>
          <Image 
            className={styles.saveIcon}
            src={saved ? "/saved-icon.png" : "/save-icon.png"}
            alt={saved ? "unsave" : "save" }
            width={20}
            height={20}
          />
        </button>
        </div>
      )}
    </div>
  );
}