import Image from "next/image";
import { MapPin } from "lucide-react";
import { tornClipPath } from "@/components/art";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";

const places = ["Bengaluru", "Mangaluru", "and beyond…"];

export function Journey() {
  return (
    <section aria-labelledby="journey-title" className="container-site">
      <div className="relative overflow-hidden bg-night text-white" style={{ clipPath: tornClipPath({ amp: 12, seed: 23 }) }}>
        <Parallax speed={0.08} className="absolute inset-[-10%_0]">
          <Image src="/images/journey-banner.webp" alt="Houseboat gliding along a palm-lined Kerala backwater" fill loading="lazy" sizes="(max-width: 1320px) 100vw, 1320px" className="object-cover object-[50%_60%]" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/40 to-night/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent md:hidden" />
        <div className="relative flex min-h-[12rem] flex-col justify-between gap-8 px-6 py-7 md:min-h-[15rem] md:flex-row md:items-end md:px-12 md:py-9">
          <Reveal stagger={0.08} className="max-w-lg">
            <p className="eyebrow text-white/90">Our Journey</p>
            <h2 id="journey-title" className="font-display text-h2 mt-4">
              From the Heart of
              <br />
              <span className="text-coral">South India.</span>
            </h2>
            <p className="mt-4 text-sm text-white/85">People. Places. Food. Stories. Always real.</p>
          </Reveal>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm md:flex-col md:gap-3" aria-label="Where we tell stories">
            {places.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <MapPin className="size-4 fill-white/20" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
