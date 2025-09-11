'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/relax-your-body">Relax Your Body</Link>
        </li>
        <li>
          <Link href="/chatbot">AI Buddy</Link>
        </li>
        <li>
          <Link href="/journal">Journal Entry</Link>
        </li>
        <li>
          <Link href="/calming-sounds">Calming Sounds</Link>
        </li>
        <li>
          <Link href="/mood-log">Mood Log</Link>
        </li>
      </ul>
    </nav>
  );
}
