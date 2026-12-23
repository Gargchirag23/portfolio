"use client";

import { MoonIcon, SunIcon } from "./Icons";

/** Switches between light and dark and remembers the choice in this browser. */
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const isDark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice just isn't remembered */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
    >
      <SunIcon className="theme-sun h-5 w-5" />
      <MoonIcon className="theme-moon h-5 w-5" />
    </button>
  );
}
