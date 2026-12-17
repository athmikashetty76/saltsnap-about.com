import type { CSSProperties } from "react";

type Props = { className?: string; rotate?: number; style?: CSSProperties };

/** Strip of natural masking tape. Position it with className (absolute). */
export function Tape({ className = "", rotate = -6, style }: Props) {
  return <span aria-hidden="true" className={`tape ${className}`} style={{ rotate: `${rotate}deg`, ...style }} />;
}
