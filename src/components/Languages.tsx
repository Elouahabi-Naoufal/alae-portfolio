import type { Language } from "@/lib/types";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Languages({ items }: { items: Language[] }) {
  const sorted = [...items].sort((a, b) => a.order - b.order);

  return (
    <Section id="langues" index="06" eyebrow="Langues" title="Langues parlées" className="border-b border-line">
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
