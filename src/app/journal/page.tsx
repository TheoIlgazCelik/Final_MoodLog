"use client";

import React, { useRef } from "react";
import Link from "next/link";
import styles from "./JournalPage.module.css";
import JournalEditor, {RichTextEditorHandle} from "../components/JournalEditor";

const JournalPage: React.FC = () => {

    const quillRef = useRef<RichTextEditorHandle>(null);

    const entries = [
        {id: 1, title: "Test 1", date: "2024-10-01"},
        {id: 2, title: "Test 2", date: "2024-10-02"},
    ];

    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    const saveEntry = async () => {
        const title = (document.querySelector<HTMLInputElement>(`.${styles.titleInput}`))?.value ?? "";
        const content = quillRef.current?.getContent() ?? "";

        const res = await fetch('/api/journal', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'test@example.com', // hardcoded for now
                title: title,
                content,
            }),
        });

        const data = await res.json();
        if (data.success) {
            alert('Saved!');
            // optionally refresh entries in sidebar
        } else {
            alert('Failed to save entry');
        }

    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>MoodLog Journal</h1>
            </header>

            <div className = {styles.journalContent}>
                <aside className={`${styles.journalSidebar} ${sidebarOpen ? '' : styles.closed}`}>
                    <div className={styles.buttonDiv}>
                        <button onClick={toggleSidebar} className={styles.menuButton} aria-label="Menu">
                            {sidebarOpen ? (
                                <img src="/close-icon.svg" alt="" className={styles.hamburgerIcon} />
                            ) : (
                                <img src="/hamburger_icon.png" alt="" className={styles.hamburgerIcon} />
                            )}
                        </button>
                    </div>
                    {sidebarOpen &&
                        <div className={styles.sidebarContent}>
                            <div className={styles.sidebarHeader}>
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
                        </div>
                    }
                    
                                       
                </aside>
                <main className={styles.main}>
                    <h2>Your Journal</h2>
                    <p>Reflect on your day and track your mood</p>
                    <div className={styles.journalEditor}>
                        <div className={styles.journalEditorHeader}>
                            <textarea placeholder="Title" className={styles.titleInput} />
                            <button className={styles.saveBtn} onClick={saveEntry}>Save</button>
                        </div>
                        <JournalEditor ref={quillRef}/>
                    </div>
                </main>

            </div>
            
        </div>
    );
};

export default JournalPage;
