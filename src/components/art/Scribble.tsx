type Props = { className?: string; variant?: "burst" | "underline" | "zigzag" | "spark" };

/** Loose coral marker scribbles. */
export function Scribble({ className, variant = "burst" }: Props) {
  const common = { fill: "none", stroke: "var(--color-coral)", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (variant === "underline")
    return (
      <svg viewBox="0 0 300 24" className={className} aria-hidden="true" preserveAspectRatio="none">
        <path {...common} strokeWidth="4" d="M4 16C70 6 170 4 296 10M30 20c80-6 160-8 230-4" />
      </svg>
    );
  if (variant === "zigzag")
    return (
      <svg viewBox="0 0 120 80" className={className} aria-hidden="true">
        <path {...common} strokeWidth="5" d="M8 60L30 14l14 52 18-50 14 46 16-40 12 30" />
      </svg>
    );
  if (variant === "spark")
    return (
      <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
        <path {...common} stroke="var(--color-ink)" strokeWidth="2.4" d="M30 4v14M30 42v14M4 30h14M42 30h14M12 12l8 8M40 40l8 8M48 12l-8 8M12 48l8-8" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <g {...common} strokeWidth="3.2">
        <path d="M14 78L52 30M28 84L72 22M46 86L90 30M64 84l40-46" />
        <path d="M6 50l26-6M10 30l22 4M26 12l14 14" stroke="var(--color-coral)" />
      </g>
    </svg>
  );
}
