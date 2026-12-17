const words = ["Food hunts", "Street voxpops", "Bengaluru", "Mangaluru", "Real people", "Big vibes", "New reels weekly", "South India"];

/** Tilted sticker-style ticker band. Pauses on hover; static for reduced motion. */
export function Marquee() {
  const row = (hidden?: boolean) => (
    <ul className="marquee-track flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-xl italic md:text-2xl">{w}</span>
          <span className="text-coral" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative z-10 -rotate-[1.5deg] overflow-hidden bg-night py-3 text-white" role="marquee" aria-label="What we make">
      <div className="marquee flex w-max">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
