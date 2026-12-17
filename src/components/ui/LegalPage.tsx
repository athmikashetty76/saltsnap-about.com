import type { ReactNode } from "react";
import styles from "./PolicyReading.module.css";

export function LegalPage({ title, updated, children, eyebrow = "Trust & transparency" }: { title: string; updated: string; children: ReactNode; eyebrow?: string }) {
  return <article className={`container-site ${styles.plainPolicy} ${styles.plainLegal}`}>
    <header className={styles.plainHeader}>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="font-display text-h2 mt-3">{title}</h1>
      <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>
    </header>
    <div className={`${styles.plainBody} ${styles.prose} ${styles.plainShort}`}>{children}</div>
  </article>;
}
