import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye, Heart, Share2 } from "lucide-react";
import { caseStudies } from "@/content/work";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { videoUrl, formatCount } from "@/content/videos";
import { getCampaignReels } from "@/content/campaigns";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };
const get = (slug: string) => caseStudies.find((c) => c.slug === slug);

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = get((await params).slug);
  return c ? { title: c.title, description: c.challenge.split("\n")[0].slice(0, 155), alternates: { canonical: `/case-studies/${c.slug}/` } } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const study = get((await params).slug);
  if (!study) notFound();
  const campaigns = getCampaignReels(study.slug);
  const blocks = [
    ["The challenge", study.challenge],
    ["Our approach", study.approach],
    ["The outcome", study.outcome],
  ];
  return (
    <article className="container-site pb-20 pt-6">
      <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" /> All case studies
      </Link>
      <p className="eyebrow mt-6">{study.category} · {study.client}</p>
      <h1 className="font-display text-h2 mt-4 max-w-3xl text-balance">{study.title}</h1>
      {study.subtitle && <p className="mt-3 text-muted">{study.subtitle}</p>}
      <section aria-label="Brand overview" className={`mt-6 grid items-start gap-6 md:gap-10 ${campaigns.length ? "md:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)]" : "max-w-3xl"}`}>
        
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6" aria-label={`${study.client} brand`}>
            <div className={`relative h-20 w-44 sm:h-24 sm:w-52 ${study.slug === "byg-brewski" ? "rounded-lg bg-white" : ""}`}>{study.image?.startsWith("/brands/") ? <Image src={study.image} alt={`${study.client} logo`} data-brand={study.slug} fill sizes="144px" className={study.slug === "byg-brewski" ? "object-contain object-center p-2" : "object-contain object-left"} /> : <span className="grid h-full place-items-center p-2 text-center text-sm text-night">{study.client}</span>}</div>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">{study.subtitle || study.challenge.split("\n\n")[0]}</p>
      {study.info && <dl className="mt-6 grid gap-4 border-y border-ink/10 py-5 sm:grid-cols-2">{study.info.map(([label, value]) => <div key={label}><dt className="text-xs uppercase text-muted">{label}</dt><dd className="mt-1 font-medium">{value}</dd></div>)}</dl>}
          {study.verifiedEngagement?.asOf && (() => {
            const data = study.verifiedEngagement;
            const items = [{label:"Video views",value:data.views,Icon:Eye},{label:"Likes",value:data.likes,Icon:Heart},{label:"Shares",value:data.shares,Icon:Share2}].filter(item => typeof item.value === "number" && Number.isFinite(item.value) && item.value >= 0);
            return items.length ? <div className="mt-6"><dl className="flex flex-wrap gap-3">{items.map(({label,value,Icon}) => <div key={label} className="min-w-28 rounded-xl bg-coral/10 px-4 py-3"><dt className="text-sm text-muted">{label}</dt><dd className="mt-1 flex items-center gap-2 text-xl font-semibold"><Icon className="size-5" aria-hidden="true" />{formatCount(value!)}</dd></div>)}</dl><p className="mt-2 text-xs text-muted">Verified as of {data.asOf}</p></div> : null;
          })()}
          
        </div>
        {campaigns.length > 0 && <aside className="min-w-0 md:border-l md:border-ink/10 md:pl-6"><h2 className="font-display mb-5 text-h3">Related <span className="accent">reels.</span></h2><div className={`grid items-start gap-4 ${campaigns.length > 1 ? "sm:grid-cols-2" : "max-w-[220px]"}`}>{campaigns.map(campaign=><figure key={campaign.reelId}><VideoEmbed video={campaign}/><figcaption className="mt-3 text-sm font-medium">{campaign.title}</figcaption><p className="mt-1 text-sm text-muted">{campaign.description}</p><a href={videoUrl(campaign)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm underline underline-offset-4">View campaign on Instagram ↗</a></figure>)}</div></aside>}
      </section>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {blocks.map(([h, t]) => (
          <section key={h}>
            <h2 className="hand text-3xl text-coral">{h}</h2>
            {t.split("\n\n").map((paragraph, i) => <p key={i} className="mt-2 leading-relaxed text-ink/80">{paragraph}</p>)}
          </section>
        ))}
      </div>
      {(study.quote || study.takeaway) && <div className="mt-10 grid items-start gap-5 rounded-2xl bg-coral/5 p-6 md:grid-cols-2 md:p-8">{study.quote && <blockquote className="font-display text-xl italic leading-relaxed">{study.quote}</blockquote>}{study.takeaway && <section><h2 className="hand text-3xl text-coral">The Saltsnap takeaway</h2><p className="mt-2 leading-relaxed text-ink/80">{study.takeaway}</p></section>}</div>}
      {study.sample && <p className="mt-10 text-xs text-muted">This is a sample case study used to demonstrate the layout.</p>}
      <div className="mt-10">
        <Button href="/collaborate">Let&apos;s Talk</Button>
      </div>
    </article>
  );
}
