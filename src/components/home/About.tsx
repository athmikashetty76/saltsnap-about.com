import Image from "next/image";
import { Clapperboard, MapPin, TrendingUp, Users } from "lucide-react";
import { Stamp, Tape } from "@/components/art";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";
import { Polaroid } from "@/components/ui/Polaroid";
import { Reveal } from "@/components/ui/Reveal";

const highlights = [
  { icon: Clapperboard, label: "Original Content" },
  { icon: Users, label: "Real People" },
  { icon: TrendingUp, label: "Trending Stories" },
  { icon: MapPin, label: "South India Focus" },
];

export function About() {
  return (
    <section aria-labelledby="about-title" className="bg-fibre relative overflow-hidden py-8 md:py-12">
      <div className="container-site grid items-center gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        {/* Collage */}
        <div className="relative mx-auto aspect-[1.15/1] w-full max-w-[27rem] max-md:hidden">
          <Parallax speed={0.06} className="absolute left-0 top-[4%] w-[46%]">
            <Polaroid src="/images/production-food.webp" alt="Saltsnap food content production" width={4} height={5} rotate={-5} sizes="22vw" />
            <Tape className="-top-2 left-1/3" rotate={-4} />
          </Parallax>
          <Parallax speed={0.12} className="absolute right-[4%] top-0 w-[48%]">
            <Polaroid src="/images/about-temple.webp" alt="AI-generated illustration inspired by Udupi Shri Krishna Temple" width={4} height={3} rotate={4} sizes="24vw" />
            <Tape className="-top-2 right-6" rotate={8} />
          </Parallax>
          <Parallax speed={0.04} className="absolute bottom-[2%] right-0 w-[56%]">
            <Polaroid src="/images/about-team.webp" alt="AI-generated composite of five Salt Snap team members" width={4} height={3} rotate={-2} sizes="28vw" />
          </Parallax>
          <div className="absolute bottom-[6%] left-[2%] w-[38%] -rotate-6 bg-[#fffdf7] text-night px-4 pb-5 pt-6 shadow-[0_10px_24px_-16px_rgb(17_17_17/0.5)]">
            <Tape className="-top-3 left-1/4" rotate={-10} />
            <p className="hand text-[clamp(1.1rem,1.8vw,1.5rem)] leading-tight">From Bengaluru to Mangaluru and beyond…</p>
          </div>
        </div>
        {/* Mobile: single framed photo */}
        <div className="relative md:hidden">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/production-food.webp" alt="Saltsnap food content production" fill sizes="100vw" className="object-cover object-[center_65%]" />
          </div>
        </div>

        <Reveal stagger={0.08} className="relative">
          <Stamp className="absolute -top-6 right-0 w-24 rotate-12 md:w-32 lg:-right-2 lg:-top-10" />
          <p className="eyebrow">About Salt Snap</p>
          <h2 id="about-title" className="font-display text-h2 mt-3 max-w-[20ch] pr-24 md:pr-0">
            Stories, Strategy &amp; <em className="accent-serif">Technology.</em>
          </h2>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">From South Indian storytelling to digital marketing, consulting and marketing technology — we help brands connect and grow.</p>
          <ul className="mt-5 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="text-center">
                <Icon className="mx-auto size-7 stroke-[1.5]" aria-hidden="true" />
                <span className="mt-2 block text-xs leading-tight">{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-8">
            <Button href="/about">Know Our Story</Button>
            <p className="hand hidden -rotate-6 text-2xl leading-tight xl:block">
              Stories · People · Culture
              <br />
              South India Always.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
