"use client";

import { ThumbImage } from "@/components/ui/ThumbImage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { videos, categoryLabel, videoPlatform } from "@/content/videos";
import { searchVideos } from "@/lib/search";
import { services } from "@/content/services";
import { caseStudies } from "@/content/work";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = useMemo(() => (q.trim() ? searchVideos(videos, q) : videos).slice(0, 5), [q]);

  const extraResults = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const matches = (text: string) => terms.every(term => text.toLowerCase().includes(term));
    return [
      ...services.filter(s => matches([s.title, s.summary, ...s.points].join(" "))).map(s => ({ href: `/services/#${s.slug}`, title: s.title, type: "Service" })),
      ...caseStudies.filter(c => !c.sample && matches([c.client, c.title, c.category, c.challenge].join(" "))).map(c => ({ href: `/case-studies/${c.slug}`, title: `${c.client} — ${c.title}`, type: "Case study" })),
    ].slice(0, 6);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => input.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center bg-night/50 px-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label="Search site" className="w-full max-w-xl overflow-hidden rounded-2xl bg-paper shadow-2xl" initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
            <form
              className="flex items-center gap-3 border-b border-ink/10 px-5"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
                router.push(extraResults.length ? extraResults[0].href : `/videos?q=${encodeURIComponent(q.trim())}`);
              }}
            >
              <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
              <label htmlFor="site-search" className="sr-only">Search site</label>
              <input ref={input} id="site-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stories, services, campaigns…" className="h-16 w-full bg-transparent text-base outline-none placeholder:text-muted" autoComplete="off" />
              <button type="button" onClick={onClose} aria-label="Close search" className="inline-flex size-10 items-center justify-center rounded-full hover:bg-sand">
                <X className="size-5" />
              </button>
            </form>
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              <li><Link href={`/articles${q.trim()?`?q=${encodeURIComponent(q.trim())}`:""}`} onClick={onClose} className="block rounded-xl p-3 text-sm font-medium text-coral hover:bg-sand">Search articles →</Link></li>
              {results.length === 0 && extraResults.length === 0 && <li className="px-4 py-6 text-sm text-muted">No results match “{q}”. Try another word.</li>}
              {extraResults.map(result => (
                <li key={result.href}>
                  <Link href={result.href} onClick={onClose} className="flex items-center gap-4 rounded-xl p-2 hover:bg-sand focus-visible:bg-sand">
                    <span className="flex h-12 w-20 shrink-0 items-center justify-center rounded-lg bg-sand"><Search className="size-5 text-muted" aria-hidden="true" /></span>
                    <span className="min-w-0"><span className="block truncate text-sm font-medium">{result.title}</span><span className="text-xs text-muted">{result.type}</span></span>
                  </Link>
                </li>
              ))}
              {results.map((v) => (
                <li key={v.slug}>
                  <Link href={`/videos/${v.slug}`} onClick={onClose} className="flex items-center gap-4 rounded-xl p-2 hover:bg-sand focus-visible:bg-sand">
                    <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-sand">
                      <ThumbImage src={v.thumbnail} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{v.title}</span>
                      <span className="text-xs capitalize text-muted">{[categoryLabel(v), v.location, videoPlatform(v)].filter(Boolean).join(" · ")}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
