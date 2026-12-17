import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/work";
import { getCampaignReels } from "@/content/campaigns";
import styles from "./CaseStudyCard.module.css";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const reel = getCampaignReels(study.slug)[0];
  const logo = study.image.startsWith("/brands/");
  return (
    <Link href={`/case-studies/${study.slug}`} className={styles.card}>
      <span className={styles.artwork}>
        {study.image ? (
          <span className={logo ? styles.logo : styles.photo} style={study.slug === "byg-brewski" ? { background: "#fff", borderRadius: 8 } : undefined}>
            <Image src={study.image} alt={logo ? `${study.client} logo` : ""} data-brand={study.slug} fill sizes="(max-width: 640px) 65vw, 240px" style={{ objectFit: logo ? "contain" : "cover" }} />
          </span>
        ) : <span className={styles.wordmark}>{study.client}</span>}
      </span>
      <span className={styles.content}>
        <span className={styles.category}>{study.category}</span>
        <span className={styles.client}>{study.client}{study.illustrativeImage ? " · Illustrative image" : ""}</span>
        <span className={styles.title}>{study.title}</span>
        <span className={styles.cta}>View case study <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></span>
      </span>
      {reel && <span className={styles.reel}><Image src={reel.thumbnail} alt={reel.title} fill sizes="150px" style={{objectFit:"contain"}} /></span>}
    </Link>
  );
}
