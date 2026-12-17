import { InstagramIcon, YouTubeIcon } from "@/components/ui/SocialIcons";
import { ThumbImage } from "@/components/ui/ThumbImage";
import Link from "next/link";
import { Play, Film } from "lucide-react";
import { categoryLabel, videoPlatform, formatCount, type Video } from "@/content/videos";

export function VideoCard({ video, portraitAware = false }: { video: Video; portraitAware?: boolean }) {
  return (
    <Link href={`/videos/${video.slug}`} className="zoom-media group block">
      <span className={`lift relative block overflow-hidden rounded-2xl bg-sand ${portraitAware ? "aspect-[4/3]" : "aspect-video"}`}>
        <ThumbImage src={video.thumbnail} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className={video.format === "short" || (video.platform ?? "instagram") === "instagram" ? "object-contain" : "object-cover object-top"} />
        <span className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 inline-flex size-11 items-center justify-center rounded-full bg-white/95 text-night transition-colors group-hover:bg-coral group-hover:text-white">
          <Play className="size-4 translate-x-px fill-current" aria-hidden="true" />
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-wider">{categoryLabel(video)}</span>
      </span>
      <span className="mt-3 block font-display text-xl leading-snug group-hover:text-coral">{video.title}</span>
      <span className="mt-1 flex items-center gap-1.5 text-sm text-muted">{video.platform === "drive" ? <Film className="size-4 shrink-0" aria-hidden="true" /> : video.platform === "youtube" ? <YouTubeIcon className="size-4 shrink-0" /> : <InstagramIcon className="size-4 shrink-0" />}{[videoPlatform(video), video.location, video.views !== undefined ? `${formatCount(video.views)} views` : "", video.likes !== undefined ? `${formatCount(video.likes)} likes` : ""].filter(Boolean).join(" · ")}</span>
    </Link>
  );
}
