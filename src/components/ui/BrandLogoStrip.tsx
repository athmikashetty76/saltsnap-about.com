"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./BrandLogoStrip.module.css";

const brands = [
  ["mukund", "Mukund MGM Realty"], ["vertex-lounge", "Vertex Lounge"],
  ["vertex-one", "Vertex One"], ["india-post", "India Post"], ["itc", "ITC Limited"],
  ["land-trades", "Land Trades"], ["secret-alchemist", "Secret Alchemist"],
  ["swiggy", "Swiggy"], ["village-wines", "Village Wines & Spiritz"],
  ["jollygunj", "Jollygunj"], ["byg-brewski", "Byg Brewski"], ["boroka", "Boroka"],
  ["stone-bridge", "Stone Bridge Entertainment"], ["village", "Village Family Restaurant"],
  ["kaai", "Kaai"], ["ordrio", "Ordrio"], ["voip-savvy", "VoIP Savvy"],
  ["tandoor", "Tandoor Family Restaurant"], ["hollywood-lounge", "Hollywood Lounge"],
  ["politico", "Politico"], ["st-joseph-engineering-college", "St Joseph Engineering College"],
] as const;

export function BrandLogoStrip() {
  const [paused, setPaused] = useState(false);
  const renderRow = (duplicate: boolean) => (
    <ul className={`${styles.row} ${duplicate ? styles.duplicate : ""}`} aria-hidden={duplicate || undefined}>
      {brands.map(([slug, name]) => (
        <li className={styles.item} key={slug}>
          <Image src={`/brands/${slug}.png`} alt={duplicate ? "" : name} width={160} height={72} className={styles.logo} unoptimized />
        </li>
      ))}
    </ul>
  );
  return (
    <section className={styles.section} aria-labelledby="brand-logo-title">
      <div className="container-site relative flex items-center justify-center gap-4">
        <span className={styles.rule} aria-hidden="true" /><h2 id="brand-logo-title" className={styles.heading}>Brands we&apos;ve worked with</h2>
        <span className={styles.rule} aria-hidden="true" /><button type="button" className={styles.control} onClick={() => setPaused((value) => !value)} aria-pressed={paused} aria-label={paused ? "Resume scrolling logos" : "Pause scrolling logos"}>{paused ? "Play" : "Pause"}</button>
      </div>
      <div className={`${styles.viewport} ${paused ? styles.paused : ""}`}>
        <div className={styles.track}>
          {renderRow(false)}
          {renderRow(true)}
        </div>
      </div>
    </section>
  );
}
