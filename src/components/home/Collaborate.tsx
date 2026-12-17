import Image from "next/image";
import { Tape } from "@/components/art";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";

export function Collaborate() {
  return (
    <section aria-labelledby="collab-title" className="py-8 md:py-12">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-2xl bg-peach px-6 py-7 md:px-9 md:py-8">
          <div className="grid items-center gap-5 md:grid-cols-[0.85fr_1.5fr_0.7fr]">
            <div className="relative mx-auto w-full max-w-xs md:max-w-[17rem]">
              <div className="polaroid relative -rotate-3">
                <div className="relative aspect-[4/4] overflow-hidden">
                  <Image src="/images/collab-team.webp" alt="Saltsnap group photograph" fill loading="lazy" sizes="30vw" className="object-contain bg-white" />
                </div>
              </div>
              <Tape className="-top-2 left-8" rotate={-12} />
              <Tape className="-bottom-1 right-6" rotate={8} />
            </div>

            <Reveal stagger={0.08} className="relative z-10">
              <h2 id="collab-title" className="font-display text-h2">
                Let&apos;s Create <span className="text-coral">Together.</span>
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/75">Brands, creators, venues or just want to say hi? We&apos;d love to hear from you.</p>
              <Button variant="dark" href="/collaborate" className="mt-3">Let&apos;s Talk</Button>
            </Reveal>

            <div className="relative h-36 max-md:mt-0 max-md:ml-auto max-md:w-44 md:h-44">
              <Parallax speed={0.1} className="absolute -bottom-4 right-0 w-full md:w-[78%] lg:w-[70%]">
                <Image src="/images/camera-cutout.png" alt="Professional DSLR camera" width={500} height={500} sizes="(max-width: 768px) 176px, 22vw" className="h-auto w-full drop-shadow-[0_18px_18px_rgb(17_17_17/0.25)]" />
              </Parallax>
              <p className="hand absolute left-0 top-0 z-10 hidden -rotate-12 text-xl leading-tight lg:block">
                Good Content
                <br />
                Brings People
                <br />
                Together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
