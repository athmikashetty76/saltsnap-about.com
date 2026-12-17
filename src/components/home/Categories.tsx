import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Flame } from "lucide-react";
import { categories } from "@/content/categories";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Reveal } from "@/components/ui/Reveal";

// Slightly different irregular corners per card


export function Categories() {
  return (
    <section aria-labelledby="categories-title" className="pt-6 pb-8 md:pt-8 md:pb-10">
      <div className="container-site grid gap-5 lg:grid-cols-[0.8fr_3fr] lg:gap-6">
        <Reveal stagger={0.08} className="flex flex-col justify-center">
          <p className="eyebrow hidden md:block">Explore by Category</p>
          <h2 id="categories-title" className="font-display text-h2 hidden md:mt-3 md:block">
            Stories
            <br />
            for every
            <br />
            <span className="accent">mood.</span>
          </h2>
          <h2 className="font-display flex items-center gap-2 text-[1.45rem] md:hidden">
            <Flame className="size-5 fill-coral text-coral" aria-hidden="true" /> Categories
          </h2>
          <p className="mt-4 hidden max-w-[15rem] text-sm leading-relaxed text-muted md:block">Food, people, places and more — content that keeps you informed, entertained and connected.</p>
          <Link href="/categories" className="group mt-4 hidden items-center gap-3 text-xs font-medium md:inline-flex">
            <span className="inline-flex size-11 items-center justify-center rounded-full border border-ink transition-colors group-hover:bg-ink group-hover:text-paper">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
            <span className="px-1 py-2">Explore All Categories →</span>
          </Link>
        </Reveal>

        {/* Desktop/tablet cards */}
        <Reveal as="ul" stagger={0.1} className="hidden grid-cols-2 gap-4 md:grid lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/categories/${c.slug}`} className="zoom-media lift group relative block aspect-[4/4.5] overflow-hidden bg-sand text-white" style={{ borderRadius: "1.35rem" }}>
                <Image src={c.image} alt="" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3">
                  <span className="mb-2 inline-flex size-8 items-center justify-center rounded-full bg-white text-night">
                    <CategoryIcon slug={c.slug} className="size-5" />
                  </span>
                  <span className="font-display block text-[1.5rem] leading-none">{c.title}</span>
                  <span className="mt-2 flex items-end justify-between gap-3">
                    <span className="text-xs leading-snug text-white/80">{c.short}</span>
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-night transition-colors group-hover:bg-coral group-hover:text-white">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </Reveal>

        {/* Mobile list */}
        <ul className="space-y-3 md:hidden">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/categories/${c.slug}`} className="flex items-center gap-4 rounded-2xl bg-sand/70 p-2 pr-4">
                <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                  <Image src={c.image} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{c.title}</span>
                  <span className="block text-xs text-muted">{c.short}</span>
                </span>
                <ChevronRight className="size-5 text-ink/60" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
