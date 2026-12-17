/**
 * Generates a deterministic torn-paper clip-path. Edge amplitude is in px so
 * the tear looks the same at every width.
 */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function tornClipPath({
  top = true,
  bottom = true,
  amp = 14,
  steps = 36,
  seed = 7,
}: { top?: boolean; bottom?: boolean; amp?: number; steps?: number; seed?: number } = {}) {
  const r = rand(seed);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = ((i / steps) * 100).toFixed(2);
    const y = top ? (r() * amp).toFixed(1) : "0";
    pts.push(`${x}% ${y}px`);
  }
  for (let i = steps; i >= 0; i--) {
    const x = ((i / steps) * 100).toFixed(2);
    const y = bottom ? (r() * amp).toFixed(1) : "0";
    pts.push(`${x}% calc(100% - ${y}px)`);
  }
  return `polygon(${pts.join(", ")})`;
}
