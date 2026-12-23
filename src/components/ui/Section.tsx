import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/**
 * Shared wrapper: title in a sticky left column, content on the right.
 * When it scrolls into view the title slides in, the short accent rule draws,
 * and any list marked `stagger` brings its rows in one after another.
 */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-14 border-t border-line">
      <Reveal className="mx-auto grid max-w-5xl gap-x-12 gap-y-8 px-6 py-20 md:grid-cols-[10rem_1fr]">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 id={`${id}-title`} className="fx-title font-serif text-2xl font-semibold tracking-tight">
            {title}
          </h2>
          <span aria-hidden="true" className="heading-rule" />
        </div>
        <div className="min-w-0">{children}</div>
      </Reveal>
    </section>
  );
}
