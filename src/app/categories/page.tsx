import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/content/categories";
import { videos } from "@/content/videos";
import { PageHeader } from "@/components/ui/PageHeader";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore Salt Snap stories by mood — Food, Voxpop, Entertainment and Lifestyle from South India.",
  alternates: { canonical: "/categories/" },
};

export default function CategoriesPage() {
  return (
    <>
      <PageHeader eyebrow="Explore by category" title={<>Stories for every <span className="accent">mood.</span></>} intro="Food, people, places and more — content that keeps you informed, entertained and connected." />
      <Reveal as="ul" stagger={0.1} className="container-site grid gap-5 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => {
          const count = videos.filter((v) => v.category === c.slug).length;
          return (
            <li key={c.slug}>
              <Link href={`/categories/${c.slug}`} className="zoom-media lift group relative block aspect-[3/4] overflow-hidden bg-sand text-white" style={{ borderRadius: i % 2 ? "1.4rem 2.6rem 1.4rem 2.2rem" : "2.4rem 1.2rem 2rem 1.4rem" }}>
                <Image src={c.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/25 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
                  <span>
                    <span className="mb-3 inline-flex size-9 items-center justify-center rounded-full bg-white text-night">
                      <CategoryIcon slug={c.slug} className="size-5" />
                    </span>
                    <span className="font-display block text-[1.6rem] leading-none">{c.title}</span>
                    <span className="mt-2 block max-w-sm text-sm text-white/80">{c.short} · {count ? `${count} ${count === 1 ? "video" : "videos"}` : "New stories soon"}</span>
                  </span>
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-night transition-colors group-hover:bg-coral group-hover:text-white">
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </Reveal>
    </>
  );
}
