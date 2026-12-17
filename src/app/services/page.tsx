import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Plus, Check } from "lucide-react";
import { services, serviceGroups } from "@/content/services";
import { Button } from "@/components/ui/Button";
import { Collaborate } from "@/components/home/Collaborate";
import { ProductionClip } from "@/components/video/ProductionClip";

export const metadata: Metadata = { title: "Services", description: "Digital strategy, storytelling, creator marketing, production and marketing technology.", alternates: { canonical: "/services/" } };
const sections = [
  { label: "Strategy & growth", image: "service-digital-workspace", intro: "Connect strategy, audience insights and communication with measurable business growth.", alt: "Marketing analytics on a laptop in a strategy workspace" },
  { label: "Storytelling", image: "production-food", intro: "Turn brand journeys, people and ideas into stories that connect.", alt: "Saltsnap content production" },
  { label: "People & experiences", image: "cat-voxpop", intro: "Creator partnerships and on-ground experiences built around real people.", alt: "Saltsnap street interviews" },
  { label: "Content production", image: "studio-camera", intro: "From first idea to final frame, create content for the platforms your audience lives on.", alt: "Camera in the production studio" },
  { label: "Marketing technology", image: "service-crm-laptop", intro: "Connect marketing workflows with technology and automation.", alt: "Concept CRM dashboard on a laptop, with sample data" },
];
export default function ServicesPage() {
  return <>
    <header className="container-site grid items-center gap-10 py-10 md:grid-cols-[1fr_0.85fr] md:py-16">
      <div><p className="eyebrow mb-4">Services</p><h1 className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.05]">Stories that work for <span className="accent">brands.</span></h1><p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">We connect storytelling, digital strategy and technology to help brands and organisations grow.</p><Button href="/collaborate" className="mt-6">Let&apos;s Talk</Button></div>
      <div className="relative mx-auto w-full max-w-lg"><div className="absolute inset-2 -rotate-3 rounded-[2rem] bg-peach"/><div className="relative rotate-2 bg-white p-3 pb-6 shadow-sm"><div className="relative aspect-[16/10] overflow-hidden"><Image src="/images/about-production.webp" alt="Saltsnap production team at work" fill sizes="(max-width:768px) 90vw, 42vw" className="object-cover" /></div><p className="hand mt-2 text-center text-xl text-night">Strategy · Content · People · Technology</p><span className="absolute -top-2 left-[38%] h-6 w-28 -rotate-6 bg-tape/80" aria-hidden="true"/></div></div>
    </header>
    <nav aria-label="Service groups" className="container-site flex flex-wrap gap-2 border-b border-ink/10 pb-6">{serviceGroups.map((g,i)=><a key={g.title} href={`#service-group-${i}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/15 px-4 text-sm hover:border-coral hover:text-coral">{g.title}</a>)}<a href="#political-consulting" className="inline-flex min-h-11 items-center rounded-full border border-ink/15 px-4 text-sm hover:border-coral hover:text-coral">Political Consulting</a></nav>
    <div className="container-site">
      {serviceGroups.map((group,index)=>{
        const section=sections[index]; const entries=group.slugs.map(slug=>services.find(s=>s.slug===slug)!);
        return <section key={group.title} id={`service-group-${index}`} className="scroll-mt-24 border-b border-ink/10 py-10 md:py-14">
          <div className={`grid items-center gap-7 ${section.image ? "lg:grid-cols-[0.85fr_1fr_1fr]" : "lg:grid-cols-[0.85fr_2fr]"} ${index===1?"rounded-2xl bg-peach/50 p-5 md:p-8":""}`}>
            <div><p className="eyebrow text-coral">{String(index+1).padStart(2,"0")} / {section.label}</p><h2 className="font-display mt-3 text-h3">{group.title}</h2><p className="mt-3 leading-relaxed text-muted">{section.intro}</p>{index===1&&<p className="hand mt-4 text-2xl text-coral">Business Stories · Founder Stories</p>}{index===4&&<p className="mt-3 text-xs font-semibold uppercase tracking-wider text-coral">In development · Planned launch 2027</p>}{index===4&&<Link href="/crm" className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">Explore Saltsnap CRM <ArrowUpRight className="size-4"/></Link>}</div>
            {section.image&&<figure className="min-w-0"><div className={`relative overflow-hidden ${index===1?"aspect-[4/3] rotate-[-1deg] border-[6px] border-white shadow-sm":"aspect-[4/3] rounded-2xl"}`}><Image src={`/images/${section.image}.webp`} alt={section.alt} fill sizes="(max-width:1024px) 90vw, 32vw" className="object-cover object-center" /></div></figure>}
            <div className="min-w-0 divide-y divide-ink/10 border-y border-ink/10">{entries.map(({slug,title,icon:Icon,summary,points})=><details key={slug} id={slug} className="group scroll-mt-24 py-4"><summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden"><Icon className="mt-1 size-5 shrink-0 text-coral" aria-hidden="true"/><span className="min-w-0 flex-1"><span className="block font-semibold">{title}</span><span className="mt-1 block text-sm leading-relaxed text-muted">{summary}</span></span><Plus className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true"/></summary><ul className="mt-4 grid gap-2 pl-8 text-sm">{points.map(p=><li key={p} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-coral" aria-hidden="true"/>{p}</li>)}</ul>{slug==="content-production"&&<div className="mt-4"><ProductionClip index={1} wide/></div>}<Link href={`/services/${slug}/`} className="mt-4 block pl-8 text-sm font-medium text-coral underline underline-offset-4">Explore service details</Link><Link href={slug==="marketing-technology"?"/collaborate?service=crm":"/collaborate"} className="mt-4 inline-flex items-center gap-2 pl-8 text-sm font-medium underline underline-offset-4">Let&apos;s Talk <ArrowUpRight className="size-4"/></Link></details>)}</div>
          </div>
        </section>
      })}
    </div>
    <Collaborate/>
  </>;
}
