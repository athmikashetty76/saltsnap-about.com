import Image from "next/image";
import { ProductionClip } from "@/components/video/ProductionClip";
import type { Metadata } from "next";
import { videos } from "@/content/videos";
import { caseStudies } from "@/content/work";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoCard } from "@/components/video/VideoCard";
import gridStyles from "@/components/ui/CaseStudyGrid.module.css";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { BrandLogoStrip } from "@/components/ui/BrandLogoStrip";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Original series and brand work by Salt Snap.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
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
      <section aria-labelledby="brand-work" className="bg-sand/60 py-10">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="brand-work" className="font-display text-h3">Brand work</h2>
            <Button href="/case-studies" variant="outline">All case studies</Button>
          </div>
          <ul className={`mt-5 ${gridStyles.grid}`}>
            {caseStudies.map((c) => (
              <li key={c.slug}>
                <CaseStudyCard study={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="behind-the-scenes" className="container-site scroll-mt-24 py-12"><p className="eyebrow">Behind the scenes</p><h2 className="font-display mt-3 text-h2">Beyond the <span className="accent">frame.</span></h2><p className="mt-3 text-muted">A glimpse into the work before a story reaches your feed.</p><div className="mt-7 grid items-start gap-6 rounded-2xl bg-peach/40 p-5 md:grid-cols-[1fr_1fr] md:p-7"><ProductionClip index={3} wide/><div className="grid grid-cols-2 gap-3">{["studio-filming","studio-camera"].map(name=><div key={name} className="relative aspect-[8/9] overflow-hidden rounded-xl"><Image src={`/images/${name}.webp`} alt="Behind the scenes at Saltsnap’s studio" fill loading="lazy" sizes="(max-width:768px) 45vw, 22vw" className="object-cover transition-transform duration-500 motion-safe:hover:scale-105"/></div>)}</div></div></section>
    </>
  );
}
