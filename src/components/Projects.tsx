import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import { PROJECTS } from "../data/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-surface/30 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* centered title with accent mark */}
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-coral">Portfolio</p>
          <h2 className="mt-3 text-3xl font-bold text-fg sm:text-4xl">Featured Projects</h2>
          <span aria-hidden="true" className="mx-auto mt-5 block h-1 w-12 rounded-full bg-coral" />
        </Reveal>

        <div className="mt-16 space-y-20 md:space-y-24">
          {PROJECTS.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={project.title}>
                <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                  {/* media frame */}
                  <div className={`group ${flip ? "lg:order-2" : ""}`}>
                    <div className="rounded-xl border border-line bg-surface p-3 shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:-translate-y-1.5">
                      {/* faux browser chrome */}
                      <div className="mb-3 flex items-center gap-1.5 px-1" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-line" />
                        <span className="h-2.5 w-2.5 rounded-full bg-line" />
                      </div>
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </div>
                  </div>

                  {/* text side */}
                  <div className={flip ? "lg:order-1" : ""}>
                    <span className="font-mono text-sm text-coral">/{project.index}</span>
                    <h3 className="mt-2 text-2xl font-semibold text-fg">{project.title}</h3>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-body transition-colors duration-200 hover:border-coral/50 hover:text-fg"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 max-w-lg text-base leading-relaxed text-body">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-4">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-coral px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-coral px-6 py-3 text-sm font-medium text-fg transition-all duration-200 hover:-translate-y-0.5 hover:bg-coral/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                      >
                        <GithubIcon size={16} />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
