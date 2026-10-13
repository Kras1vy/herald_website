"use client";
import Link from "next/link";
import { useState } from "react";
import HeraldWordmark from "@/components/experience/HeraldWordmark";
import styles from "./preview.module.css";

export default function LoginPreview() {
  const [visible, setVisible] = useState(false);
  const [notice, setNotice] = useState("");
  return (
    <main className={styles.page}>
      <div className={styles.previewBar}>
        <span>
          <i /> SIGN-IN DESIGN PREVIEW
        </span>
        <Link href="/banks">
          Back to the website <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <header className={styles.masthead}>
        <Link href="/banks" className={styles.wordmark} aria-label="Herald website">
          <HeraldWordmark />
        </Link>
        <span className={styles.workspace}>Bank workspace</span>
      </header>
      <div className={styles.layout}>
        <div className={styles.spine} aria-hidden="true">
          <span>HERALD</span>
        </div>
        <section className={styles.formSide} aria-labelledby="login-title">
          <div className={styles.formWrap}>
            <div className={styles.sectionLabel}>
              <span /> ACCOUNT ACCESS <span />
            </div>
            <h1 id="login-title">Sign in.</h1>
            <p className={styles.intro}>Access your bank workspace.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setNotice("This is a design preview. No sign-in request was sent.");
              }}
            >
              <label htmlFor="preview-email">Work email</label>
              <input
                id="preview-email"
                type="email"
                value="alex@example.com"
                readOnly
                autoComplete="off"
                aria-describedby="preview-note"
              />
              <div className={styles.passwordLabel}>
                <label htmlFor="preview-password">Password</label>
                <button
                  type="button"
                  onClick={() =>
                    setNotice(
                      "Password recovery will use your existing Herald sign-in service. This preview does not send email.",
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>
              <div className={styles.passwordField}>
                <input
                  id="preview-password"
                  type={visible ? "text" : "password"}
                  value="demo-password"
                  readOnly
                  autoComplete="off"
                  aria-describedby="preview-note"
                />
                <button
                  type="button"
                  onClick={() => setVisible(!visible)}
                  aria-label={visible ? "Hide sample password" : "Show sample password"}
                  aria-pressed={visible}
                  aria-controls="preview-password"
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                    <circle cx="12" cy="12" r="3" />
                    {visible && <path d="m4 3 16 18" />}
                  </svg>
                </button>
              </div>
              <button className={styles.submit} type="submit">
                Sign in
              </button>
              <p className={styles.previewNote} id="preview-note">
                Sample credentials · Preview only. No real sign-in.
              </p>
              <output className={styles.notice}>{notice}</output>
            </form>
            <div className={styles.accessNote}>
              <span aria-hidden="true">↳</span>
              <p>
                New to this workspace?
                <br />
                <span>Use your invitation or contact your bank’s administrator.</span>
              </p>
            </div>
          </div>
          <footer className={styles.footer}>
            <span>© {new Date().getFullYear()} Herald Labs</span>
            <div>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}
