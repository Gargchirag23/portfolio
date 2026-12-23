import Image from "next/image";
import { site } from "@/data/site";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import CopyEmail from "./ui/CopyEmail";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "./ui/Icons";

const social =
  "group inline-flex items-center gap-2 text-muted transition-colors hover:text-accent";

function ContactBody() {
  return (
    <div className="stagger grid gap-6">
      <p className="max-w-prose text-lg leading-relaxed">
        I&apos;m open to internships and project collaborations. The quickest way to reach me is by email.
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={`mailto:${site.email}`} className="link-anim break-all font-serif text-2xl sm:text-3xl">
          {site.email}
        </a>
        <CopyEmail email={site.email} />
      </div>
      {(site.github || site.linkedin) && (
        <div className="flex flex-wrap gap-6">
          {site.github && (
            <a href={site.github} className={social} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="h-5 w-5" />
              GitHub
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
          {site.linkedin && (
            <a href={site.linkedin} className={social} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon className="h-5 w-5" />
              LinkedIn
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  // No photo set: plain section like the others.
  if (!site.contactPhoto) {
    return (
      <Section id="contact" title="Contact">
        <ContactBody />
      </Section>
    );
  }

  // Photo set: full-width band with the photo behind the text.
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-photo relative scroll-mt-14 overflow-hidden">
      <Image
        src={site.contactPhoto}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[70%_40%]"
      />
      <div aria-hidden="true" className="contact-shade absolute inset-0" />
      <Reveal className="relative mx-auto grid max-w-5xl gap-x-12 gap-y-8 px-6 py-28 md:grid-cols-[10rem_1fr] md:py-36">
        <div className="md:self-start">
          <h2 id="contact-title" className="fx-title font-serif text-2xl font-semibold tracking-tight">
            Contact
          </h2>
          <span aria-hidden="true" className="heading-rule" />
        </div>
        <div className="min-w-0 md:max-w-xl">
          <ContactBody />
        </div>
      </Reveal>
    </section>
  );
}
