import type { CSSProperties } from "react";
import { site } from "@/data/site";
import DotField from "./ui/DotField";
import TiltPhoto from "./ui/TiltPhoto";
import Rotator from "./ui/Rotator";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./ui/Icons";

const iconLink =
  "inline-flex h-10 w-10 items-center justify-center rounded-md text-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-accent";

/** Order of the entrance animation: lower numbers appear first. */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const words = site.name.split(" ");

  return (
    <section id="top" className="relative overflow-hidden">
      <DotField className="absolute inset-0 h-full w-full" />

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-32 md:pb-32 md:pt-44">
        <div className="flex flex-col-reverse items-start gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            {site.status && (
              <p className="intro mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-background/70 px-3 py-1 text-sm text-muted backdrop-blur" style={step(0)}>
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {site.status}
              </p>
            )}

            <h1 className="font-serif text-5xl font-semibold tracking-tight md:text-7xl">
              {words.map((word, i) => (
                <span key={i}>
                  <span className="word">
                    <span style={step(i + 1)}>{word}</span>
                  </span>
                  {i < words.length - 1 && " "}
                </span>
              ))}
            </h1>

            <p className="intro mt-4 text-xl text-muted" style={step(words.length + 1)}>
              {site.role}
            </p>

            {site.focus.length > 0 && (
              <p className="intro mt-2 min-h-[3.5rem] text-lg sm:min-h-0" style={step(words.length + 2)}>
                Currently focused on <Rotator words={site.focus} />
              </p>
            )}

            <p className="intro mt-6 max-w-xl text-lg leading-relaxed text-muted" style={step(words.length + 3)}>
              {site.summary}
            </p>

            <div className="intro mt-9 flex flex-wrap items-center gap-3" style={step(words.length + 4)}>
              <a
                href="#contact"
                className="inline-flex h-11 items-center rounded-md bg-accent px-5 font-medium text-on-accent shadow-[0_8px_24px_-12px_var(--accent)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_var(--accent)]"
              >
                Get in touch
              </a>
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-md border border-line bg-background/70 px-5 font-medium backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                See my projects
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              {site.resume && (
                <a
                  href={site.resume}
                  download
                  className="group inline-flex h-11 items-center gap-2 rounded-md border border-line bg-background/70 px-5 font-medium backdrop-blur transition-colors hover:border-accent hover:text-accent"
                >
                  <DownloadIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  Resume
                </a>
              )}
              <div className="flex items-center sm:ml-1">
                {site.github && (
                  <a href={site.github} className={iconLink} aria-label="GitHub profile" target="_blank" rel="noopener noreferrer">
                    <GitHubIcon className="h-5 w-5" />
                  </a>
                )}
                {site.linkedin && (
                  <a href={site.linkedin} className={iconLink} aria-label="LinkedIn profile" target="_blank" rel="noopener noreferrer">
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                )}
                <a href={`mailto:${site.email}`} className={iconLink} aria-label="Send an email">
                  <MailIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {site.photo && (
            <div className="intro shrink-0" style={step(2)}>
              <TiltPhoto src={site.photo} alt={`Portrait of ${site.name}`} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
