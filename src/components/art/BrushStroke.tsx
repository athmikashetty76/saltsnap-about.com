type Props = { className?: string; color?: string };

/** Peach dry-brush stroke used behind photo collages. */
export function BrushStroke({ className, color = "var(--brush)" }: Props) {
  return (
    <svg viewBox="0 0 600 420" className={className} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <filter id="brush-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="22" />
        </filter>
      </defs>
      <g filter="url(#brush-rough)" fill={color}>
        <path d="M38 96c62-40 170-58 262-52 96 6 196 10 262 46 30 17 20 52-6 70-50 34-36 62 6 92 30 22 18 66-28 84-78 30-196 50-300 44-90-6-176-12-222-50-34-28-22-72 18-92 36-18 30-44-6-62-30-16-24-60 14-80z" />
        <path d="M120 40c80-20 220-28 330-8" stroke={color} strokeWidth="18" strokeLinecap="round" fill="none" opacity=".7" />
        <path d="M80 392c120 18 260 18 400-8" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" opacity=".6" />
      </g>
    </svg>
  );
}
