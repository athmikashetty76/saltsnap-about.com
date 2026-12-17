"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ExternalLink, X } from "lucide-react";
import Link from "next/link";
import { videoEmbedUrl, videoUrl, videoPlatform, type Video } from "@/content/videos";

type Ctx = { openVideo: (v: Video) => void };
const VideoModalContext = createContext<Ctx>({ openVideo: () => {} });
export const useVideoModal = () => useContext(VideoModalContext);

/** Plays official Instagram reels in a lightweight modal (embed loads on demand). */
export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<Video | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const openVideo = useCallback((v: Video) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setVideo(v);
  }, []);
  const close = useCallback(() => {
    setVideo(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!video) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [video, close]);

  return (
    <MotionConfig reducedMotion="user">
    <VideoModalContext.Provider value={{ openVideo }}>
      {children}
      <AnimatePresence>
        {video && (
          <motion.div className="fixed inset-0 z-[75] flex items-center justify-center bg-night/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div role="dialog" aria-modal="true" aria-label={video.title} className="relative flex max-h-[92dvh] w-full max-w-[400px] flex-col overflow-hidden rounded-2xl bg-paper" initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
                <p className="truncate text-sm font-medium">{video.title}</p>
                <button ref={closeBtn} type="button" onClick={close} aria-label="Close video" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-sand">
                  <X className="size-5" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto bg-white">
                <iframe src={videoEmbedUrl(video)} title={video.title} className="block h-[min(72dvh,640px)] w-full" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowFullScreen loading="lazy" />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <Link href={`/videos/${video.slug}`} onClick={() => setVideo(null)} className="font-medium underline-offset-4 hover:underline">Video details</Link>
                <a href={videoUrl(video)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-coral hover:underline">
                  Open on {videoPlatform(video)} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </VideoModalContext.Provider>
    </MotionConfig>
  );
}
