import Link from "next/link";
import { getUser } from "@/lib/dal";
import styles from "./Navbar.module.css";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const user = await getUser();

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}></div>

      <ul className={styles.links}>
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
      </ul>

      {user ? (
        // Only show 3-dot menu
        <NavbarClient />
      ) : (
        <div className={styles.right}>
          <Link href="/login" className={styles.link}>
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
