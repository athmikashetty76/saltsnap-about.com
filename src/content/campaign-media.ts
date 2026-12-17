import { videos } from './videos';
const ids: Record<string, string[]> = {
  'byg-brewski': ['DD6gHWfvgbJ'],
  'secret-alchemist': ['DOYlcAJEfEo'],
  'boroka-gin-tonic': ['DRcfOvHgV6s'],
  'tandoor-restaurant': ['C29_hswsfQR'],
  'swiggy-price-crash-alert': ['DGTZKIkzwkz'],
};

export function campaignReels(slug: string) {
  return (ids[slug] ?? []).flatMap(id => videos.filter(v => v.reelId === id).slice(0, 1));
}
