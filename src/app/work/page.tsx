import Image from "next/image";
import { ProductionClip } from "@/components/video/ProductionClip";
import type { Metadata } from "next";
import { videos } from "@/content/videos";
import { caseStudies } from "@/content/work";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoCard } from "@/components/video/VideoCard";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCampaignReels } from "@/content/campaigns";
import { BrandLogoStrip } from "@/components/ui/BrandLogoStrip";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Original series and brand work by Salt Snap.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  const orderedStudies = [...caseStudies].sort((a,b) => Number(b.slug === "secret-alchemist") - Number(a.slug === "secret-alchemist"));
  return (
    <>
      <PageHeader eyebrow="Our work" title={<>Made in South India, <span className="accent">loved</span> everywhere.</>} intro="A look at our original series and the brands we tell stories with." />
      <section aria-labelledby="originals" className="container-site pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4"><h2 id="originals" className="font-display text-h3">Original series</h2><Button href="/videos" variant="outline">View all videos</Button></div>
        <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.slice(0,6).map((v) => (
            <li key={v.slug}>
              <VideoCard video={v} portraitAware />
            </li>
          ))}
        </ul>
      </section>
      <BrandLogoStrip />
      <section aria-labelledby="brand-work" className="bg-sand/60 py-8 sm:py-10">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="brand-work" className="font-display text-h3">Brand work</h2>
            <Button href="/case-studies" variant="outline">All case studies</Button>
          </div>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {orderedStudies.map((study) => {
              const reel = getCampaignReels(study.slug)[0];
              const compactCover = ["secret-alchemist", "byg-brewski", "boroka-gin-tonic", "tandoor-restaurant", "swiggy-price-crash-alert"].includes(study.slug) ? `/images/work-${study.slug}.webp` : reel?.thumbnail;
              return (
                <li key={study.slug} className="min-w-0">
                  <Link href={`/case-studies/${study.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-card transition-colors hover:border-coral/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral">
                    {reel && compactCover && <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-sand">
                      <Image src={compactCover} alt={reel.title} fill loading="lazy" sizes="(max-width:639px) 90vw, (max-width:1023px) 45vw, 30vw" className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" />
                    </div>}
                    <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-4 sm:p-5">
                      <div className="flex items-center gap-2.5">
                        <div className="relative h-9 w-16 shrink-0 rounded-md bg-white"><Image src={study.image} alt={`${study.client} logo`} data-brand={study.slug} fill sizes="64px" className="object-contain p-1" /></div>
                        <p className="text-sm font-medium text-muted">{study.client}</p>
                      </div>
                      <p className="text-[10px] font-semibold uppercase leading-relaxed tracking-wider text-coral">{study.category}</p>
                      <h3 className="font-display text-lg leading-snug">{study.title}</h3>
                      <span className="mt-auto inline-flex items-center gap-2 pt-1 text-sm font-semibold">View case study <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section id="behind-the-scenes" className="container-site scroll-mt-24 py-12"><p className="eyebrow">Behind the scenes</p><h2 className="font-display mt-3 text-h2">Beyond the <span className="accent">frame.</span></h2><p className="mt-3 text-muted">A glimpse into the work before a story reaches your feed.</p><div className="mt-7 grid grid-cols-2 items-start gap-4 md:grid-cols-[2fr_1fr_1fr]"><div className="col-span-2 min-w-0 md:col-span-1"><ProductionClip index={3} wide/></div>{["studio-filming","studio-camera"].map(name=><div key={name} className="relative aspect-[8/9] overflow-hidden rounded-2xl"><Image src={`/images/${name}.webp`} alt="Behind the scenes at Saltsnap’s studio" fill loading="lazy" sizes="(max-width:768px) 45vw, 22vw" className="object-cover transition-transform duration-500 motion-safe:hover:scale-105"/></div>)}</div></section>
    </>
  );
}
