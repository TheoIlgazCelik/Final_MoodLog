"use client";

import React, { useState } from "react";
import styles from "./SignInPage.module.css";

const SignInPage: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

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
        <div className={styles.card}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>Email address</label>
                    <div className={styles.inputWrapper}>
                        <span className={styles.icon}>
                            <svg width="20" height="20" fill="none">
                                <path d="M2 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4zm2 0v.01L10 10l6-5.99V4H4zm0 2.41V16h12V6.41l-6 5.99-6-5.99z" fill="#888"/>
                            </svg>
                        </span>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className={styles.inputField}
                            required
                        />
                    </div>
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>Password</label>
                    <div className={styles.inputWrapper}>
                        <span className={styles.icon}>
                            <svg width="20" height="20" fill="none">
                                <path d="M5 8V6a5 5 0 0 1 10 0v2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zm2-2a3 3 0 0 1 6 0v2H7V6zm-2 4v6h10v-6H5zm5 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" fill="#888"/>
                            </svg>
                        </span>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className={styles.inputField}
                            required
                        />
                        <span className={styles.eyeIcon}>
                            <svg width="20" height="20" fill="none">
                                <path d="M10 4c-4 0-7 3.5-7 6s3 6 7 6 7-3.5 7-6-3-6-7-6zm0 10c-3.3 0-6-2.7-6-4s2.7-4 6-4 6 2.7 6 4-2.7 4-6 4zm0-7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#888"/>
                            </svg>
                        </span>
                    </div>
                </div>
                <div className={styles.optionsRow}>
                    <label className={styles.checkboxLabel}>
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={e => setRememberMe(e.target.checked)}
                        />
                        Remember me
                    </label>
                    <a href="#" className={styles.forgotLink}>Forgot password?</a>
                </div>
                {error && <div className={styles.error}>{error}</div>}
                <button type="submit" className={styles.button}>
                    Sign in <span className={styles.arrow}>&rarr;</span>
                </button>
            </form>
        </div>
    );
};

export default SignInPage;
