import { videos } from "./videos";
const campaignIds: Record<string, string[]> = {
  "byg-brewski": ["DD6gHWfvgbJ"],
  "secret-alchemist": ["DOYlcAJEfEo"],
  "boroka-gin-tonic": ["DRcfOvHgV6s"],
  "tandoor-restaurant": ["C29_hswsfQR", "C2AND6Js_w0"],
  "swiggy-price-crash-alert": ["DGTZKIkzwkz"],
};
export function getCampaignReels(slug: string) {
  return (campaignIds[slug] ?? []).flatMap(id => videos.filter(v => v.reelId === id));
}
