"use client";

import React from "react";
import Link from "next/link";
import styles from "./JournalPage.module.css";
import JournalEditor from "../components/JournalEditor";

const JournalPage: React.FC = () => {

    const entries = [
        {id: 1, title: "Test 1", date: "2024-10-01"},
        {id: 2, title: "Test 2", date: "2024-10-02"},
    ];

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>MoodLog Journal</h1>
            </header>

            <div className = {styles.journalContent}>
                <aside className={styles.journalSidebar}>
                    <div className={styles.sidebarHeader}>
                        {/* <button className={styles.menuButton}>
                            <img src=""
                        </button> */}
                        <button className={styles.newEntryBtn}>New Entry</button>
                        <h3>Entries</h3>
                    </div>
                    <div className={styles.entriesList}>
                        {entries.length === 0 ? (
                            <p className={styles.noEntries}>No journal entries yet.</p>
                        ) : (
                            entries.map(entry => (
                                <div key={entry.id} className={styles.entryItem}>
                                    <h4>{entry.title || "Untitled"}</h4>
                                    <p>{entry.date}</p>
                                </div>
                            ))
                        )}
                    </div>                    
                </aside>
                <main className={styles.main}>
                    <h2>Your Journal</h2>
                    <p>Reflect on your day and track your mood</p>
                    <div className={styles.journalEditor}>
                        <div className={styles.journalEditorHeader}>
                            <textarea placeholder="Title" className={styles.titleInput} />
                            <button className={styles.saveBtn}>Save</button>
                        </div>
                        <JournalEditor />
                    </div>
                </main>

            </div>
            
        </div>
    );
};

export default JournalPage;
