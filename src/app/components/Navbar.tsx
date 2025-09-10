'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul>
        <li>
          <Link href="/relax-your-body">Relax Your Body</Link>
        </li>
        <li>
          <Link href="/about">AI Buddy</Link>
        </li>
        <li>
          <Link href="/details">Journal Entry</Link>
        </li>
        <li>
          <Link href="/contact">Calming Sounds</Link>
        </li>
        <li>
          <Link href="/contact">Mood Log</Link>
        </li>
      </ul>
    </nav>
  );
}
