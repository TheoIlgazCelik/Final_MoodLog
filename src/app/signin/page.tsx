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
            <h2 className={styles.title}>Welcome back</h2>
            <p className={styles.subtitle}>Enter your credentials to access your account</p>
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>Email address</label>
                    <div className={styles.inputWrapper}>
                        <span className={styles.icon}>
                            {/* Email icon (SVG or font icon) */}
                            <svg width="20" height="20" fill="none"><path d="M2 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4zm2 0v.01L10 10l6-5.99V4H4zm0 2.41V16h12V6.41l-6 5.99-6-5.99z" fill="#888"/></svg>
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
                            {/* Password icon (SVG or font icon) */}
                            <svg width="20" height="20" fill="none"><path d="M5 8V6a5 5 0 0 1 10 0v2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zm2-2a3 3 0 0 1 6 0v2H7V6zm-2 4v6h10v-6H5zm5 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" fill="#888"/></svg>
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
                            {/* Eye icon for show/hide password (optional) */}
                            <svg width="20" height="20" fill="none"><path d="M10 4c-4 0-7 3.5-7 6s3 6 7 6 7-3.5 7-6-3-6-7-6zm0 10c-3.3 0-6-2.7-6-4s2.7-4 6-4 6 2.7 6 4-2.7 4-6 4zm0-7a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#888"/></svg>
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
                <div className={styles.divider}>
                    <span>OR CONTINUE WITH</span>
                </div>
                <div className={styles.socialRow}>
                    <button type="button" className={styles.socialButton}>
                        <span className={styles.socialIcon}>
                            {/* Google icon */}
                            <svg width="20" height="20" fill="none"><path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.41a4.63 4.63 0 0 1-2.01 3.04v2.52h3.24c1.9-1.75 2.96-4.33 2.96-7.35z" fill="#4285F4"/><path d="M10 20c2.7 0 4.97-.89 6.63-2.41l-3.24-2.52c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.76-5.59-4.13H1.99v2.59A10 10 0 0 0 10 20z" fill="#34A853"/><path d="M4.41 12.9A5.98 5.98 0 0 1 4 10c0-.99.18-1.94.41-2.9V4.51H1.99A10 10 0 0 0 0 10c0 1.64.4 3.19 1.11 4.49l2.3-1.59z" fill="#FBBC05"/><path d="M10 3.96c1.47 0 2.8.51 3.84 1.51l2.88-2.88C14.97 1.09 12.7 0 10 0A10 10 0 0 0 1.99 4.51l2.42 1.59C5.2 5.72 7.4 3.96 10 3.96z" fill="#EA4335"/></svg>
                        </span>
                        Google
                    </button>
                    <button type="button" className={styles.socialButton}>
                        <span className={styles.socialIcon}>
                            {/* Facebook icon */}
                            <svg width="20" height="20" fill="none"><path d="M20 10c0-5.52-4.48-10-10-10S0 4.48 0 10c0 5 3.66 9.13 8.44 9.88v-6.99H5.9V10h2.54V7.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56V10h2.78l-.44 2.89h-2.34v6.99C16.34 19.13 20 15 20 10z" fill="#1877F3"/><path d="M13.56 12.89l.44-2.89h-2.78V8.12c0-.79.39-1.56 1.63-1.56h1.26V4.11s-1.14-.2-2.23-.2c-2.28 0-3.77 1.39-3.77 3.89V10H5.9v2.89h2.54v6.99c.51.08 1.03.12 1.56.12s1.05-.04 1.56-.12v-6.99h2.34z" fill="#fff"/></svg>
                        </span>
                        Facebook
                    </button>
                </div>
                <div className={styles.footer}>
                    <span>Don't have an account? </span>
                    <a href="#" className={styles.createLink}>Create account</a>
                </div>
            </form>
        </div>
    );
};

export default SignInPage;