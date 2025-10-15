'use client';

import Link from 'next/link';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  return (
    <div className={styles.container}>
      {/* Custom login button */}
      <Link href="/login">
        <button className={styles.loginBtn}>Login</button>
      </Link>
    </div>
  );
}
