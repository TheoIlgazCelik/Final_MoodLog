"use client";

import React, { useRef, useState, useEffect } from "react";
import styles from "./JournalPage.module.css";
import JournalEditor, {  RichTextEditorHandle, } from "../components/JournalEditor";
import Image from 'next/image';

type JournalEntry = {
  id: number;
  title: string;
  text: string;
  createdAt: string;
}

/* Journal page, uses the Quill rich text editor */
const JournalPage: React.FC = () => {
  const quillRef = useRef<RichTextEditorHandle>(null);

  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentEntry, setCurrent] = useState<JournalEntry | null>(null); 
  const [currentPage, setCurrentPage] = useState(1);

  const formattedJournals = journals.map(entry => {
    const date = new Date(entry.createdAt);
    const formattedDate = date.toLocaleDateString("en-GB");
    return { ...entry, formattedDate };
  });

  const entriesPerPage = 6;
  const totalPages = Math.ceil(formattedJournals.length / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentEntries = formattedJournals.slice(startIndex, endIndex);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  /* Run when page first mounts to fetch the users existing journal entries */
  useEffect(() => {
    const fetchJournals = async () => {
        try{
            const res = await fetch("/api/journal")
            if(!res.ok){
                throw new Error(`Error fetching journal entries: ${res.statusText}`);
            }
            const data: JournalEntry[] = await res.json();
            setJournals(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    fetchJournals();
  }, []);

  if(loading) return <p> Loading... </p>;
  
  /* Function to save a journal entry */
  const saveEntry = async (fromNew: boolean) => {
    const title =
      document.querySelector<HTMLInputElement>(`.${styles.titleInput}`)
        ?.value ?? "";
    const content = quillRef.current?.getContent() ?? "";

    const res = await fetch("/api/journal", {
      method: currentEntry ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: currentEntry?.id,
        title: title,
        content,
      }),
    });

    const data = await res.json();
    if (data.success) {
        if (currentEntry) {
            if(!fromNew){
              alert("Updated!");
            }
            setJournals(prev =>
                prev.map(j => (j.id === data.entry.id ? data.entry : j))
            );
        } else {
            if(!fromNew){
              alert("Saved!");
            }
            setJournals(prev => [data.entry, ...prev]);
            setCurrent(data.entry);
        }
    } else {
        alert("Failed to save entry");
    }

  };

  /* Function to load an existing journal entry into the text editor */
  const loadEntry = async (entry: JournalEntry) => {
    setCurrent(entry);
    quillRef.current?.setContent(entry.text);
    const titleInput = document.querySelector<HTMLInputElement>(`.${styles.titleInput}`);
    if (titleInput) titleInput.value = entry.title || "";
  }

  /* Function to create a new journal entry */
  const newEntry = async () => {
    const titleInput = document.querySelector<HTMLInputElement>(`.${styles.titleInput}`);
    const content = (quillRef.current?.getContent() ?? "").trim();
    const title = (titleInput?.value || "").trim();

    if ( title || content ) {
        await saveEntry(true);
    }

    if (titleInput) titleInput.value = "";
    quillRef.current?.setContent("");
    setCurrent(null)

  }

  /* Function to delete a journal entry */
  const deleteEntry = async (entryId: number) => {
    const titleInput = document.querySelector<HTMLInputElement>(`.${styles.titleInput}`);

    //if the entry to delete is the one you're currently editing, clear the editor and set current to null
    if(currentEntry && currentEntry.id == entryId){
      if (titleInput) titleInput.value = "";
      quillRef.current?.setContent("");
      setCurrent(null)
    }

    const res = await fetch('/api/journal', {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: entryId
      }),
    })

    if(!res.ok){
      throw new Error(`Error deleting entry: ${res.statusText}`);
    } else {
      console.log(`Deleted entry: ${entryId}`);
    }

    const data = await res.json();
    if (data.success) {
        setJournals((prev) => prev.filter((j) => j.id !== entryId));
    }
  }

  /* Page browsing functions for pagination */
  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>MoodLog Journal</h1>
      </header>

      <div className={styles.journalContent}>

        {/* Sidebar containing all of the users journal entries */}
        <aside
          className={`${styles.journalSidebar} ${sidebarOpen ? "" : styles.closed}`}
        >
          <div className={styles.buttonDiv}>
            <button
              onClick={toggleSidebar}
              className={styles.menuButton}
              aria-label="Menu"
            >
              {sidebarOpen ? (
                <Image
                  src="/close-icon.svg"
                  width={20}
                  height={20}
                  alt=""
                  className={styles.hamburgerIcon}
                />
              ) : (
                <Image
                  src="/Hamburger-icon.png"
                  width={20}
                  height={20}
                  alt=""
                  className={styles.hamburgerIcon}
                />
              )}
            </button>
          </div>
          {sidebarOpen && (
            <div className={styles.sidebarContent}>
              <div className={styles.sidebarHeader}>
                <button className={styles.newEntryBtn} onClick={newEntry}>New Entry</button>
                <h3>Entries</h3>
              </div>
              <div className={styles.entriesList}>
                {currentEntries.length === 0 ? (
                  <p className={styles.noEntries}>No journal entries yet.</p>
                ) : (
                  currentEntries.map((entry) => (
                    <div key={entry.id} className={styles.entryItem}>
                      <div className={styles.entryDetails} onClick={() => loadEntry(entry)}>
                        <h4>{entry.title || "Untitled"}</h4>
                        <p>{entry.formattedDate}</p>
                      </div>
                      <Image
                        src="/delete.png" 
                        alt="del" 
                        width={20}
                        height={20}
                        className={styles.deleteButton} 
                        onClick={() => {
                          if(window.confirm("Are you sure you want to delete this entry?")){
                            deleteEntry(entry.id)
                          }
                        }}
                      />
                    </div>
                  ))
                )}
              </div>
              <div className={styles.pagination}>
                <button
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className={styles.pageButton}
                >
                  <Image 
                    src="/left-arrow.png"
                    alt="left arrow"
                    width={20}
                    height={20}
                  />
                </button>
                <span className={styles.pageNumber}>{currentPage} / {totalPages}</span>
                <button
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className={styles.pageButton}
                >
                  <Image 
                    src="/right-arrow.png"
                    alt="right arrow"
                    width={20}
                    height={20}
                  />
                </button>
              </div>
            </div>
          )}
        </aside>

        {/* The journal main area, loads JournalEditor for the text editor */}
        <main className={styles.main}>
          <h2>Your Journal</h2>
          <p>Reflect on your day and track your mood</p>
          <div className={styles.journalEditor}>
            <div className={styles.journalEditorHeader}>
              <textarea placeholder="Title" className={styles.titleInput} />
              <button className={styles.saveBtn} onClick={() => saveEntry(false)}>
                Save
              </button>
            </div>
            <JournalEditor ref={quillRef} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default JournalPage;
