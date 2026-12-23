"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "./ui/Icons";
import ThemeToggle from "./ui/ThemeToggle";

interface NavbarProps {
  name: string;
  links: { id: string; label: string }[];
}

export default function Navbar({ name, links }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Which section is in view.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  // Slide the highlight pill under the active link.
  useEffect(() => {
    const place = () => {
      const el = pill.current;
      const link = active ? linkRefs.current[active] : null;
      if (!el) return;
      if (!link) {
        el.style.opacity = "0";
        return;
      }
      el.style.opacity = "1";
      el.style.width = `${link.offsetWidth}px`;
      el.style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Reading-progress line and the header's "scrolled" look.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-line bg-background/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="nav-in mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-serif text-lg font-semibold transition-colors hover:text-accent">
          {name}
        </a>

        <div className="flex items-center gap-2">
          <ul className="relative hidden items-center gap-1 pr-3 text-sm md:flex">
            <span
              ref={pill}
              aria-hidden="true"
              className="absolute left-0 top-0 h-full rounded-full bg-accent/12 opacity-0 transition-all duration-300 ease-out motion-reduce:transition-none"
            />
            {links.map((link) => (
              <li key={link.id} className="relative">
                <a
                  ref={(el) => {
                    linkRefs.current[link.id] = el;
                  }}
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`block rounded-full px-3 py-1.5 transition-colors hover:text-accent ${
                    active === link.id ? "text-accent" : "text-muted"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div ref={progress} aria-hidden="true" className="progress-bar h-0.5 origin-left" style={{ transform: "scaleX(0)" }} />

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="min-h-0 px-6" inert={!open}>
          {links.map((link, i) => (
            <li
              key={link.id}
              className={`transition-all duration-300 ${open ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
              style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
            >
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block py-3 transition-colors hover:text-accent ${active === link.id ? "text-accent" : "text-muted"}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="h-2" />
        </ul>
      </div>
    </header>
  );
}
