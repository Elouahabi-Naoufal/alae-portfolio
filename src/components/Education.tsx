import type { Certification, Education as EducationItem, Section as SectionRecord } from "@/lib/types";
import { CertificateViewer, useCertificateViewer } from "./CertificateViewer";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education({
  education,
  certifications,
  section,
  index,
}: {
  education: EducationItem[];
  certifications: Certification[];
  section: SectionRecord;
  index: string;
}) {
  const schools = [...education].sort((a, b) => a.order - b.order);
  const certs = [...certifications].sort((a, b) => a.order - b.order);
  const viewer = useCertificateViewer();

  return (
    <Section
      id="formation"
      index={index}
      eyebrow={section.eyebrow}
      title={section.title}
      intro={section.intro}
      className="border-b border-line"
    >
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="eyebrow">Parcours académique</h3>
          <ol className="mt-6 space-y-8">
            {schools.map((item, i) => (
              <li key={`${item.school}-${i}`} className="border-l-2 border-rose-soft pl-6">
                <p className="eyebrow text-rose">{item.period}</p>
                <h4 className="mt-2 font-display text-xl">{item.school}</h4>
                <p className="mt-1.5 text-ink-soft">{item.degree}</p>
                {item.details ? <p className="mt-2 text-sm text-muted">{item.details}</p> : null}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="eyebrow">Certifications</h3>
          <ul className="mt-6 space-y-3">
            {certs.map((cert, i) => (
              <Reveal key={`${cert.name}-${i}`} delay={i * 50}>
                <li>
                  {cert.pdf ? (
                    <button
                      type="button"
                      onClick={() => viewer.open(cert)}
                      title={`Voir le certificat ${cert.name} (PDF)`}
                      className="card group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:border-rose"
                    >
                      <span>
                        <span className="block font-medium underline decoration-line underline-offset-4 transition-colors group-hover:decoration-rose">
                          {cert.name}
                        </span>
                        <span className="block text-sm text-muted">{cert.issuer}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {cert.year ? (
                          <span className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-ink-soft">
                            {cert.year}
                          </span>
                        ) : null}
                        <span className="text-xs font-medium text-rose">PDF</span>
                      </span>
                    </button>
                  ) : (
                    <div className="card flex items-center justify-between gap-4 px-5 py-4">
                      <div>
                        <p className="font-medium">{cert.name}</p>
                        <p className="text-sm text-muted">{cert.issuer}</p>
                      </div>
                      <span className="shrink-0 rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-ink-soft">
                        {cert.year}
                      </span>
                    </div>
                  )}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <CertificateViewer cert={viewer.active} onClose={viewer.close} />
    </Section>
  );
}
