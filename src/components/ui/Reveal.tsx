import type { ReactNode, ElementType } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Kept for API compatibility — content renders instantly (no scroll animation). */
  stagger?: number;
  y?: number;
  delay?: number;
};

/** Plain layout wrapper. Scroll-triggered animation was removed by design. */
export function Reveal({ children, as: Tag = "div", className, id }: Props) {
  return (
    <Tag className={className} id={id}>
      {children}
    </Tag>
  );
}
