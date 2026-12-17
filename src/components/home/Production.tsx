import { ProductionClip } from "@/components/video/ProductionClip";
import { Button } from "@/components/ui/Button";
import { Clapperboard } from "lucide-react";

export function Production() {
  return (
    <section id="behind-the-scenes" className="container-site py-8 md:py-10" aria-labelledby="production-title">
      <div className="relative grid items-center gap-7 rounded-2xl bg-peach px-6 py-8 md:grid-cols-[0.95fr_1.1fr] md:px-10 md:py-9 lg:gap-12">
        <div>
          <Clapperboard className="mb-4 size-8 -rotate-12 stroke-[1.4]" aria-hidden="true" />
          <p className="eyebrow">Behind the scenes</p>
          <h2 id="production-title" className="font-display mt-3 text-h2">Behind every great <span className="accent">story.</span></h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">From concept and scripting to studio production and the final frame, discover how Saltsnap brings stories to life.</p>
          <Button href="/work#behind-the-scenes" className="mt-5">Explore our work</Button>
        </div>
        <ProductionClip index={2} wide />
      </div>
    </section>
  );
}
