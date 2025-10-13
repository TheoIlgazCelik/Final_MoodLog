"use client";

import React, {
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import styles from "./QuillEditor.module.css";

export type RichTextEditorHandle = {
  getContent: () => string;
  setContent: (delta: string) => void;
};

const QuillEditor = forwardRef<RichTextEditorHandle>((_, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    // Prevent double initialization in StrictMode
    if (initializedRef.current) return;
    
    const container = containerRef.current;
    if (!container) return;

    // Clear any existing content (in case of remount)
    container.innerHTML = '<div></div>';
    const editorDiv = container.firstChild as HTMLDivElement;

    quillRef.current = new Quill(editorDiv, {
      theme: "snow",
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
          ["clean"],
        ],
      },
      placeholder: "What's on your mind?",
    });

    initializedRef.current = true;

    return () => {
      // Don't clean up on unmount in dev mode (StrictMode)
      // The ref check will prevent re-initialization
    };
  }, []);

  useImperativeHandle(ref, () => ({
    getContent: () => {
      if (quillRef.current) {
        return JSON.stringify(quillRef.current.getContents());
      }
      return "";
    },
    setContent: (delta: string) => {
      if (quillRef.current) {
        try {
          if (!delta) {
            quillRef.current.setContents([]);
          } else {
            const parsed = JSON.parse(delta);
            quillRef.current.setContents(parsed);
          }
        } catch (e) {
          console.error("Invalid delta JSON:", e);
        }
      }
    },
  }));

  return (
    <div className={styles.myQuillWrapper}>
      <div ref={containerRef} />
    </div>
  );
});

QuillEditor.displayName = "QuillEditor";
export default QuillEditor;