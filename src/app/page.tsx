import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { achievements, education, experience, projects, site, skills } from "@/data/site";

/**
 * Page order. One list drives both the page and the navigation bar.
 * A section is skipped (and its nav link removed) when its data list is empty.
 * To reorder sections, move a line up or down.
 */
const sections = [
  { id: "projects", label: "Projects", show: projects.length > 0, node: <Projects /> },
  { id: "skills", label: "Skills", show: skills.length > 0, node: <Skills /> },
  { id: "experience", label: "Experience", show: experience.length > 0, node: <Experience /> },
  { id: "education", label: "Education", show: education.length > 0, node: <Education /> },
  { id: "achievements", label: "Achievements", show: achievements.length > 0, node: <Achievements /> },
  { id: "contact", label: "Contact", show: true, node: <Contact /> },
].filter((s) => s.show);

export default function Home() {
  return (
    <>
      <Navbar name={site.name} links={sections.map(({ id, label }) => ({ id, label }))} />
      <main>
        <Hero />
        {sections.map((s) => (
          <div key={s.id}>{s.node}</div>
        ))}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
