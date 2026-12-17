"use client";

import { ThumbImage } from "@/components/ui/ThumbImage";
import Link from "next/link";
import { Flame, Play } from "lucide-react";
import { featuredVideo, homepageVideos, videoUrl, categoryLabel, formatCount } from "@/content/videos";
import { tornClipPath } from "@/components/art";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedVideo() {
  const others = homepageVideos.filter((v) => v.slug !== featuredVideo.slug).slice(0, 3);
  const [before, after] = featuredVideo.highlight ? featuredVideo.title.split(featuredVideo.highlight) : [featuredVideo.title, ""];

  return (
    <section aria-labelledby="featured-title">
      {/* Desktop / tablet: cinematic featured block */}
      <div className="container-site hidden md:block">
        <div className="relative overflow-hidden bg-night text-white" style={{ clipPath: tornClipPath({ amp: 14, seed: 11 }) }}>
          <div className="absolute inset-y-0 right-0 w-[78%]">
            <ThumbImage src={featuredVideo.thumbnail} alt="" fill sizes="(max-width: 1280px) 78vw, 1000px" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-night via-night/55 to-night/10" />
            <div className="absolute inset-0 bg-gradient-to-l from-night/85 via-transparent to-transparent" />
          </div>

          <div className="relative grid min-h-[24rem] grid-cols-[1.3fr_1fr] gap-8 px-8 py-12 lg:min-h-[26rem] lg:grid-cols-[1.4fr_0.9fr] lg:px-12">
            <Reveal stagger={0.08} className="flex flex-col justify-center">
              <p className="eyebrow flex items-center gap-3 text-white">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-coral">
                  <Play className="size-2.5 fill-white" aria-hidden="true" />
                </span>
                Featured Video
              </p>
              <h2 id="featured-title" className="font-display text-h2 mt-5 max-w-[34rem]">
                {before.trim()}
                {featuredVideo.highlight && <em className="accent-serif block">{featuredVideo.highlight}</em>}
                {after}
              </h2>
              <p className="mt-5 text-sm text-white/80">{featuredVideo.description.split(".").slice(0, 3).join(".")}.</p>
              {featuredVideo.likes !== undefined && <p className="mt-2 text-xs text-white/80">{formatCount(featuredVideo.likes)} likes on Instagram</p>}
              <div>
                <a href={videoUrl(featuredVideo)} target="_blank" rel="noopener noreferrer" className="group mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-night transition-colors hover:bg-coral hover:text-white">
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-night text-white group-hover:bg-white group-hover:text-coral">
                    <Play className="size-3 fill-current" aria-hidden="true" />
                  </span>
                  Watch Now
                </a>
              </div>
            </Reveal>

            <Reveal as="ul" stagger={0.1} className="flex flex-col justify-center gap-4 self-center" y={20}>
              {others.map((v) => (
                <li key={v.slug}>
                  <a href={videoUrl(v)} target="_blank" rel="noopener noreferrer" className="group flex w-full items-center gap-4 rounded-xl p-1.5 text-left transition-colors hover:bg-white/10">
                    <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/20 lg:w-32">
                      <ThumbImage src={v.thumbnail} alt="" fill sizes="128px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <span className="absolute inset-0 flex items-center justify-center bg-night/20">
                        <Play className="size-5 fill-white text-white" aria-hidden="true" />
                      </span>
                    </span>
                    <span>
                      <span className="block text-sm font-medium leading-snug">{v.title}</span>
                      <span className="mt-1 block text-xs capitalize text-white/60">{categoryLabel(v)} · {v.location}</span>
                    </span>
                  </a>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </div>

      {/* Mobile: trending carousel */}
      <div className="md:hidden">
        <div className="container-site flex items-center justify-between">
          <h2 className="font-display flex items-center gap-2 text-[1.45rem]">
            <Flame className="size-5 fill-coral text-coral" aria-hidden="true" /> Trending Now
          </h2>
          <Link href="/videos" className="text-xs font-medium text-muted">View All →</Link>
        </div>
        <ul className="no-scrollbar mt-4 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto px-[var(--gutter)] pb-2">
          {homepageVideos.map((v) => (
            <li key={v.slug} className="w-[46%] shrink-0 snap-start">
              <a href={videoUrl(v)} target="_blank" rel="noopener noreferrer" className="block w-full text-left">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-sand">
                  <ThumbImage src={v.thumbnail} alt="" fill sizes="46vw" className="object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 inline-flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/90">
                    <Play className="size-4 fill-white text-white" aria-hidden="true" />
                  </span>
                  <span className="absolute inset-x-2.5 bottom-2 text-[0.72rem] font-medium leading-tight text-white">{v.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
