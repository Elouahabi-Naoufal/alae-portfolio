import { Link } from "react-router-dom";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Reveal } from "@/components/Reveal";
import { useContent, useJsonLd, useSeo } from "@/lib/content-context";

export function Home() {
  const { data } = useContent();
  const current = data?.content.profile;
  useSeo(
    "Alae Moussa Laachiri — Ingénieure IA & Data Science",
    "Projets d'Alae Moussa Laachiri : détection d'intrusions, data warehousing, big data génomique et IA générative.",
    current?.photo,
  );
  useJsonLd(
    "person-jsonld",
    current
      ? JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: current.name,
          jobTitle: current.title,
          description: current.tagline,
          email: `mailto:${current.email}`,
          address: { "@type": "PostalAddress", addressLocality: current.location },
          url: "https://al.naoufalelouahabi.com",
          sameAs: [current.github, current.linkedin].filter(Boolean),
          ...(current.photo ? { image: current.photo } : {}),
        })
      : "",
  );

  if (!data) return null;
  const { profile, projects } = data.content;

  return (
    <>
      <Hero profile={profile} />
      <Projects items={projects} />

      <section id="next" className="scroll-mt-24 border-b border-line">
        <div className="wrap py-20 md:py-28">
          <div className="grid items-end gap-10 border-t border-line pt-10 md:grid-cols-[1fr_auto]">
            <Reveal>
              <p className="eyebrow">
                <span className="text-rose">—</span> Et ensuite
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[0.98] md:text-6xl">
                Vous voulez en savoir plus <br />
                <span className="serif-italic text-rose">sur moi&nbsp;?</span>
              </h2>
              <p className="mt-5 max-w-md text-ink-soft">
                Mon parcours, mes compétences et ma formation sont détaillés sur la page À propos.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                >
                  À propos
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-rose hover:text-rose"
                >
                  Me contacter
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
