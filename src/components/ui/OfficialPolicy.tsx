import Link from "next/link";
import styles from "./PolicyReading.module.css";

export type PolicyBlock = { kind: string; text?: string; items?: string[]; rows?: string[][] };
export function splitPolicy(blocks: PolicyBlock[]) {
  const intro: PolicyBlock[] = [];
  const sections: { id: string; title: string; blocks: PolicyBlock[] }[] = [];
  for (const b of blocks) {
    if (b.kind === "h2") sections.push({ id: `section-${sections.length + 1}`, title: b.text ?? "Section", blocks: [] });
    else (sections[sections.length - 1]?.blocks ?? intro).push(b);
  }
  return { intro, sections };
}
function Text({ text }: { text: string }) {
  return <>{text.split(/(hello@saltsnap\.com)/g).map((part, i) => part === "hello@saltsnap.com" ? <a key={i} href="mailto:hello@saltsnap.com">{part}</a> : part)}</>;
}
export function PolicyBlocks({ blocks }: { blocks: PolicyBlock[] }) {
  return <div className={styles.prose}>{blocks.map((b,i)=>{
    if(b.kind === "h2" || b.kind === "h3") return <h3 key={i}>{b.text}</h3>;
    if(b.kind === "ul" || b.kind === "ol") { const Tag=b.kind; return <Tag key={i}>{b.items?.map((t,j)=><li key={j}><Text text={t}/></li>)}</Tag>; }
    if(b.kind === "table") return <div key={i} className={styles.tableWrap}><table><thead><tr>{b.rows?.[0]?.map((c,j)=><th key={j} scope="col">{c}</th>)}</tr></thead><tbody>{b.rows?.slice(1).map((r,j)=><tr key={j}>{r.map((c,k)=><td key={k}><Text text={c}/></td>)}</tr>)}</tbody></table></div>;
    return <p key={i}><Text text={b.text ?? ""}/></p>;
  })}</div>;
}
export function PolicyLinks() {
  return <nav aria-label="Related policies" className={styles.related}>{[{href:"/collaborate",label:"Let’s Talk"},{href:"/editorial-policy",label:"Editorial Policy"},{href:"/corrections-policy",label:"Corrections Policy"},{href:"/sponsored-content-policy",label:"Sponsored Content Policy"},{href:"/privacy",label:"Privacy Policy"},{href:"/cookie-policy",label:"Cookie Policy"},{href:"/terms",label:"Terms & Conditions"}].map(l=><Link key={l.href} href={l.href}>{l.label} ↗</Link>)}</nav>;
}
export function OfficialPolicy({ title, blocks, minimal = false }: { title: string; blocks: PolicyBlock[]; minimal?: boolean }) {
  const {intro, sections}=splitPolicy(blocks);

  return <article className={`container-site ${styles.plainPolicy} ${minimal ? styles.plainLegal : ""}`}>
    <header className={styles.plainHeader}>
      <p className="eyebrow">Trust &amp; transparency / Saltsnap</p>
      <h1 className="font-display text-h2 mt-3">{title}</h1>
      <PolicyBlocks blocks={intro}/>
    </header>
    {sections.length > 6 && <details className={styles.plainContents}>
      <summary>Contents <span>({sections.length} sections)</span></summary>
      <nav aria-label="Policy contents"><ol>{sections.map(s=><li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol></nav>
    </details>}
    <div className={styles.plainBody}>{sections.map(s=><section className={styles.plainSection} key={s.id} id={s.id}><h2>{s.title}</h2><PolicyBlocks blocks={s.blocks}/></section>)}</div>
  </article>;
}
