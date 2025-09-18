'use client';

import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import styles from './QuillEditor.module.css';

export type RichTextEditorHandle = {
    getContent: () => string;
};

const QuillEditor = forwardRef<RichTextEditorHandle>((_, ref) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const quillRef = useRef<Quill | null>(null);

    useEffect(() => {
        if (editorRef.current && !quillRef.current) {
        
            editorRef.current.innerHTML = ''; // Clear any existing content

            quillRef.current = new Quill(editorRef.current, {
                theme: 'snow',
                modules: {
                    toolbar: [
                        [{ header: [1, 2, 3, false] }],
                        ['bold', 'italic', 'underline', 'strike'],
                        [{ list: 'ordered' }, { list: 'bullet' }],
                        ['link'],
                        ['clean'],
                    ],
                },
                placeholder: 'What\'s on your mind?',
            });
        }

        return () => {
            if (quillRef.current && editorRef.current) {
                editorRef.current.innerHTML = '';
                quillRef.current = null;
            }
        };
    }, []);

    useImperativeHandle(ref, () => ({
        getContent: () => {
            if (quillRef.current) {
                return JSON.stringify(quillRef.current.getContents());
            }
            return '';
        },
        setContent: (delta: string) => {
            if (quillRef.current) {
                try{
                    if(!delta){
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

    return <div ref={editorRef} className={styles.quillEditor}/>;
});

QuillEditor.displayName = 'QuillEditor';
export default QuillEditor;