"use client";

import { useMemo, useState, type CSSProperties, type PointerEvent } from "react";
import type { Project } from "@/data/site";
import { techColor } from "@/lib/colors";
import { ArrowUpRightIcon } from "./ui/Icons";

const link =
  "link-anim inline-flex items-center gap-1 text-sm font-medium text-accent";

/** Lets the soft highlight follow the cursor across a project row. */
function trackPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Project rows with a technology filter (shown when there is something to filter). */
export default function ProjectList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
  }, [projects]);

  const visible = filter ? projects.filter((p) => p.tech.includes(filter)) : projects;

  const choose = (t: string | null) => {
    setFilter(t);
    setTouched(true);
  };

  const chip = (active: boolean) =>
    `tag rounded-full px-3 py-1 text-sm ${active ? "tag-active" : "hover:-translate-y-0.5"}`;
  const tint = (t: string) => ({ "--c": techColor(t) }) as CSSProperties;

  return (
    <>
      {projects.length > 1 && tags.length > 1 && (
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by technology">
          <button type="button" className={chip(filter === null)} aria-pressed={filter === null} onClick={() => choose(null)}>
            All
          </button>
          {tags.map((t) => (
            <button key={t} type="button" className={chip(filter === t)} style={tint(t)} aria-pressed={filter === t} onClick={() => choose(t)}>
              {t}
            </button>
          ))}
          <span className="ml-1 text-sm text-muted" aria-live="polite">
            {visible.length} of {projects.length}
          </span>
        </div>
      )}

      <ul className="stagger -mx-5 grid gap-1">
        {visible.map((project, i) => (
          <li
            key={`${filter ?? "all"}-${project.title}`}
            onPointerMove={trackPointer}
            className={`spot group rounded-xl border border-transparent px-5 py-6 transition-colors duration-300 hover:border-line ${touched ? "pop-in" : ""}`}
            style={{ "--n": i } as CSSProperties}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-serif text-xl font-semibold transition-colors duration-200 group-hover:text-accent">
                {project.title}
              </h3>
              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} className={link} target="_blank" rel="noopener noreferrer">
                    Source code
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
                {project.live && (
                  <a href={project.live} className={link} target="_blank" rel="noopener noreferrer">
                    Live demo
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            </div>
            <p className="mt-2 max-w-prose leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className={`tag rounded-full px-3 py-0.5 text-sm ${filter === t ? "tag-active" : ""}`}
                  style={tint(t)}
                >
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
