import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { caseStudies } from "@/content/work";
import { getCampaignReels } from "@/content/campaigns";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
export const metadata: Metadata = { title: "Case Studies", description: "How Saltsnap helps brands, venues and events tell real stories.", alternates: { canonical: "/case-studies/" } };
export default function CaseStudiesPage() {
  const ordered=[...caseStudies].sort((a,b)=>Number(b.slug==="secret-alchemist")-Number(a.slug==="secret-alchemist"));
  return <>
    <PageHeader eyebrow="Case studies" title={<>Real stories, <span className="accent">real</span> results.</>} intro="A closer look at how we plan, shoot and ship campaigns." />
    <div className="container-site pb-14"><div className="grid gap-5 md:grid-cols-2">{ordered.map((study,i)=>{
      const reel=getCampaignReels(study.slug)[0];
      return <Link key={study.slug} href={`/case-studies/${study.slug}/`} className={`group grid min-w-0 overflow-hidden rounded-2xl border border-ink/10 bg-card transition-colors hover:border-coral/50 ${i===0?"md:col-span-2 md:grid-cols-[1.1fr_0.7fr]":reel?"sm:grid-cols-[1fr_0.58fr]":""}`}>
        <div className="flex min-w-0 flex-col items-start gap-3 p-5 md:p-7"><div className="relative h-16 w-28 "><Image src={study.image} alt={`${study.client} logo`} data-brand={study.slug} fill sizes="112px" className="object-contain object-left"/></div><p className="text-[10px] font-semibold uppercase tracking-wider text-coral">{study.category}</p><p className="text-sm text-muted">{study.client}</p><h2 className={`font-display leading-tight ${i===0?"text-h3":"text-xl"}`}>{study.title}</h2>{i===0&&<p className="text-sm leading-relaxed text-muted">{study.challenge.split("\n\n")[0]}</p>}<span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-semibold">View case study <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></span></div>
        {reel ? <div className="relative min-h-48 overflow-hidden bg-sand sm:min-h-full"><Image src={reel.thumbnail} alt={reel.title} fill sizes="(max-width:768px) 90vw, 28vw" className="object-cover object-center transition-transform duration-500 group-hover:scale-105"/><span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-medium text-night"><Play className="size-3 fill-current"/>Campaign reel</span></div> : null}
      </Link>;
    })}</div><div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8"><h2 className="font-display text-h3">Let&apos;s create your story.</h2><Button href="/collaborate">Let&apos;s Talk</Button></div></div>
  </>;
}
