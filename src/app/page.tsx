import type { Metadata } from "next";
import { Suspense } from "react";
import { LatestArticles } from "@/components/articles/LatestArticles";
import { Production } from "@/components/home/Production";
import { BrandLogoStrip } from "@/components/ui/BrandLogoStrip";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { FeaturedVideo } from "@/components/home/FeaturedVideo";
import { Categories } from "@/components/home/Categories";
import { Creators } from "@/components/home/Creators";
import { About } from "@/components/home/About";
import { Journey } from "@/components/home/Journey";
import { Collaborate } from "@/components/home/Collaborate";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <div className="h-7 md:h-12" />
      <FeaturedVideo />
      <Suspense fallback={null}><LatestArticles /></Suspense>
      <Categories />
      <Creators />
      <Production />
      <About />
      <BrandLogoStrip />
      <Journey />
      <Collaborate />
    </>
  );
}
