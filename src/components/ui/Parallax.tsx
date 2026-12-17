import type { ReactNode } from "react";

/** Static positioning wrapper (parallax removed — nothing moves on scroll). */
export function Parallax({ children, className }: { children: ReactNode; speed?: number; className?: string }) {
  return <div className={className}>{children}</div>;
}
