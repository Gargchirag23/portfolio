import { experience } from "@/data/site";
import Section from "./ui/Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="stagger divide-y divide-line">
        {experience.map((item) => (
          <li key={item.role + item.company} className="py-8 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-serif text-xl font-semibold">{item.role}</h3>
              <p className="text-sm tabular-nums text-muted">{item.period}</p>
            </div>
            <p className="mt-1 text-accent">{item.company}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-line">
              {item.points.map((point) => (
                <li key={point} className="max-w-prose leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
