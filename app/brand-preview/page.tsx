import type { Metadata } from "next";
import Link from "next/link";
import HeraldWordmark from "@/components/experience/HeraldWordmark";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Herald — Brand in the product",
  robots: { index: false, follow: false },
};
function AppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#244f3e" />
      <path
        d="M14 9h5v14c2-3 4-4 7-4 6 0 9 4 9 10v10h-5V29c0-4-2-6-5-6-4 0-6 3-6 7v9h-5Z"
        fill="#e4edce"
      />
    </svg>
  );
}
function MenuIcon({ index }: { index: number }) {
  const paths = [
    "M4 3v17h17M8 14V9m5 7V5m5 7V8",
    "m3 8 9-5 9 5H3Zm3 3v7m6-7v7m6-7v7M3 21h18",
    "M4 4h16v12H9l-5 4V4Z",
    "M12 8v5m0 3v1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18",
    "M6 3h9l4 4v14H6V3Zm9 0v5h4M9 12h7m-7 4h7",
    "M4 5h16v16H4V5Zm0 5h16M8 2v6m8-6v6",
  ];
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={paths[index % paths.length]}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Sidebar({ business = false }: { business?: boolean }) {
  const items = business
    ? ["Overview", "My banks", "Messages", "Verification", "Documents", "Calendar"]
    : ["Portfolio", "Companies", "Messages", "Action Center", "Documents", "Calendar"];
  return (
    <article className={styles.product}>
      <div className={styles.browserTab}>
        <AppIcon size={16} />
        <span>{business ? "Herald for Business" : "Herald for Banks"}</span>
        <span>×</span>
      </div>
      <div className={styles.productBody}>
        <aside className={styles.sidebar}>
          <div
            className={styles.wordmark}
            role="img"
            aria-label={business ? "herald for business" : "herald"}
          >
            <HeraldWordmark />
            {business && <span className={styles.subtitle}>for business</span>}
          </div>
          <ul>
            {items.map((item, index) => (
              <li className={index === 1 ? styles.active : undefined} key={item}>
                <MenuIcon index={index} />
                <span>{item}</span>
                {item === "Action Center" && <small>6</small>}
              </li>
            ))}
          </ul>
          <div className={styles.user}>
            <span>AT</span>
            <div>
              Alex Taylor<small>{business ? "Company workspace" : "Bank workspace"}</small>
            </div>
          </div>
        </aside>
        <div className={styles.canvas} aria-hidden="true">
          <span>{business ? "Your banking relationships" : "Company overview"}</span>
          <div className={styles.mockHeading} />
          <div className={styles.mockLine} />
          <div className={styles.mockCard}>
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </article>
  );
}
export default function BrandPreview() {
  return (
    <main className={styles.page}>
      <header>
        <Link href="/login-preview">← Back to sign-in preview</Link>
        <span>HERALD / BRAND STUDY</span>
      </header>
      <div className={styles.intro}>
        <span>ONE IDENTITY, AT EVERY SCALE</span>
        <h1>
          The name stays.
          <br />
          The expression comes together.
        </h1>
        <p>
          Proposed browser icon and sidebar signatures. Layout previews only — the applications have
          not been changed.
        </p>
      </div>
      <section className={styles.iconStudy} aria-labelledby="icon-title">
        <div>
          <h2 id="icon-title">One compact mark.</h2>
          <p>
            The lowercase h, simplified for browser tabs.
            <br />
            The full name belongs in the sidebar.
          </p>
        </div>
        <div className={styles.bigIcon}>
          <AppIcon size={88} />
        </div>
        <div className={styles.sizes}>
          {[16, 24, 32].map((size) => (
            <div key={size}>
              <AppIcon size={size} />
              <span>{size} px</span>
            </div>
          ))}
        </div>
        <div className={styles.dark}>
          <AppIcon size={16} />
          <span>Herald for Banks</span>
          <span>×</span>
        </div>
      </section>
      <div className={styles.examples}>
        <section>
          <div className={styles.label}>01 / BANK WORKSPACE</div>
          <Sidebar />
          <p>Full wordmark, in the existing menu. No extra badge or subtitle needed.</p>
        </section>
        <section>
          <div className={styles.label}>02 / COMPANY WORKSPACE</div>
          <Sidebar business />
          <p>The same wordmark. “for business” is a quiet, secondary descriptor.</p>
        </section>
      </div>
      <footer>Shared icon · Shared wordmark · Distinct workspace titles</footer>
    </main>
  );
}
