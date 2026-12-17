"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { heroCutout, site } from "@/content/site";
import { featuredVideo } from "@/content/videos";
import { Arrow, BrushStroke, Tape } from "@/components/art";
import { CommunityAvatars } from "@/components/ui/Avatars";
import { Polaroid } from "@/components/ui/Polaroid";
import { useVideoModal } from "@/components/video/VideoModal";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { openVideo } = useVideoModal();

  const line: Variants = {
    hidden: { y: "105%" },
    show: (i: number) => ({ y: 0, opacity: 1, transition: { duration: 0.6, delay: 0.05 + i * 0.08, ease } }),
  };
  const fade: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.25 + i * 0.06, ease } }),
  };
  const photo: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.94 },
    show: (i: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, delay: 0.1 + i * 0.1, ease } }),
  };
  
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-9 pt-6 md:pb-12 md:pt-9">
      <div className="container-site grid items-center gap-6 lg:grid-cols-[1fr_1.08fr] lg:gap-9">
        {/* Copy */}
        <motion.div initial="hidden" animate="show" className="relative z-10">
          <motion.p variants={fade} custom={0} className="eyebrow max-w-[16rem] leading-[1.9]">
            {site.eyebrow}
          </motion.p>
          <h1 id="hero-title" className="font-display mt-3 text-[clamp(2.35rem,4.4vw,4.6rem)] leading-[1.08]">
            <span className="block overflow-hidden pb-[0.08em]"><motion.span variants={line} custom={0} className="block">We help businesses</motion.span></span>
            <span className="block overflow-hidden pb-[0.08em]"><motion.span variants={line} custom={1} className="block">get discovered,</motion.span></span>
            <span className="block overflow-hidden pb-[0.08em]"><motion.span variants={line} custom={2} className="block">build influence</motion.span></span>
            <span className="block overflow-hidden pb-[0.18em]"><motion.span variants={line} custom={3} className="block">and <span className="accent brand-vibes">grow.</span></motion.span></span>
          </h1>
          <motion.p variants={fade} custom={1} className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink/80 md:text-base">
            Salt Snap is a South Indian media house and marketing agency built on real people and real conversations. From reels and creator collaborations to launches, sponsored articles, and CRM setup, we help hospitality industry, businesses, startups, Real estate and brands get noticed and get customers.
          </motion.p>
          <motion.div variants={fade} custom={2} className="mt-5 flex flex-wrap items-center gap-3">
            <Link href="/collaborate" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:opacity-85">Let&apos;s Talk <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <button type="button" onClick={() => openVideo(featuredVideo)} className="group inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-ink hover:text-coral">
              <span className="grid size-10 place-items-center rounded-full border border-ink/40 group-hover:border-coral"><Play className="size-4 fill-current" aria-hidden="true" /></span> Watch Our Latest
            </button>
          </motion.div>
          <motion.div variants={fade} custom={3} className="mt-5">
            <CommunityAvatars />
          </motion.div>
        </motion.div>

        {/* Collage */}
        <motion.div initial="hidden" animate="show" className="relative mx-auto aspect-[1/0.95] w-full max-w-[36rem] md:aspect-[1/0.81] lg:max-w-none" aria-label="Photo collage of Salt Snap stories">
          <BrushStroke className="absolute left-[2%] top-[0%] h-[96%] w-[72%] -rotate-6 max-md:left-[8%] max-md:w-[84%]" />

          {/* Main portrait */}
          <motion.div variants={photo} custom={0} className="absolute left-[14%] top-[5%] h-[82%] w-[46%] max-md:left-[22%] max-md:top-[4%] max-md:h-[86%] max-md:w-[66%]">
            <div className="relative h-full w-full -rotate-2 overflow-hidden rounded-[6px] shadow-[0_24px_50px_-28px_rgb(17_17_17/0.6)]">
              <Image src="/images/hero-food.webp" alt="Two people taking part in a street interview" fill priority sizes="(max-width: 1024px) 60vw, 28vw" className="object-cover object-[55%_30%]" />
            </div>
            <Tape className="-top-3 left-[38%]" rotate={4} />
            {heroCutout && (
              // Pop-out: the cut-out is scaled past the frame so the subject overlaps it
              <div className="pointer-events-none absolute -inset-x-[8%] -top-[12%] bottom-0 -rotate-2">
                <Image src={heroCutout} alt="" fill sizes="(max-width: 1024px) 70vw, 32vw" className="object-cover object-[55%_30%] [clip-path:inset(0_0_30%_0)]" />
              </div>
            )}
          </motion.div>

          {/* Handwritten note */}
          <motion.p variants={fade} custom={2} className="hand absolute left-0 top-[8%] -rotate-[14deg] text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.05] text-ink">
            Real
            <br />
            People
            <br />
            Real
            <br />
            Stories
          </motion.p>
          <Arrow variant="curl" className="absolute bottom-[12%] left-[0%] w-[16%] rotate-[150deg] text-ink/80 max-md:bottom-[20%] max-md:w-[20%]" />

          {/* Bengaluru polaroid */}
          <motion.div variants={photo} custom={1} className="absolute right-[2%] top-0 w-[30%] max-md:hidden">
            <div>
              <Polaroid src="/images/bengaluru-portrait.webp" alt="Woman smiling while enjoying noodles" width={4} height={5} rotate={5} caption="Bengaluru Vibes" sizes="(max-width: 768px) 40vw, 18vw" />
            </div>
            <Tape className="-top-2 left-1/3" rotate={-8} />
          </motion.div>

          {/* Mangaluru polaroid */}
          <motion.div variants={photo} custom={2} className="absolute bottom-[4%] right-0 w-[36%] max-md:hidden">
            <div>
              <Polaroid src="/images/mangaluru-coast.webp" alt="Woman enjoying an omelette platter at a restaurant" width={4} height={3} rotate={-4} caption="Mangaluru Stories" sizes="(max-width: 768px) 45vw, 20vw" />
            </div>
            <Tape className="-top-2 right-4" rotate={10} />
          </motion.div>

          {/* Sticker badge */}
          <motion.div variants={fade} custom={3} className="absolute right-[34%] top-[-2%] z-20 flex size-[clamp(4.6rem,8vw,6rem)] rotate-12 flex-col items-center justify-center rounded-full bg-[#0667c7] text-center text-white shadow-[3px_3px_0_var(--color-ink)] max-md:right-[2%] max-md:top-[2%]">
            <span className="text-[0.6rem] font-semibold uppercase tracking-widest">New reels</span>
            <span className="hand text-xl leading-none">every week</span>
          </motion.div>
          <motion.p variants={fade} custom={4} className="hand absolute -bottom-3 left-[22%] -rotate-2 whitespace-nowrap text-[clamp(0.95rem,1.6vw,1.35rem)] text-ink/90 max-md:hidden">
            People · Places · Food · Stories · Culture
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
