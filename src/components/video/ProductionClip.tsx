"use client";
import { useState } from "react";
import { ThumbImage } from "@/components/ui/ThumbImage";
import { Play, X } from "lucide-react";
const clips = [
 {id:"i76RqXDtsXQ",title:"Behind the camera",portrait:true},
 {id:"PPmHRhaLcWg",title:"Inside our studio",portrait:true},
 {id:"pHdTUAOzzRQ",title:"Bringing stories to life",portrait:true},
 {id:"WzuDIuOFIw4",title:"From script to screen",portrait:true},
] as const;
export function ProductionClip({index,compact=false,wide=false}:{index:0|1|2|3;compact?:boolean;wide?:boolean}) {
 const clip=clips[index]; const [playing,setPlaying]=useState(false);
 return <figure className="mx-auto w-full min-w-0"><div className={`relative mx-auto overflow-hidden rounded-2xl bg-night ${wide && !playing?"aspect-video w-full":wide && clip.portrait?"aspect-[9/16] max-w-[320px]":clip.portrait?(compact?"aspect-[9/16] max-w-[164px]":"aspect-[9/16] max-w-[260px]"):"aspect-video"}`}>
 {playing?<iframe src={`https://www.youtube-nocookie.com/embed/${clip.id}?playsinline=1&autoplay=1&mute=1`} title={clip.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full"/>:<button type="button" onClick={()=>setPlaying(true)} aria-label={`Play ${clip.title}`} className="group absolute inset-0 w-full"><ThumbImage src={`/images/youtube-${clip.id}${wide && index !== 0 ? "-wide" : ""}.webp?v=1`} alt={`YouTube thumbnail for ${clip.title}`} fill loading="lazy" sizes={compact?"164px":"(max-width:768px) 90vw, 40vw"} className="object-cover object-center transition-opacity duration-300 group-hover:opacity-90"/><span className="absolute inset-0 grid place-items-center"><span className={`grid ${wide?"h-12 w-16 rounded-xl bg-[#ff0033] text-white":compact?"size-11":"size-14"} place-items-center ${wide?"":"rounded-full bg-white text-night"}`}><Play className="size-6 fill-current"/></span></span></button>}
 </div>{playing && <button type="button" onClick={()=>setPlaying(false)} className="mx-auto mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/15 px-4 text-sm text-ink transition-colors hover:border-coral hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"><X className="size-4" aria-hidden="true"/>Close player</button>}{!compact && <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted"><span>{clip.title} · Studio footage</span><a href={`https://www.youtube.com/shorts/${clip.id}`} target="_blank" rel="noopener noreferrer" className="underline">Watch on YouTube</a></figcaption>}</figure>;
}
