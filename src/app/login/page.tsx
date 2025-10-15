"use client";

import React, { useActionState, useState } from "react";
import styles from "./LoginPage.module.css";
import frontPage from "@/app/assets/frontPage.svg";


import Link from "next/link";

import { login } from "@/app/actions/auth";

export default function LoginPage() {
  // state: result of login action
  const [state, loginAction] = useActionState(login, null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className={styles.card}>
      <form action={loginAction} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <div className={styles.inputWrapper}>
            <span className={styles.icon}>
              <svg width="20" height="20" fill="none">
                <path
                  d="M2 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4zm2 0v.01L10 10l6-5.99V4H4zm0 2.41V16h12V6.41l-6 5.99-6-5.99z"
                  fill="#888"
                />
              </svg>
            </span>{" "}
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.inputField}
              required
            />
          </div>

          {!!state?.errors.email && (
            <ul className={styles.error}>
              {state.errors.email.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <div className={styles.inputWrapper}>
            <span className={styles.icon}>
              <svg width="20" height="20" fill="none">
                <path
                  d="M5 8V6a5 5 0 0 1 10 0v2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zm2-2a3 3 0 0 1 6 0v2H7V6zm-2 4v6h10v-6H5zm5 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"
                  fill="#888"
                />
              </svg>
            </span>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.inputField}
              required
            />
          </div>
          {!!state?.errors.password && (
            <ul className={styles.error}>
              {state.errors.password.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>

        <button type="submit" className={styles.button}>
          Log In <span className={styles.arrow}>&rarr;</span>
        </button>
      </form>

      <p>
        Don&apos;t have an account? <Link href="/signup">Signup</Link>
      </p>
    </div>
  );
}
