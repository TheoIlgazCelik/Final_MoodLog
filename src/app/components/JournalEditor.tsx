'use client';

import React, { forwardRef, memo } from 'react';
import dynamic from 'next/dynamic';
import styles from './JournalEditor.module.css';

// Define the ref type for the RichTextEditor component
export type RichTextEditorHandle = {
  getContent: () => string;
  setContent: (delta: string) => void;
};

// Dynamically import Quill to avoid SSR issues
const QuillEditor = dynamic(
  () => import('./QuillEditor'),
  { 
    ssr: false,
    loading: () => <div className={styles.loading} style={{ height: '300px', border: '1px solid #ccc', borderRadius: '4px', padding: '12px' }}>Loading editor...</div>
  }
);

// Memoize QuillEditor to prevent re-renders when parent components update
const MemoizedQuillEditor = memo(QuillEditor);

const RichTextEditor = forwardRef<RichTextEditorHandle>((_, ref) => {
  return(
    <div className={styles.myQuillWrapper}>
      <MemoizedQuillEditor ref={ref} />
    </div>
  );
});

RichTextEditor.displayName = 'RichTextEditor';
export default RichTextEditor;

