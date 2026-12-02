import type { Section as SectionRecord, SkillGroup } from "@/lib/types";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills({
  groups,
  section,
  index,
}: {
  groups: SkillGroup[];
  section: SectionRecord;
  index: string;
}) {
  const sorted = [...groups].sort((a, b) => a.order - b.order);

  return (
    <Section
      id="competences"
      index={index}
      eyebrow={section.eyebrow}
      title={section.title}
      intro={section.intro}
      className="border-b border-line"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {sorted.map((group, i) => (
          <Reveal key={group.category} delay={i * 50}>
            <div className="card h-full p-7">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-base text-rose">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl">{group.category}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-surface-2 px-3 py-1 text-sm text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
