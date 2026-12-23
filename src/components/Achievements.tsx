import { achievements } from "@/data/site";
import Section from "./ui/Section";

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="stagger divide-y divide-line">
        {achievements.map((item) => (
          <li key={item.title} className="py-5 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-medium">{item.title}</h3>
              {item.year && <p className="text-sm tabular-nums text-muted">{item.year}</p>}
            </div>
            {item.issuer && <p className="mt-0.5 text-accent">{item.issuer}</p>}
            {item.detail && <p className="mt-1 max-w-prose text-muted">{item.detail}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
