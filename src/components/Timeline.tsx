"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Education } from "@/data/site";
import { groupColor } from "@/lib/colors";

/**
 * Education as a vertical timeline. The accent line fills as you scroll
 * through it, and each dot lights up when the line reaches it.
 */
export default function Timeline({ items }: { items: Education[] }) {
  const list = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = list.current;
      if (!el) return;
      const anchor = window.innerHeight * 0.6;
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
      if (bar.current) bar.current.style.transform = `scaleY(${ratio})`;

      let count = 0;
      el.querySelectorAll<HTMLElement>("[data-dot]").forEach((dot) => {
        if (dot.getBoundingClientRect().top + 8 < anchor) count += 1;
      });
      setReached(count);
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
    <div className="relative">
      <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-line" />
      <span
        ref={bar}
        aria-hidden="true"
        className="absolute bottom-3 left-[7px] top-3 w-px origin-top"
        style={{
          transform: "scaleY(0)",
          background: "linear-gradient(180deg, var(--accent), var(--accent-2), var(--accent-3))",
        }}
      />
    <ol ref={list} className="stagger relative">
      {items.map((item, i) => {
        const lit = i < reached;
        return (
          <li key={item.degree + item.institution} className="relative pb-12 pl-10 last:pb-0">
            <span
              data-dot
              aria-hidden="true"
              style={{ "--c": groupColor(i) } as CSSProperties}
              className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 transition-all duration-500 motion-reduce:transition-none ${
                lit
                  ? "border-[var(--c)] bg-[var(--c)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--c)_20%,transparent)]"
                  : "border-line bg-background"
              }`}
            />
            <p className="text-sm tabular-nums text-muted">{item.period}</p>
            <h3 className="mt-1 font-serif text-xl font-semibold">{item.degree}</h3>
            <p className="mt-1 text-accent">{item.institution}</p>
            {item.grade && (
              <p className="mt-3 inline-block rounded-md border border-line px-2.5 py-0.5 text-sm tabular-nums">
                {item.grade}
              </p>
            )}
            {item.points && item.points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-line">
                {item.points.map((point) => (
                  <li key={point} className="max-w-prose leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
    </div>
  );
}
