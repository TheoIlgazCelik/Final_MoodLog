'use client';

import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import dynamic from 'next/dynamic';
import styles from './JournalEditor.module.css';

// Define the ref type for the RichTextEditor component
export type RichTextEditorHandle = {
  getContent: () => string;
};

// Dynamically import Quill to avoid SSR issues
const QuillEditor = dynamic(
  () => import('./QuillEditor'),
  { 
    ssr: false,
    loading: () => <div className={styles.loading} style={{ height: '300px', border: '1px solid #ccc', borderRadius: '4px', padding: '12px' }}>Loading editor...</div>
  }
);

const RichTextEditor = forwardRef<RichTextEditorHandle>((_, ref) => {
  return <QuillEditor ref={ref} />;
});

RichTextEditor.displayName = 'RichTextEditor';
export default RichTextEditor;

// 'use client';

// import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
// import Quill from 'quill';
// import 'quill/dist/quill.snow.css'; // Import Quill styles

// // Define the ref type for the RichTextEditor component
// export type RichTextEditorHandle = {
//   getContent: () => string;
// };

// const RichTextEditor = forwardRef<RichTextEditorHandle>((_, ref) => {
//   const editorRef = useRef<HTMLDivElement>(null);
//   const quillRef = useRef<Quill | null>(null);

//   useEffect(() => {
//     if (editorRef.current) {
//       quillRef.current = new Quill(editorRef.current, {
//         theme: 'snow',
//         modules: {
//           toolbar: [
//             [{ header: [1, 2, 3, false] }],
//             ['bold', 'italic', 'underline', 'strike'],
//             [{ list: 'ordered' }, { list: 'bullet' }],
//             ['link', 'image'],
//             ['clean'],
//           ],
//         },
//         placeholder: 'Write something...',
//       });
//     }

//     return () => {
//       quillRef.current = null; // Cleanup to avoid memory leaks
//     };
//   }, []);

//   // Expose the getContent function to the parent component
//   useImperativeHandle(ref, () => ({
//     getContent: () => {
//       if (quillRef.current) {
//         return quillRef.current.root.innerHTML; // Return the HTML content
//       }
//       return '';
//     },
//   }));

//   return <div ref={editorRef} style={{ height: '300px' }} />;
// });

// RichTextEditor.displayName = 'RichTextEditor';
// export default RichTextEditor;