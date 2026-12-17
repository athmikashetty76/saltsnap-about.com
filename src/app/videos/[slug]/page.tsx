import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";
import { getVideo, videoUrl, videoPlatform, categoryLabel, formatCount, videos } from "@/content/videos";
import { getCategory } from "@/content/categories";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { ThumbImage } from "@/components/ui/ThumbImage";
import { Play, ChevronRight } from "lucide-react";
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
  const portrait = (video.platform !== "drive" && video.platform !== "youtube") || video.format === "short";
  const related = videos.filter((v) => v.slug !== video.slug).sort((a, b) => Number(b.category === video.category) - Number(a.category === video.category)).slice(0, 3);

  return (
    <article className="pb-12 pt-6 md:pt-8">
      <div className="container-site">
        <Link href="/videos" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" /> All videos
        </Link>
        <div className={`mt-4 grid items-start gap-6 lg:gap-10 ${portrait ? "lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"}`}>
          <div className={portrait ? "mx-auto w-full max-w-[320px]" : "w-full"}><VideoEmbed video={video} /></div>
          <div className="min-w-0">
          <Reveal stagger={0.08}>
            {category ? <Link href={`/categories/${category.slug}`} className="inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-xs font-medium uppercase tracking-wider hover:bg-peach">
              <CategoryIcon slug={category.slug} className="size-4" /> {category.title}
            </Link> : <span className="rounded-full bg-sand px-4 py-2 text-xs font-medium uppercase">{categoryLabel(video)}</span>}
            <h1 className="font-display mt-3 text-3xl leading-tight md:text-4xl text-balance">{video.title}</h1>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
              {video.location && <><MapPin className="size-4" aria-hidden="true" /> {video.location} · </>}{videoPlatform(video)}{video.views !== undefined && ` · ${formatCount(video.views)} views`}{video.likes !== undefined && ` · ${formatCount(video.likes)} likes`}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">{video.description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={videoUrl(video)} external arrow={false} icon={<ExternalLink className="size-4" aria-hidden="true" />}>Watch on {videoPlatform(video)}</Button>
              <Button href="/collaborate" variant="outline">Let&apos;s Talk</Button>
            </div>
          </Reveal>
          <section aria-labelledby="related" className="mt-7 border-t border-ink/10 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="related" className="font-display text-2xl">More stories</h2>
              <Link href="/videos" className="text-sm text-muted transition-colors hover:text-coral">All videos →</Link>
            </div>
            <ul className="mt-3 grid gap-2">
              {related.map((v) => (
                <li key={v.slug}>
                  <Link href={`/videos/${v.slug}`} className="group flex items-center gap-3 rounded-xl p-2 transition-colors duration-300 hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral">
                    <span className="relative block aspect-video w-24 shrink-0 overflow-hidden rounded-lg bg-sand sm:w-28">
                      <ThumbImage src={v.thumbnail} alt="" fill sizes="112px" className={`${v.format === "short" || (v.platform ?? "instagram") === "instagram" ? "object-contain" : "object-cover"} transition-transform duration-500 motion-safe:group-hover:scale-105`} />
                      <span className="absolute inset-0 grid place-items-center bg-night/20"><Play className="size-5 fill-white text-white" aria-hidden="true" /></span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base leading-snug transition-colors group-hover:text-coral sm:text-lg">{v.title}</span>
                      <span className="mt-1 block text-xs text-muted">{videoPlatform(v)} · {categoryLabel(v)}</span>
                    </span>
                    <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          </div>
        </div>
      </div>
    </article>
  );
}
