import timeline from "./AboutTimeline.module.css";
import { hasPublicImage } from "@/lib/public-images";
import { aboutStory } from "@/content/about-story";
import { ProductionClip } from "@/components/video/ProductionClip";
import { SocialLinks } from "@/components/ui/SocialIcons";
import type { Metadata } from "next";
import Image from "next/image";
import { Clapperboard, MapPin, TrendingUp, Users } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Polaroid } from "@/components/ui/Polaroid";
import { Button } from "@/components/ui/Button";
import { Stamp, Tape } from "@/components/art";
import { Journey } from "@/components/home/Journey";
import { CrmCallout } from "@/components/ui/CrmCallout";
import { Collaborate } from "@/components/home/Collaborate";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover Saltsnap’s journey from a 2020 website to storytelling, brand collaborations, marketing and technology.",
  alternates: { canonical: "/about/" },
};

const values = [
  { icon: Clapperboard, title: "Original Content", text: "We create original stories with a focus on people, places and culture." },
  { icon: Users, title: "Real People", text: "Real voices from the street, campus and kitchen. No scripts, no actors." },
  { icon: TrendingUp, title: "Trending Stories", text: "We move fast with what the city is talking about — without losing heart." },
  { icon: MapPin, title: "South India Focus", text: "Bengaluru, Mangaluru and the towns in between are our home turf." },
];

const steps = [
  { n: "01", title: "Find the story", text: "We start on the ground — a food stall, a campus, a festival — and listen." },
  { n: "02", title: "Shoot it real", text: "From street interviews to studio shoots, we capture stories in formats suited to each project." },
  { n: "03", title: "Cut for the feed", text: "Tight, platform-native edits with local humour and honest captions." },
  { n: "04", title: "Grow the community", text: "We reply, remix and keep the conversation going with our audience." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={aboutStory.eyebrow} title={<>We started when the world <em className="accent-serif">stopped.</em></>} intro={aboutStory.intro}><SocialLinks /></PageHeader>

      <section className="container-site grid items-center gap-8 pb-12 md:grid-cols-2">
        <div className="relative mx-auto w-full max-w-sm">
          <Polaroid src="/images/production-food.webp" alt="Saltsnap food content production" width={4} height={5} rotate={-3} sizes="(max-width: 768px) 90vw, 40vw" caption="Behind the scenes" />
          <Tape className="-top-2 left-1/3" rotate={-6} />
          <Stamp className="absolute -right-6 -top-10 w-24 rotate-12 md:-right-12 md:w-32" />
        </div>
        <Reveal stagger={0.08}>
          <h2 className="font-display text-h2">{aboutStory.heading}</h2>
          {aboutStory.origin.map((copy, i) => <p key={i} className={`mt-4 leading-relaxed ${i === aboutStory.origin.length - 1 ? "font-semibold text-ink" : "text-muted"}`}>{copy}</p>)}
        </Reveal>
      </section>

      <section className="container-site py-12" aria-labelledby="timeline-title">
        <p className="eyebrow">Est. 2020 · Our journey</p><h2 id="timeline-title" className="font-display text-h2 mt-3">The story is still being <span className="accent">written.</span></h2>
        <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)]">
          <div className="max-w-3xl space-y-3 text-muted">
            <h3 className="font-display text-xl text-ink">{aboutStory.nameTitle}</h3>
            {aboutStory.name.map((copy, i) => <p key={i}>{copy}</p>)}
          </div>
          {hasPublicImage("saltsnap-origin.webp") && <div className="mx-auto w-full max-w-[480px]"><Image src="/images/saltsnap-origin.webp" alt="Salt Bae plus Snapchat: the inspiration behind the Saltsnap name" width={1200} height={675} sizes="(max-width:1023px) 85vw, 40vw" className="h-auto w-full object-contain" /></div>}
        </div>
        <ol className={timeline.list}>
          {aboutStory.chapters.map(({ year, title, paragraphs }, index) => {
            const visualByYear: Record<string, { src: string; label: string } | null> = {
              "2020": null,
              "2022": { src: "studio-camera", label: "Our production capabilities" },
              "2023–2024": { src: "about-production", label: "A glimpse of our interview work" },
              "2025": null,
              "2026–2027": null,
            };
            const visual = visualByYear[year] ?? null;
            return (
              <li key={year} className={timeline.chapter}>
                <span className={timeline.dot} aria-hidden="true" />
                <div className={`${timeline.row} ${visual ? timeline.withPhoto : ""} ${index % 2 ? timeline.reverse : ""}`}>
                  <div className={timeline.copy}>
                    <p className="hand text-3xl text-coral">{year}</p>
                    <h3 className="font-display mt-1 text-2xl">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{paragraphs[0]}</p>
                    <details className={timeline.details}>
                      <summary className={timeline.summary}><span className={timeline.more}>Read more</span><span className={timeline.less}>Read less</span><span className={timeline.toggle} aria-hidden="true" /></summary>
                      <div className="mt-3 space-y-3 leading-relaxed text-muted">{paragraphs.slice(1).map((copy, i) => <p key={i}>{copy}</p>)}</div>
                    </details>
                  </div>
                  {visual && <figure className={timeline.figure}><div className={timeline.photo}><Image src={`/images/${visual.src}.webp`} alt={visual.label} fill sizes="(max-width: 767px) 90vw, 340px" className="object-cover object-center" /></div><figcaption className="mt-1.5 text-xs text-muted">{visual.label}</figcaption></figure>}
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{aboutStory.directions.map(({title, paragraphs}) => <div key={title} className="rounded-3xl p-6 bg-sand/70"><h3 className="font-display text-xl">{title}</h3>{paragraphs.map((copy, i) => <p key={i} className={`mt-3 ${copy.startsWith("Planned launch:") ? "font-semibold text-coral" : "text-muted"}`}>{copy}</p>)}</div>)}</div>
        <div className="mt-10 max-w-4xl space-y-3 leading-relaxed text-muted">
          <h3 className="font-display text-2xl text-ink">{aboutStory.closingTitle}</h3>
          {aboutStory.closing.map((copy,i) => <p key={i}>{copy}</p>)}
        </div>
        <blockquote className="mt-8 max-w-3xl font-display text-xl text-coral">{aboutStory.philosophy}<p className="mt-2 font-sans text-sm text-muted">{aboutStory.philosophyCaption}</p></blockquote>
        <div className="mt-10 max-w-3xl font-display text-h3">{aboutStory.finalLines.map((line,i) => <p key={line} className={i===2 ? "text-coral" : ""}>{line}</p>)}</div>
        <div className="mt-6"><p className="eyebrow">{aboutStory.signoff[0]}</p><p className="hand mt-2 text-xl">{aboutStory.signoff[1]}</p></div>
      </section>
      <section aria-labelledby="values" className="bg-sand/60 py-10 md:py-14">
        <div className="container-site">
          <h2 id="values" className="font-display text-h2">What we stand for</h2>
          <Reveal as="ul" stagger={0.08} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl bg-paper p-6">
                <Icon className="size-8 stroke-[1.5] text-coral" aria-hidden="true" />
                <h3 className="font-display mt-4 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="how-we-work" aria-labelledby="how" className="scroll-mt-24 py-10 md:py-14">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">How we tell stories</p>
            <h2 id="how" className="font-display text-h2 mt-4">From street corner to <span className="accent">your feed.</span></h2>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[2rem_1.2rem_2.2rem_1.4rem]">
              <Image src="/images/about-team.webp" alt="AI-generated composite of five Salt Snap team members" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" />
            </div>
          </div>
          <Reveal as="ol" stagger={0.1} className="space-y-4 self-center">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-6 border-b border-ink/10 pb-4">
                <span className="hand text-4xl text-coral">{s.n}</span>
                <div>
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-site py-6 md:py-8" aria-labelledby="behind-camera">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div>
            <p className="eyebrow">Our creative process</p>
            <h2 id="behind-camera" className="font-display mt-3 text-3xl md:text-4xl">Behind the <span className="accent">camera.</span></h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted">From concept to camera, discover how we bring real stories to life.</p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
              {["Content production", "Studio shoots", "Creative storytelling"].map(label => <li key={label} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-coral" aria-hidden="true" />{label}</li>)}
            </ul>
          </div>
          <div className="mx-auto grid w-full max-w-[440px] grid-cols-[minmax(0,9fr)_minmax(0,11fr)] items-center gap-3 sm:gap-4">
            <ProductionClip index={0} compact />
            <div className="grid min-w-0 gap-3 sm:gap-4">
              {[{src:"studio-camera",alt:"Camera and lighting during a Saltsnap studio shoot"},{src:"studio-setup",alt:"Saltsnap green-screen studio setup"}].map(photo => <div key={photo.src} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-sand"><Image src={`/images/${photo.src}.webp`} alt={photo.alt} fill sizes="(max-width: 767px) 45vw, 230px" className="object-cover object-center transition-transform duration-500 motion-safe:hover:scale-105" /></div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="container-site py-8"><div className="rounded-3xl bg-sand p-6 md:p-8"><p className="eyebrow">Trust & transparency</p><h2 className="font-display mt-2 text-2xl">Our commitment to editorial integrity</h2><p className="mt-3 max-w-3xl leading-relaxed text-muted">We aim to tell accurate, responsible stories and distinguish independent editorial coverage from paid promotional content. Commercial partnerships should be clearly disclosed, and factual concerns should be reviewed and corrected when substantiated.</p><div className="mt-4 flex flex-wrap gap-3 text-sm"><Button href="/editorial-policy" variant="outline">Editorial Policy</Button><Button href="/corrections-policy" variant="outline">Corrections Policy</Button><Button href="/sponsored-content-policy" variant="outline">Sponsored Content Policy</Button><Button href="/advertise" variant="outline">Advertise With Us</Button></div></div></section>
      <CrmCallout />
      <Journey />
      <Collaborate />
      <div className="container-site -mt-6 pb-10 text-center">
        <Button href="/services" variant="outline">See our services</Button>
      </div>
    </>
  );
}
