import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { categories, getCategory } from "@/content/categories";
import { videos, suppliedReels } from "@/content/videos";
import { creators } from "@/content/creators";
import { VideoCard } from "@/components/video/VideoCard";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Button } from "@/components/ui/Button";
import { tornClipPath } from "@/components/art";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return { title: `${c.title} Stories`, description: c.description, alternates: { canonical: `/categories/${c.slug}/` }, openGraph: { title: `${c.title} Stories`, description: c.description, url: `/categories/${c.slug}/`, images: [{ url: c.image }] } };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const curatedIds = new Set([...suppliedReels.map(v => v.reelId), "C2AND6Js_w0"]);
  const list = videos.filter(v => v.category === category.slug).sort((a,b) => Number(curatedIds.has(b.reelId)) - Number(curatedIds.has(a.reelId))).slice(0, 7);
  const people = creators.filter((c) => c.focus.includes(category.slug));

  return (
    <div className="pb-20 pt-6">
      <div className="container-site">
        <Link href="/categories" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-night">
          <ArrowLeft className="size-4" aria-hidden="true" /> All categories
        </Link>
        <header className="relative mt-4 overflow-hidden bg-night text-white" style={{ clipPath: tornClipPath({ amp: 12, seed: 5 }) }}>
          <Image src={category.image} alt="" fill priority sizes="100vw" className="object-cover opacity-70" style={{ objectPosition: category.bannerFocus ?? "50% 50%" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/70 to-transparent" />
          <div className="absolute inset-y-0 right-0 hidden w-[52%] md:block"><Image src={category.image} alt="" fill sizes="50vw" className="object-contain object-right opacity-90" /></div>
          <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/50 to-transparent" />
          <div className="relative max-w-xl px-6 py-14 md:px-12 md:py-20">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-night">
              <CategoryIcon slug={category.slug} className="size-6" />
            </span>
            <h1 className="font-display text-hero mt-5">{category.title}</h1>
            <p className="mt-4 text-white/85">{category.description}</p>
          </div>
        </header>

        <section aria-labelledby="cat-videos" className="mt-14">
          <h2 id="cat-videos" className="font-display text-h3">Latest {category.title.toLowerCase()} stories</h2>
          {list.length ? (
            <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((v, index) => (
                <li key={v.slug}>
                  <VideoCard video={v} eager={index < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-3xl bg-sand p-10 text-center">
              <p className="font-display text-h3">New {category.title.toLowerCase()} stories are on the way.</p>
              <p className="mt-2 text-sm text-muted">Follow us on Instagram so you don&apos;t miss them.</p>
            </div>
          )}
        </section>

        {people.length > 0 && (
          <section aria-labelledby="cat-creators" className="mt-16">
            <h2 id="cat-creators" className="font-display text-h3">Who tells these stories</h2>
            <ul className="mt-6 flex flex-wrap gap-6">
              {people.map((p) => (
                <li key={p.slug}>
                  <Link href={`/creators/${p.slug}`} className="group flex items-center gap-3 rounded-full bg-sand py-1.5 pl-1.5 pr-5 hover:bg-peach">
                    <span className="relative size-12 overflow-hidden rounded-full">
                      <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="text-sm font-medium">{p.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-16">
          <Button href={`/videos?category=${category.slug}`}>Browse all {category.title.toLowerCase()} videos</Button>
        </div>
      </div>
    </div>
  );
}
