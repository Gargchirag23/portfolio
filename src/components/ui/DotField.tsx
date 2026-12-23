"use client";

import { useEffect, useRef } from "react";

/**
 * Hero background: a quiet grid of dots (think memory cells / an array)
 * that brightens around the cursor and ripples gently on its own.
 * Draws once, without animation, for visitors who prefer reduced motion.
 */
export default function DotField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 28;
    const RADIUS = 170;
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const colors = () => {
      const s = getComputedStyle(document.documentElement);
      return {
        base: s.getPropertyValue("--line").trim(),
        accent: s.getPropertyValue("--accent").trim(),
        accent2: s.getPropertyValue("--accent-2").trim(),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(0);
    };

    const draw = (time: number) => {
      const { base, accent, accent2 } = colors();
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const d = Math.hypot(x - pointer.x, y - pointer.y);
          const near = Math.max(0, 1 - d / RADIUS);
          const wave = reduce ? 0 : (Math.sin(time / 1400 + x * 0.018 + y * 0.024) + 1) / 2;

          ctx.globalAlpha = 0.55 + wave * 0.35;
          ctx.fillStyle = base;
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();

          if (near > 0) {
            // Teal at the centre of the glow, amber towards its edge.
            ctx.globalAlpha = near * 0.9;
            ctx.fillStyle = near > 0.45 ? accent : accent2;
            ctx.beginPath();
            ctx.arc(x, y, 1.1 + near * 1.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (pointer.x < -1000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
    };
    const onLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    // Only animate while the hero is on screen.
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    visibility.observe(canvas);

    // Redraw when the theme changes so the dots pick up the new colours.
    const themeWatch = new MutationObserver(() => draw(performance.now()));
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const sizeWatch = new ResizeObserver(resize);
    sizeWatch.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      visibility.disconnect();
      themeWatch.disconnect();
      sizeWatch.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`dot-field ${className}`} />;
}
