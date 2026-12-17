import Link from "next/link";
import { Arrow, BrushStroke, Scribble, Tape } from "@/components/art";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-site relative flex min-h-[70dvh] flex-col items-center justify-center py-20 text-center">
      <div className="relative">
        <BrushStroke className="absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]" />
        <p className="font-display relative text-[clamp(6rem,22vw,13rem)] leading-none">
          4<span className="accent">0</span>4
        </p>
        <Scribble className="absolute -right-14 -top-4 w-16" />
      </div>
      <div className="polaroid relative mt-10 rotate-2 px-6 pb-6 pt-6">
        <Tape className="-top-3 left-1/3" />
        <p className="hand text-3xl text-night">Oops — this story got lost on the way.</p>
      </div>
      <p className="mt-8 max-w-md text-muted">The page you&apos;re looking for has moved or never existed. Let&apos;s get you back to the good stuff.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Back home</Button>
        <Button href="/videos" variant="outline">Watch videos</Button>
      </div>
      <Arrow variant="loop" className="mt-6 w-32 text-ink/60" />
      <Link href="/contact" className="mt-2 text-sm underline underline-offset-4">Report a broken link</Link>
    </section>
  );
}
