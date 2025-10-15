"use client";
import { useState } from "react";
import Link from "next/link";
import LogoutButton from "./LogoutButton";
import styles from "./Navbar.module.css";

export default function NavbarClient() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.right}>
      <div className={styles.dropdown}>
        <button
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          id="dropdown-menu"
        >
          ⋮
        </button>

        {open && (
          <div className={styles.dropdownContent}>
            <Link href="/details">Profile</Link>
            <LogoutButton />
          </div>
        )}
      </div>
    </div>
  );
}
