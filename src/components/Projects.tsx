import type { Project } from "@/lib/types";
import { ArrowUpRight, GithubIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects({ items }: { items: Project[] }) {
  const sorted = [...items].sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);

  return (
    <Section
      id="projets"
      index="03"
      eyebrow="Réalisations"
      title="Projets phares"
      intro="Des projets académiques menés de bout en bout, du traitement de la donnée à la mise en service."
      className="border-b border-line"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((project, i) => (
          <Reveal key={project.title} delay={i * 70}>
            <article
              className={`card flex h-full flex-col p-7 transition-colors ${
                project.featured ? "border-rose-soft" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="eyebrow text-rose">{project.category}</span>
                <span className="text-xs text-muted">{project.period}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl leading-snug">{project.title}</h3>
              {project.description ? (
                <p className="mt-3 text-ink-soft">{project.description}</p>
              ) : null}

              <ul className="mt-5 space-y-2.5">
                {project.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-3 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-ink-soft"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {project.link || project.repo ? (
                <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-5 text-sm">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-rose hover:underline"
                    >
                      Voir le projet <ArrowUpRight width={15} height={15} />
                    </a>
                  ) : null}
                  {project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-ink-soft hover:text-rose"
                    >
                      <GithubIcon width={15} height={15} /> Code
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
