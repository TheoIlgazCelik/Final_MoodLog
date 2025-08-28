"use client";

import React from "react";
import Link from "next/link";
import styles from "./JournalPage.module.css";
import JournalEditor from "../components/JournalEditor";

const JournalPage: React.FC = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>MoodLog Journal</h1>
            </header>
    
        <main className={styles.main}>
            <h2>Your Journal</h2>
            <p>Reflect on your day and track your mood</p>
            <div className={styles.journalEditor}>
                <JournalEditor />
            </div>
        </main>
        </div>
    );
};

export default JournalPage;
