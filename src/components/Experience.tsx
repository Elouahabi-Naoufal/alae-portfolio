import type { Experience as ExperienceItem, Section as SectionRecord } from "@/lib/types";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience({
  items,
  section,
  index,
}: {
  items: ExperienceItem[];
  section: SectionRecord;
  index: string;
}) {
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <Section
      id="experience"
      index={index}
      eyebrow={section.eyebrow}
      title={section.title}
      intro={section.intro}
      className="border-b border-line"
    >
      <ol className="relative border-l border-line pl-8 md:pl-10">
        {sorted.map((item, i) => (
          <li key={`${item.company}-${i}`} className="relative pb-12 last:pb-0">
            <span
              className="absolute -left-[calc(2rem+7px)] top-2 h-3.5 w-3.5 rounded-full border-2 border-bg bg-rose md:-left-[calc(2.5rem+7px)]"
              aria-hidden
            />
            <Reveal delay={i * 80}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <h3 className="font-display text-2xl">{item.role}</h3>
                {item.current ? (
                  <span className="rounded-full bg-rose-soft/50 px-2.5 py-0.5 text-xs font-medium text-rose">
                    En cours
                  </span>
                ) : null}
              </div>
              <p className="mt-1 font-medium text-rose">{item.company}</p>
              <p className="eyebrow mt-2">
                {item.period}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              <ul className="mt-4 space-y-2.5">
                {item.bullets.map((bullet, bi) => (
                  <li key={bi} className="flex gap-3 text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
