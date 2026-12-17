type Props = { className?: string; variant?: "curl" | "swoop" | "loop"; color?: string };

const paths = {
  curl: { d: "M8 58C22 22 66 6 98 22c22 11 20 40-2 42-20 2-24-26 6-38 24-10 52-4 72 10", head: "M164 20l14 16-20 6" },
  swoop: { d: "M6 70C40 20 110 4 170 26", head: "M154 12l18 14-18 14" },
  loop: { d: "M10 10c10 40 40 64 80 56 30-6 30-40 6-40-26 0-22 44 18 56 22 6 46 2 66-10", head: "M164 62l18 4-8 18" },
};

/** Hand-drawn curved arrow. */
export function Arrow({ className, variant = "swoop", color = "currentColor" }: Props) {
  const p = paths[variant];
  return (
    <svg viewBox="0 0 190 96" className={className} aria-hidden="true" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={p.d} />
      <path d={p.head} />
    </svg>
  );
}
