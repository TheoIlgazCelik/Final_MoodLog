// Navbar.tsx (server component)
import Link from "next/link";
import { getUser } from "@/lib/dal";
import LogoutButton from "./LogoutButton";
import styles from "./Navbar.module.css";

export default async function Navbar() {
  const user = await getUser(); // allowed in server component

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <Link href="/">MoodLog</Link>
      </div>

      <ul className={styles.links}>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/relax-your-body">Relax Your Body</Link></li>
        <li><Link href="/chatbot">AI Buddy</Link></li>
        <li><Link href="/journal">Journal Entry</Link></li>
        <li><Link href="/calming-sounds">Calming Sounds</Link></li>
        <li><Link href="/mood-log">Mood Log</Link></li>
      </ul>

      <div className={styles.right}>
        {user ? (
          <>
            <Link href="/details" className={styles.link}>Edit Name</Link>
            <LogoutButton />
          </>
        ) : (
          <Link href="/login" className={styles.link}>Login</Link>
        )}
      </div>
    </nav>
  );
}
