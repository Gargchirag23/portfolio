"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";

/**
 * Portrait in a gradient frame that tilts slightly towards the cursor,
 * with soft colour glows behind it. No tilt for reduced-motion visitors.
 */
export default function TiltPhoto({ src, alt }: { src: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };

  const leave = () => {
    if (frame.current) frame.current.style.transform = "";
  };

  return (
    <div className="relative">
      <span aria-hidden="true" className="glow glow-a" />
      <span aria-hidden="true" className="glow glow-b" />
      <div
        ref={frame}
        onPointerMove={move}
        onPointerLeave={leave}
        className="photo-frame group relative rounded-2xl p-[3px] shadow-2xl transition-transform duration-200 ease-out"
      >
        <Image
          src={src}
          alt={alt}
          width={560}
          height={700}
          priority
          sizes="(min-width: 768px) 18rem, 12rem"
          className="block h-auto w-48 rounded-[13px] sm:w-60 md:w-72"
        />
        <span aria-hidden="true" className="photo-glare" />
      </div>
    </div>
  );
}
