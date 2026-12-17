type Props = { className?: string; year?: number };

/** Vintage circular "media house" rubber stamp. */
export function Stamp({ className, year }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={year ? `Salt Snap Media House, established ${year}` : "Salt Snap Media House"}>
      <defs>
        <path id="stamp-top" d="M100 100m-72 0a72 72 0 1 1 144 0" />
        <path id="stamp-bottom" d="M100 100m-80 0a80 80 0 0 0 160 0" />
        <filter id="stamp-ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
      <g filter="url(#stamp-ink)" fill="none" stroke="currentColor" opacity=".82">
        <circle cx="100" cy="100" r="94" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="88" strokeWidth="1" />
        <circle cx="100" cy="100" r="52" strokeWidth="1.4" />
        <g fill="currentColor" stroke="none" fontFamily="var(--font-dm-sans), sans-serif" fontWeight="600" letterSpacing="5">
          <text fontSize="15"><textPath href="#stamp-top" startOffset="50%" textAnchor="middle">SALT · SNAP</textPath></text>
          <text fontSize="12"><textPath href="#stamp-bottom" startOffset="50%" textAnchor="middle">{year ? `ESTD · ${year}` : "SOUTH INDIA"}</textPath></text>
          <text x="100" y="96" fontSize="11" textAnchor="middle" letterSpacing="3">MEDIA</text>
          <text x="100" y="112" fontSize="11" textAnchor="middle" letterSpacing="3">HOUSE</text>
        </g>
        <path d="M18 100h12M170 100h12" strokeWidth="2" />
      </g>
    </svg>
  );
}
