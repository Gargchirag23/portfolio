import type { CSSProperties } from "react";
import { skills } from "@/data/site";
import { groupColor } from "@/lib/colors";
import Section from "./ui/Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="stagger grid gap-7">
        {skills.map((group, i) => {
          const color = { "--c": groupColor(i) } as CSSProperties;
          return (
            <div key={group.category} className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="flex items-center gap-2.5 pt-1 font-medium">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--c)]" style={color} />
                {group.category}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="tag cursor-default rounded-md px-3 py-1 text-sm hover:-translate-y-0.5"
                      style={color}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
