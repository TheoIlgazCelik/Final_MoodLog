import Link from "next/link";
import { getUser } from "@/lib/dal";
import styles from "./Navbar.module.css";
import NavbarClient from "./NavbarClient";
import waveGif from "../assets/wave.gif";
import Image from "next/image";

export default async function Navbar() {
  const user = await getUser();

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}></div>
      <div className={styles.left}></div>

        <Image
          src={waveGif.src}
          alt="wave"
          unoptimized
          className="welcome-gif"
          width={200}
          height={200}
        />

      {/* Only show main tabs if user is logged in */}
      {user && (
        <ul className={styles.links}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/relax-your-body">Relax Your Body</Link></li>
          <li><Link href="/chatbot">AI Buddy</Link></li>
          <li><Link href="/journal">Journal Entry</Link></li>
          <li><Link href="/calming-sounds">Calming Sounds</Link></li>
        </ul>
      )}

      {/* Right side: show login if logged out, or menu if logged in */}
      <div className={styles.right}>
        {user ? (
          <NavbarClient />
        ) : (
          <Link href="/login" className={styles.link}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
