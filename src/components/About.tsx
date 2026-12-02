import type { Profile, Section as SectionRecord } from "@/lib/types";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About({
  profile,
  section,
  index,
}: {
  profile: Profile;
  section: SectionRecord;
  index: string;
}) {
  const paragraphs = profile.summary.split(/\n\s*\n/).filter(Boolean);
  const search = section.items.find((item) => item.group === "recherche");

  return (
    <Section
      id="apropos"
      index={index}
      eyebrow={section.eyebrow}
      title={section.title}
      as="h1"
      className="border-b border-line"
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="space-y-5 md:col-span-7">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className="text-lg leading-relaxed text-ink-soft">{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="md:col-span-5">
          <Reveal delay={120}>
            <div className="card p-7">
              <p className="eyebrow">{section.intro}</p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {profile.softSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line-strong bg-surface-2 px-3.5 py-1.5 text-sm text-ink-soft"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <hr className="rule my-7" />

              <dl className="space-y-4 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Localisation</dt>
                  <dd className="text-right font-medium">{profile.location}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted">Disponibilité</dt>
                  <dd className="text-right font-medium">{profile.availability}</dd>
                </div>
                {search ? (
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted">{search.label ?? ""}</dt>
                    <dd className="text-right font-medium">{search.value ?? ""}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
