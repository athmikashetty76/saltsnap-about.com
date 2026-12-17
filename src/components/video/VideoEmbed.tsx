"use client";

import { ThumbImage } from "@/components/ui/ThumbImage";
import { useState } from "react";
import { Play } from "lucide-react";
import { videoEmbedUrl, videoPlatform, type Video } from "@/content/videos";

/** Click-to-load Instagram reel player (keeps third-party scripts off initial load). */
export function VideoEmbed({ video, wide = false }: { video: Video; wide?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative mx-auto ${(video.platform === "drive" || video.platform === "youtube") && video.format !== "short" ? "aspect-video" : "aspect-[9/16]"} w-full ${(video.platform === "youtube" && video.format !== "short") ? "max-w-none" : wide ? "max-w-[380px]" : "max-w-[320px]"} overflow-hidden rounded-2xl bg-night`}>
      {playing ? (
        <iframe src={videoEmbedUrl(video)} title={video.title} className="absolute inset-0 h-full w-full bg-white" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${video.title}`}>
          <ThumbImage src={video.thumbnail} alt="" fill sizes="420px" className={`${video.format === "short" || (video.platform ?? "instagram") === "instagram" ? "object-contain" : "object-cover"} opacity-80 transition-transform duration-700 group-hover:scale-105`} />
          <span className="absolute left-1/2 top-1/2 inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-night transition-colors group-hover:bg-coral group-hover:text-white">
            <Play className="size-8 translate-x-0.5 fill-current" aria-hidden="true" />
          </span>
          <span className="absolute inset-x-0 bottom-5 text-center text-xs text-white/80">Plays via {videoPlatform(video)}</span>
        </button>
      )}
    </div>
  );
}
