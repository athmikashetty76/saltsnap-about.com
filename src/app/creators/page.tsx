import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { creators } from "@/content/creators";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Creators",
  description: "Meet the creators, hosts and storytellers bringing South India's food, culture and everyday stories to life.",
  openGraph: {
    type: "website",
    siteName: "salt.snap",
    title: "Meet the Creators | Saltsnap",
    description: "Meet the creators, hosts and storytellers bringing South India's food, culture and everyday stories to life.",
    url: "/creators/",
    locale: "en_IN",
    images: [{ url: "/images/saltsnap-social.jpg", width: 1200, height: 630, alt: "Saltsnap logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet the Creators | Saltsnap",
    description: "Meet the creators, hosts and storytellers bringing South India's food, culture and everyday stories to life.",
    images: ["/images/saltsnap-social.jpg"],
  },
  alternates: { canonical: "/creators/" },
};

export default function CreatorsPage() {
  return (
    <>
      <PageHeader compact eyebrow="Meet our creators" title={<>The People Behind the <span className="accent">Stories.</span></>} intro="A growing community of creators, storytellers and culture lovers from across South India.">
      </PageHeader>
      <Reveal as="ul" stagger={0.06} className="container-site grid grid-cols-2 gap-x-5 gap-y-5 pb-9 sm:grid-cols-3 lg:grid-cols-4">
        {creators.map((c, i) => (
          <li key={c.slug}>
            <Link href={`/creators/${c.slug}`} className="group mx-auto block max-w-[188px]">
              <span className="polaroid relative block transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-0" style={{ rotate: `${[-2, 1.5, -1, 2][i % 4]}deg` }}>
                <span className="relative block aspect-square overflow-hidden bg-sand">
                  <Image src={c.image} alt={`${c.name}, ${c.role}`} fill sizes="(max-width: 640px) 45vw, 22vw" style={{ objectPosition: ["aldrin-fernandes", "priyana-dsouza"].includes(c.slug) ? "center 25%" : "center" }} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="hand absolute inset-x-2 bottom-2 text-center text-xl text-night">{c.name}</span>
              </span>
              <span className="mt-3 block text-center text-xs leading-snug text-muted">{!c.namePending && c.role}{c.city ? ` · ${c.city}` : ""}</span>
            {c.chapter && <span className="mt-1 block text-center text-xs font-medium text-coral">{c.chapter}</span>}
              <span className="mt-1 block text-center text-xs text-muted underline-offset-4 group-hover:underline">Read their story ↗</span>
            </Link>
          </li>
        ))}
      </Reveal>
    </>
  );
}
