import { categoryLabel, videoPlatform, type Video } from "@/content/videos";

/** Simple multi-word search over title, description, category and location. */
export function searchVideos(list: Video[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;
  return list.filter((v) => {
    const hay = `${v.title} ${v.description} ${categoryLabel(v)} ${v.location} ${videoPlatform(v)}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
