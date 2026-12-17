import Link from "next/link";
import Image from "next/image";

/** Shared brand logo for navbar and footer. */
export function Logo({ className = "" }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" aria-label="Salt Snap — home" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src="/logo/logo.webp"
        alt="Salt Snap"
        width={600}
        height={200}
        priority
        className="h-auto w-[135px] object-contain md:w-[165px] lg:w-[180px]"
      />
    </Link>
  );
}
