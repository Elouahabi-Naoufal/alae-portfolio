import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, GithubIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { useContent, useSeo } from "@/lib/content-context";
import { NotFound } from "./NotFound";

export function Project() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useContent();
  const project = data?.projects.find((p) => p.slug === slug);

  const siteName = data?.settings.siteName;
  useSeo(
    project ? `${project.title}${siteName ? ` — ${siteName}` : ""}` : "Projet introuvable",
    project?.summary,
  );

  if (!project) return <NotFound />;

  const repo = project.repo || project.github;

  return (
    <article className="scroll-mt-24 border-b border-line">
      <div className="wrap py-16 md:py-24">
        <Link to="/" state={{ hash: "projets" }} className="eyebrow transition-colors hover:text-rose">
          ← Retour aux projets
        </Link>

        <header className="mt-6 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow text-rose">{project.category}</span>
            {project.period ? <span className="text-xs text-muted">{project.period}</span> : null}
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
            {project.title}
          </h1>
          {project.org ? <p className="mt-3 text-ink-soft">{project.org}</p> : null}
          {project.summary ? (
            <p className="mt-5 max-w-2xl text-lg text-ink-soft">{project.summary}</p>
          ) : null}

          {(project.link || repo) && (
            <div className="mt-6 flex flex-wrap gap-5 text-sm">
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
              {repo ? (
                <a
                  href={repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-ink-soft hover:text-rose"
                >
                  <GithubIcon width={15} height={15} /> Code
                </a>
              ) : null}
            </div>
          )}
        </header>

        <div className="mt-10 grid gap-12 md:grid-cols-12">
          <div className="space-y-10 md:col-span-8">
            {project.context ? (
              <Section title="Contexte">
                <p className="text-ink-soft">{project.context}</p>
              </Section>
            ) : null}

            {project.bullets.length > 0 ? (
              <Section title="Ce que j'ai réalisé">
                <ul className="space-y-3">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-ink-soft">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}

            {project.description ? (
              <Section title="Description">
                <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: project.description }} />
              </Section>
            ) : null}

            {project.features.length > 0 ? (
              <Section title="Fonctionnalités clés">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm">
                      {feature}
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}

            {project.architecture ? (
              <Section title="Architecture">
                <pre className="overflow-x-auto rounded-xl border border-line bg-surface-2 p-5 text-xs leading-relaxed text-ink-soft">
                  <code>{project.architecture}</code>
                </pre>
              </Section>
            ) : null}

            {project.approach.length > 0 ? (
              <Section title="Démarche & décisions">
                <ol className="space-y-5">
                  {project.approach.map((step, i) => (
                    <li key={i} className="border-l-2 border-rose-soft pl-5">
                      <p className="font-display text-lg">{step.title}</p>
                      <p className="mt-1 text-ink-soft">{step.body}</p>
                    </li>
                  ))}
                </ol>
              </Section>
            ) : null}
          </div>

          <aside className="space-y-8 md:col-span-4">
            {project.metrics.length > 0 ? (
              <div>
                <p className="eyebrow">Résultats</p>
                <ul className="mt-4 space-y-3">
                  {project.metrics.map((metric) => (
                    <li key={metric} className="border-l-2 border-rose pl-4 text-sm">
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.tech.length > 0 ? (
              <div>
                <p className="eyebrow">Technologies</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li key={tech} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-ink-soft">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section>
        <h2 className="font-display text-2xl">{title}</h2>
        <div className="mt-4">{children}</div>
      </section>
    </Reveal>
  );
}
