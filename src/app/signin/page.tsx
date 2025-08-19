"use client";

import React, { useState } from "react";
import styles from "./SignInPage.module.css";

const SignInPage: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }
        try {
            alert("Signed in!");
        } catch {
            setError("Sign in failed.");
        }
    };

    return (
        <div className={styles.container}>
  <h2>Sign In</h2>
  <form onSubmit={handleSubmit}>
    <div>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className={styles.inputField}
        required
      />
    </div>
    <div>
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className={styles.inputField}
        required
      />
    </div>
    {error && <div className={styles.error}>{error}</div>}
    <button type="submit" className={styles.button}>Sign In</button>
  </form>
</div>

    );
};

export default SignInPage;
