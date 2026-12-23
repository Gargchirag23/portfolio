import { projects } from "@/data/site";
import Section from "./ui/Section";
import ProjectList from "./ProjectList";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ProjectList projects={projects} />
    </Section>
  );
}
