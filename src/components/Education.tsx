import { education } from "@/data/site";
import Section from "./ui/Section";
import Timeline from "./Timeline";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <Timeline items={education} />
    </Section>
  );
}
