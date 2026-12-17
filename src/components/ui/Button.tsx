import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "dark" | "light" | "outline" | "coral";
const styles: Record<Variant, string> = {
  dark: "bg-ink text-paper hover:opacity-85",
  light: "bg-white text-night hover:bg-coral hover:text-white",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
  coral: "bg-ink text-paper hover:opacity-85",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

/** Pill button rendered as a link. Arrow nudges right on hover. */
export function Button({ href, children, variant = "dark", arrow = true, icon, external, className = "", ...rest }: Props) {
  const cls = `group inline-flex min-h-11 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

/** Round icon-only link (e.g. arrow buttons on cards). */
export function CircleLink({ href, label, children, className = "" }: { href: string; label: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} aria-label={label} className={`inline-flex size-11 items-center justify-center rounded-full border border-current transition-colors duration-300 hover:bg-coral hover:border-coral hover:text-white ${className}`}>
      {children}
    </Link>
  );
}
