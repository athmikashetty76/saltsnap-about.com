import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";
import { getVideo, videoUrl, videoPlatform, categoryLabel, formatCount, videos } from "@/content/videos";
import { getCategory } from "@/content/categories";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { ThumbImage } from "@/components/ui/ThumbImage";
import { Play } from "lucide-react";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...videos.map((v) => ({ slug: v.slug })), { slug: "welcome-to-salt-snap" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = getVideo((await params).slug);
  if (!v) return {};
  return {
    title: v.title,
    description: v.description,
    alternates: { canonical: `/videos/${v.slug}/` },
    twitter: { card: "summary_large_image", title: v.title, description: v.description, images: [v.thumbnail] },
    openGraph: { url: `/videos/${v.slug}/`, title: v.title, description: v.description, images: [{ url: v.thumbnail }], type: "video.other" },
  };
}

export default async function VideoPage({ params }: Props) {
  const video = getVideo((await params).slug);
  if (!video) notFound();
  const category = getCategory(video.category);
  const related = videos.filter((v) => v.slug !== video.slug).sort((a, b) => Number(b.category === video.category) - Number(a.category === video.category)).slice(0, 3);

  return (
    <article className="relative isolate overflow-hidden pb-12 pt-6 md:pb-16 md:pt-8">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-0 -z-10 h-64 w-80 rotate-12 rounded-[45%] bg-tape/20" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-[45%] -z-10 h-48 w-80 -rotate-12 rounded-[45%] bg-tape/20" />
      <div className="container-site">
        <Link href="/videos" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" /> All videos
        </Link>
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0 rounded-3xl bg-card p-1.5 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.25)]"><VideoEmbed video={video} wide /></div>
          <div className="min-w-0">
          <Reveal stagger={0.08}>
            {category ? <Link href={`/categories/${category.slug}`} className="inline-flex items-center gap-2 rounded-full bg-peach px-4 py-2 text-sm font-medium hover:bg-peach">
              <CategoryIcon slug={category.slug} className="size-4" /> {category.title}
            </Link> : <span className="rounded-full bg-sand px-4 py-2 text-xs font-medium uppercase">{categoryLabel(video)}</span>}
            <h1 className="font-display mt-4 text-3xl leading-[1.08] sm:text-4xl lg:text-[clamp(2.5rem,4vw,3.5rem)] text-balance break-words">{video.title}</h1>
            <span aria-hidden="true" className="mt-3 block h-1 w-20 rounded-full bg-coral" />
            <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm text-muted">
              {video.location && <><MapPin className="size-4" aria-hidden="true" /> {video.location} · </>}{videoPlatform(video)}{video.views !== undefined && ` · ${formatCount(video.views)} views`}{video.likes !== undefined && ` · ${formatCount(video.likes)} likes`}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">{video.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={videoUrl(video)} external arrow={false} icon={<ExternalLink className="size-4" aria-hidden="true" />}>Watch on {videoPlatform(video)}</Button>
              <Button href="/collaborate" variant="outline">Let&apos;s Talk</Button>
            </div>
          </Reveal>
          </div>
        </div>
          <section aria-labelledby="related" className="mt-10 md:mt-14">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="related" className="font-display text-h2">More stories<span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-coral" /></h2>
              <Link href="/videos" className="text-sm font-medium text-ink transition-colors hover:text-coral">View all videos →</Link>
            </div>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((v) => (
                <li key={v.slug}>
                  <Link href={`/videos/${v.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-[0_8px_24px_-16px_rgba(0,0,0,0.25)] transition-transform duration-300 motion-safe:hover:-translate-y-1">
                    <span className="relative block aspect-video w-full overflow-hidden rounded-2xl bg-sand">
                      <ThumbImage src={v.thumbnail} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={"object-cover object-[center_35%] transition-transform duration-500 motion-safe:group-hover:scale-105"} />
                      <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-white/95 text-night"><Play className="size-4 fill-current" aria-hidden="true" /></span>
                      <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium text-ink">{categoryLabel(v)}</span>
                    </span>
                    <span className="min-w-0 flex-1 px-4 pb-4 pt-3">
                      <span className="block font-display text-xl leading-snug transition-colors group-hover:text-coral">{v.title}</span>
                      <span className="mt-1 block text-xs text-muted">{videoPlatform(v)} · {categoryLabel(v)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
      </div>
    </article>
  );
}
