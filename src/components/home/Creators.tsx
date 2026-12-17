"use client";

import Image from "next/image";
import Link from "next/link";
import { Flame } from "lucide-react";
import { creators } from "@/content/creators";
import { Scribble } from "@/components/art";
import { Reveal } from "@/components/ui/Reveal";

export function Creators() {
  return (
    <section aria-labelledby="creators-title" className="border-y border-ink/5 bg-paper py-7 md:py-10">
      <div className="container-site grid items-center gap-4 lg:grid-cols-[0.9fr_2.6fr] lg:gap-8">
        <Reveal stagger={0.08}>
          <p className="eyebrow hidden md:block">Meet our creators</p>
          <h2 id="creators-title" className="font-display mt-0 text-[1.45rem] md:mt-2 md:text-h3">
            <Flame className="mr-2 inline size-5 fill-coral text-coral md:hidden" aria-hidden="true" />
            <span className="md:hidden">Our Creators</span>
            <span className="hidden md:inline">The People Behind the Stories.</span>
          </h2>
          <p className="mt-3 hidden max-w-xs text-sm leading-relaxed text-muted md:block">A growing community of creators, storytellers and culture lovers from across South India.</p>
        </Reveal>

        <div className="relative flex min-w-0 items-center gap-3">
          <Scribble className="pointer-events-none absolute -left-24 -top-6 hidden w-24 lg:block" />
          <ul id="creator-track" className="grid min-w-0 flex-1 grid-cols-2 gap-4 py-2 sm:grid-cols-4 md:gap-3" aria-label="Creators">
            {creators.map((c) => (
              <li key={c.slug} className="min-w-0">
                <Link href={`/creators/${c.slug}`} className="group block text-center">
                  <span className="relative mx-auto block size-[4.5rem] sm:size-[5.2rem] overflow-hidden rounded-full border-[3px] border-paper bg-sand shadow-[0_0_0_1.5px_var(--color-sand)] transition-shadow duration-300 group-hover:shadow-[0_0_0_2px_var(--color-coral)] md:size-[7rem] xl:size-[7.5rem]">
                    <Image src={c.image} alt={`${c.name}, ${c.role}`} fill sizes="128px" style={{ objectPosition: ["aldrin-fernandes", "priyana-dsouza"].includes(c.slug) ? "center 25%" : "center" }} className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="mt-2.5 block text-xs font-medium leading-tight md:text-sm">{c.name}</span>
                  <span className="block text-[0.68rem] text-muted">{!c.namePending && c.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
