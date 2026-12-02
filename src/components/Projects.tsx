import { Link } from "react-router-dom";
import type { Project, Section as SectionRecord } from "@/lib/types";
import { ArrowUpRight, GithubIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects({
  items,
  section,
  index,
}: {
  items: Project[];
  section: SectionRecord;
  index: string;
}) {
  const sorted = [...items].sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);

  return (
    <Section
      id="projets"
      index={index}
      eyebrow={section.eyebrow}
      title={section.title}
      intro={section.intro}
      className="border-b border-line"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((project, i) => (
          <Reveal key={project.slug || project.title} delay={i * 70}>
            <article
              className={`card flex h-full flex-col p-7 transition-colors ${
                project.featured ? "border-rose-soft" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="eyebrow text-rose">{project.category}</span>
                <span className="text-xs text-muted">{project.period}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl leading-snug">
                <Link to={`/projet/${project.slug}`} className="transition-colors hover:text-rose">
                  {project.title}
                </Link>
              </h3>
              {project.summary || project.description ? (
                <p className="mt-3 text-ink-soft">{project.summary || project.description}</p>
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

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-sm">
                <Link
                  to={`/projet/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-medium text-rose hover:underline"
                >
                  Étude de cas <ArrowUpRight width={15} height={15} />
                </Link>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-ink-soft hover:text-rose"
                  >
                    Démo ↗
                  </a>
                ) : null}
                {project.repo || project.github ? (
                  <a
                    href={project.repo || project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-ink-soft hover:text-rose"
                  >
                    <GithubIcon width={15} height={15} /> Code
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
