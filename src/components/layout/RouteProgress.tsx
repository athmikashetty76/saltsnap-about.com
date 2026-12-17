"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Thin coral progress bar that appears the moment an internal link is clicked
 * and finishes when the new route renders — instant feedback on every click.
 */
export function RouteProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      setState("loading");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    setState((s) => (s === "loading" ? "done" : s));
    const t = setTimeout(() => setState("idle"), 350);
    return () => clearTimeout(t);
  }, [pathname]);

  if (state === "idle") return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px]">
      <div
        className="h-full bg-coral shadow-[0_0_8px_var(--color-coral)]"
        style={{
          width: state === "done" ? "100%" : "80%",
          opacity: state === "done" ? 0 : 1,
          transition: state === "done" ? "width 0.15s ease, opacity 0.3s ease 0.1s" : "width 8s cubic-bezier(0.1, 0.8, 0.2, 1)",
          animation: state === "loading" ? "route-start 0.3s ease-out" : undefined,
        }}
      />
    </div>
  );
}
