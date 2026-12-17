"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ArrowUp } from "lucide-react";
import styles from "./PolicyReading.module.css";

type Entry = { id: string; title: string; content: ReactNode };
export function PolicyAccordion({ entries, index = true }: { entries: Entry[]; index?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const sync = () => setShowTop(window.scrollY > 650);
    const openHash = () => {
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement && root.current?.contains(target)) { target.open = true; setActive(id); requestAnimationFrame(() => target.scrollIntoView({block:"start"})); }
    };
    sync(); openHash();
    window.addEventListener("scroll", sync, {passive:true});
    window.addEventListener("hashchange", openHash);
    return () => { window.removeEventListener("scroll",sync); window.removeEventListener("hashchange",openHash); };
  }, []);
  const toggleAll = (open: boolean) => { root.current?.querySelectorAll<HTMLDetailsElement>("details[data-policy-section]").forEach(d => { d.open = open; }); if (!open) setActive(""); };
  return <div ref={root} className={styles.accordionLayout}>
    {index && <details className={styles.chapterIndex}><summary>Contents <span>{entries.length} sections</span></summary><nav aria-label="Policy contents">{entries.map(e=><a key={e.id} href={`#${e.id}`} aria-current={active===e.id?"location":undefined} onClick={()=>{const target=document.getElementById(e.id);if(target instanceof HTMLDetailsElement) target.open=true;setActive(e.id);}}>{e.title}</a>)}</nav></details>}
    <div className={styles.accordionToolbar}><span>{entries.length} sections · Select a heading to read</span><div><button type="button" onClick={()=>toggleAll(true)}>Expand all</button><button type="button" onClick={()=>toggleAll(false)}>Collapse all</button></div></div>
    <div className={styles.accordionList}>{entries.map(e=><details data-policy-section key={e.id} id={e.id} className={styles.accordionItem} onToggle={ev=>{if(ev.currentTarget.open)setActive(e.id);}}><summary><h2>{e.title}</h2><ChevronDown size={19} aria-hidden="true"/></summary><div className={styles.accordionContent}>{e.content}</div></details>)}</div>
    {showTop && <button type="button" className={styles.backTop} aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}><ArrowUp size={20}/></button>}
  </div>;
}
