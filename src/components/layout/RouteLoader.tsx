"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Logo loader shown while navigating between pages.
 * Appears only if the next page takes longer than 150 ms, so fast clicks never
 * flash it, and fades out as soon as the new route renders.
 */
export function RouteLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setVisible(true), 150);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    setVisible(false);
  }, [pathname]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      className={`fixed inset-0 z-[90] flex items-center justify-center bg-paper/75 backdrop-blur-[2px] transition-opacity duration-200 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <span className="sr-only">{visible ? "Loading page" : ""}</span>
      <span className="inline-flex items-baseline font-sans text-[2.4rem] font-bold leading-none tracking-[-0.04em] text-ink md:text-[3rem]" aria-hidden="true">
        salt
        <span className="loader-dot mx-[2px] inline-block size-[0.3em] rounded-full bg-coral" />
        snap
      </span>
    </div>
  );
}
