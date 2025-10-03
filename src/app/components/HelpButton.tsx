"use client";
import Link from "next/link";
import styles from "./HelpButton.module.css";

export default function HelpButton() {
  return (
    <Link
      href="/user-manual.html"
      target="_blank"
      title="Open User Manual"
      className={styles.helpButton}
    >
      ?
    </Link>
  );
}
