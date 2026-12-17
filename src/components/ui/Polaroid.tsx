import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  caption?: ReactNode;
  width: number;
  height: number;
  rotate?: number;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
};

/** White-framed instant photo with an optional handwritten caption. */
export function Polaroid({ src, alt, caption, width, height, rotate = 0, className = "", imgClassName = "", sizes, priority, children }: Props) {
  return (
    <figure className={`polaroid relative ${className}`} style={{ rotate: `${rotate}deg` }}>
      <div className="relative overflow-hidden bg-sand" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image src={src} alt={alt} fill sizes={sizes ?? "(max-width: 768px) 60vw, 25vw"} priority={priority} loading={priority ? undefined : "eager"} className={`object-cover ${imgClassName}`} />
      </div>
      {caption && <figcaption className="hand absolute inset-x-2 bottom-1.5 text-center text-xl leading-tight text-night">{caption}</figcaption>}
      {children}
    </figure>
  );
}
