import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { creators, getCreator } from "@/content/creators";
import { socials } from "@/content/site";
import { Tape } from "@/components/art";
import { Button } from "@/components/ui/Button";
import styles from "./profile.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return creators.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCreator((await params).slug);
  if (!c) return {};
  return { title: `${c.name} | ${c.role}`, description: c.bio.split("\n\n")[0].split(/(?<=\.)\s/)[0], alternates: { canonical: `/creators/${c.slug}/` } };
}
export default async function CreatorPage({ params }: Props) {
  const creator = getCreator((await params).slug);
  if (!creator) notFound();
  const idx = creators.indexOf(creator);
  const prev = creators[(idx - 1 + creators.length) % creators.length];
  const next = creators[(idx + 1) % creators.length];
  return (
    <div className={`container-site ${styles.page}`}>
      <Link href="/creators" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft className="size-4" aria-hidden="true" /> All creators</Link>
      <article className={styles.profile}>
        <aside className={styles.sidebar}>
          <div className={`polaroid relative ${styles.portrait}`}>
            <div className="relative aspect-square overflow-hidden bg-sand">
              <Image src={creator.image} alt={creator.name} fill priority sizes="(max-width: 600px) 220px, 250px" style={{ objectPosition: ["aldrin-fernandes", "priyana-dsouza"].includes(creator.slug) ? "center 22%" : "center" }} className="object-cover" />
            </div>
            <span className="hand absolute inset-x-2 bottom-2 text-center text-xl text-night">{creator.name}</span>
            <Tape className="-top-2 left-1/3" rotate={-6} />
          </div>
          {creator.highlights.length > 0 && <div className={styles.highlights}>
            <p className="eyebrow">Journey notes</p>
            <ul>{creator.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>}
        </aside>
        <div className={styles.story}>
          <p className="eyebrow">The people behind Saltsnap</p>
          <h1>{creator.name}<span className="accent">.</span></h1>
          <p className={styles.role}>{creator.role} <span aria-hidden="true">·</span> Saltsnap</p>
          <div className={styles.bio}>{creator.bio.split("\n\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
          <div className={styles.actions}>
            <Button href={creator.instagram ?? socials.instagram} external>{creator.instagram ? "Follow on Instagram" : "Follow Salt Snap"}</Button>
            <Button href="/collaborate" variant="outline">Let&apos;s Talk</Button>
          </div>
        </div>
      </article>
      <nav className={styles.more} aria-label="More creators">
        <Link href={`/creators/${prev.slug}`}>← {prev.name}</Link>
        <Link href="/creators">Meet all creators <ArrowUpRight size={14} aria-hidden="true" /></Link>
        <Link href={`/creators/${next.slug}`}>{next.name} →</Link>
      </nav>
    </div>
  );
}
