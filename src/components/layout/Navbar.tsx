"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { ThemeToggle } from "./ThemeToggle";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : (path === href || path.startsWith(href + "/")));

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  // Highlight the clicked item immediately, before the next page has finished loading.
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setPending(null);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    onResize();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only z-[80] rounded bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 bg-paper shadow-[0_1px_0_rgb(17_17_17/0.06)]">
        <div className="container-site flex h-16 items-center justify-between gap-3 xl:gap-6 md:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-4 2xl:gap-5">
              {nav.map((item) => {
                const active = isActive(pending ?? pathname, item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link href={item.href} prefetch={item.href !== "/articles"} onNavigate={() => setPending(item.href)} aria-current={active ? "page" : undefined} className={`relative inline-flex min-h-11 items-center px-1.5 xl:px-2 text-[0.9rem] whitespace-nowrap transition-colors duration-150 ${active ? "text-coral font-medium" : "text-ink/70 hover:text-coral"}`}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1 xl:gap-3">
            <ThemeToggle />
            <button type="button" onClick={() => setSearch(true)} aria-label="Search site" className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-sand">
              <Search className="size-5" />
            </button>
            <Link href="/collaborate" prefetch={true} className="group hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-3 xl:px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:opacity-85 lg:inline-flex">
              Let&apos;s Talk
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="relative size-11 items-center justify-center rounded-full flex lg:!hidden">
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 top-16 z-40 flex flex-col overflow-y-auto overscroll-contain bg-paper px-[var(--gutter)] pb-8 pt-6 md:top-20 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.12 }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={item.href !== "/articles"} onNavigate={() => { setPending(item.href); setOpen(false); }} aria-current={isActive(pending ?? pathname, item.href) ? "page" : undefined} className="font-display flex items-center justify-between border-b border-ink/10 min-h-11 py-2 text-[1.65rem] aria-[current=page]:text-coral">
                      {item.label}
                      <ArrowRight className="size-5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-6 pt-6">
              <Link href="/collaborate" prefetch={true} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink text-paper">
                Let&apos;s Talk <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <SocialLinks />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchDialog open={search} onClose={() => setSearch(false)} />
    </>
  );
}
