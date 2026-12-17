import { Clapperboard, Mic, Palmtree, Utensils, type LucideProps } from "lucide-react";
import type { CategorySlug } from "@/content/categories";

const map = { food: Utensils, voxpop: Mic, entertainment: Clapperboard, lifestyle: Palmtree } as const;

export function CategoryIcon({ slug, ...props }: { slug: CategorySlug } & LucideProps) {
  const Icon = map[slug];
  return <Icon aria-hidden="true" {...props} />;
}
