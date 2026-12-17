"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Switches between light and dark. The current theme lives on
 * <html data-theme>, set before paint by the inline script in layout.tsx,
 * so both icons render and CSS shows the right one (no hydration mismatch).
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#121212" : "#FCFBF8");
  };
  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" title="Toggle dark mode" className="group inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-sand">
      <Moon className="size-5 transition-transform group-hover:-rotate-12 [[data-theme=dark]_&]:hidden" aria-hidden="true" />
      <Sun className="hidden size-5 transition-transform group-hover:rotate-45 [[data-theme=dark]_&]:block" aria-hidden="true" />
    </button>
  );
}
