import type { ReactNode } from "react";
import { BrushStroke, Scribble } from "@/components/art";
import { Reveal } from "./Reveal";

type Props = { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode; compact?: boolean };

/** Editorial header used at the top of inner pages. */
export function PageHeader({ eyebrow, title, intro, children, compact = false }: Props) {
  return (
    <header className={`relative overflow-hidden ${compact ? "pt-6 pb-6 md:pt-8 md:pb-8" : "pt-8 pb-8 md:pt-10 md:pb-10"}`}>
      <BrushStroke className="pointer-events-none absolute -right-24 -top-10 h-36 w-[18rem] opacity-45 md:h-52 md:w-[27rem]" />
      <Scribble variant="burst" className="pointer-events-none absolute right-[8%] top-6 hidden w-14 md:block" />
      <Reveal className="container-site relative" stagger={0.1}>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] max-w-4xl text-balance">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{intro}</p>}
        {children && <div className="mt-5">{children}</div>}
      </Reveal>
    </header>
  );
}
