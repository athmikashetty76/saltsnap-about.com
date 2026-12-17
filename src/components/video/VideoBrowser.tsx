"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState, useEffect } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { videos } from "@/content/videos";
import { categories } from "@/content/categories";
import { searchVideos } from "@/lib/search";
import { VideoCard } from "./VideoCard";
const PAGE_SIZE = 9;
const chips = [{ slug: "all", title: "All" }, ...categories, { slug: "creator-stories", title: "Creator Stories" }];
export function VideoBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const grid = useRef<HTMLDivElement>(null);
  const urlQuery = params.get("q") ?? "";
  const [q, setQ] = useState(urlQuery);
  const [editing, setEditing] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (!editing) setQ(urlQuery); }, [urlQuery]);
  const cat = chips.some(c => c.slug === params.get("category")) ? params.get("category")! : "all";
  const platform = ["instagram", "youtube"].includes(params.get("platform") ?? "") ? params.get("platform")! : "all";
  const sort = ["views", "latest", "oldest"].includes(params.get("sort") ?? "") ? params.get("sort")! : "default";
  const list = useMemo(() => {
    const found = searchVideos(videos.filter(v => (cat === "all" || v.category === cat) && (platform === "all" || (v.platform ?? "instagram") === platform)), q);
    if (sort === "views") return [...found].sort((a,b) => (b.views ?? -1) - (a.views ?? -1));
    if (sort === "latest" || sort === "oldest") return [...found].sort((a,b) => !a.publishedAt ? (b.publishedAt ? 1 : 0) : !b.publishedAt ? -1 : (sort === "latest" ? b.publishedAt.localeCompare(a.publishedAt) : a.publishedAt.localeCompare(b.publishedAt)));
    return found;
  }, [q,cat,platform,sort]);
  const total = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const requested = Number(params.get("page") ?? "1");
  const page = q !== urlQuery ? 1 : Math.min(total, Math.max(1, Number.isSafeInteger(requested) ? requested : 1));
  const start = (page-1)*PAGE_SIZE;
  const update = (changes: Record<string,string>, paginate = false) => {
    const sp = new URLSearchParams(params.toString());
    if (!paginate) sp.delete("page");
    for (const [k,v] of Object.entries({q, ...changes})) {
      if (!v || v === "all" || v === "default" || (k === "page" && v === "1")) sp.delete(k); else sp.set(k,v);
    }
    const href = `/videos${sp.size ? `?${sp}` : ""}`;
    if (paginate) { router.push(href,{scroll:false}); grid.current?.scrollIntoView({behavior:"smooth",block:"start"}); }
    else router.replace(href,{scroll:false});
  };
  const reset = () => { setQ(""); router.replace("/videos",{scroll:false}); };
  const control = "h-11 rounded-full border border-ink/15 bg-card px-4 text-sm text-ink focus-visible:outline-2 focus-visible:outline-coral";
  return <div className="container-site pb-12 scroll-mt-24" ref={grid}>
    <div role="group" aria-label="Filter by category" className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
      {chips.map(c => <button key={c.slug} type="button" aria-pressed={cat===c.slug} onClick={()=>update({category:c.slug})} className={`min-h-11 shrink-0 rounded-full border px-5 text-sm transition-colors ${cat===c.slug ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink"}`}>{c.title}</button>)}
    </div>
    <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
      <div className="relative"><Search aria-hidden="true" className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"/><input aria-label="Search videos" type="search" value={q} onFocus={()=>setEditing(true)} onChange={e=>setQ(e.target.value)} onBlur={()=>{if(q!==urlQuery) update({q}); setEditing(false);}} onKeyDown={e=>{if(e.key==="Enter") e.currentTarget.blur();}} placeholder="Search stories, places, food…" className={`${control} w-full pl-11`}/></div>
      <select aria-label="Platform" value={platform} onChange={e=>update({platform:e.target.value})} className={control}><option value="all">All Platforms</option><option value="instagram">Instagram</option><option value="youtube">YouTube</option></select>
      <select aria-label="Sort by" value={sort} onChange={e=>update({sort:e.target.value})} className={control}><option value="default">Featured order</option><option value="views">Most Viewed</option><option value="latest">Latest</option><option value="oldest">Oldest</option></select>
    </div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted"><p aria-live="polite">{list.length ? `Showing ${start+1}–${Math.min(start+PAGE_SIZE,list.length)} of ${list.length} videos` : "0 videos"}</p><button onClick={reset} className="min-h-11 underline underline-offset-4">Reset filters</button></div>
    {sort !== "default" && <p className="mb-3 text-xs text-muted">Videos without confirmed {sort === "views" ? "view counts" : "dates"} appear last.</p>}
    <ul className="mt-4 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">{list.slice(start,start+PAGE_SIZE).map(v=><li key={v.slug}><VideoCard video={v}/></li>)}</ul>
    {!list.length && <div className="mt-6 rounded-3xl bg-sand p-10 text-center"><p className="font-display text-h3">No stories found.</p><p className="mt-2 text-sm text-muted">Try another word or category.</p><button onClick={reset} className="mt-5 underline">Reset filters</button></div>}
    {total>1 && <nav aria-label="Video pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button aria-label="Previous page" disabled={page===1} onClick={()=>update({page:String(page-1)},true)} className={`${control} disabled:opacity-40`}><ChevronLeft className="size-4"/></button>
      {Array.from({length:total},(_,i)=>i+1).map(p=><button key={p} aria-current={page===p?"page":undefined} aria-label={`Page ${p}`} onClick={()=>update({page:String(p)},true)} className={`size-11 rounded-full border border-ink/15 ${page===p?"bg-ink text-paper":"bg-card"}`}>{p}</button>)}
      <button aria-label="Next page" disabled={page===total} onClick={()=>update({page:String(page+1)},true)} className={`${control} disabled:opacity-40`}><ChevronRight className="size-4"/></button>
    </nav>}
  </div>;
}
