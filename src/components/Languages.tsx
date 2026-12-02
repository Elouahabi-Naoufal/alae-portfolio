import type { Language, Section as SectionRecord } from "@/lib/types";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Languages({
  items,
  section,
  index,
}: {
  items: Language[];
  section: SectionRecord;
  index: string;
}) {
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <Section
      id="langues"
      index={index}
      eyebrow={section.eyebrow}
      title={section.title}
      intro={section.intro}
      className="border-b border-line"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sorted.map((lang, i) => (
          <Reveal key={lang.name} delay={i * 60}>
            <div className="card h-full p-6">
              <p className="font-display text-2xl">{lang.name}</p>
              <p className="eyebrow mt-3 text-rose">{lang.level}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
