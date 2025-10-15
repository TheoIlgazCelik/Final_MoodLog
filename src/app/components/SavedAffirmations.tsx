"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./SavedAffirmations.module.css";

interface Affirmation {
  id: number;
  text: string;
  dateAdded: string;
}

export default function SavedAffirmationsClient({
  initialAffirmations,
}: {
  initialAffirmations: Affirmation[];
}) {
  const [affirmations, setAffirmations] = useState(initialAffirmations);

  async function deleteAffirmation(text: string) {
    try {
      const res = await fetch("/api/affirmations", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Failed to delete affirmation");

      setAffirmations((prev) => prev.filter((a) => a.text !== text));
    } catch (error) {
      console.error("Error deleting affirmation:", error);
      alert("Could not delete affirmation. Try again.");
    }
  }

  return (
    <main className={styles.profileBox}>
      <h1 className={styles.profileHeader}>Your Saved Affirmations</h1>

      {affirmations.length === 0 ? (
        <p>You haven’t saved any affirmations yet.</p>
      ) : (
        <ul>
          {affirmations.map((a) => (
            <li key={a.id}>
              <div className={styles.affirmationWrapper}>
                <div className={styles.affirmationText}>
                  <p>{a.text}</p>
                  <p className={styles.savedDate}>
                    Saved on {new Date(a.dateAdded).toLocaleDateString()}
                  </p>
                </div>
                <Image
                  src="/delete.png"
                  alt="Delete"
                  width={20}
                  height={20}
                  className={styles.deleteButton}
                  onClick={() => {
                    if(window.confirm("Are you sure you want to delete this affirmation?")){
                        deleteAffirmation(a.text)
                    }
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.editButton}>
        <Link href="/details">← Back to profile</Link>
      </div>
    </main>
  );
}
