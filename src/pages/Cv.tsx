import { Link } from "react-router-dom";
import { useState } from "react";
import { CertificateViewer, useCertificateViewer } from "@/components/CertificateViewer";
import { findPage, visibleSections } from "@/lib/content";
import { useContent, useSeo } from "@/lib/content-context";
import type {
  Certification,
  Education,
  Experience,
  Language,
  Profile,
  Section,
  SkillGroup,
} from "@/lib/types";

export function Cv() {
  const { data } = useContent();
  const page = data ? findPage(data.pages, "cv") : undefined;
  const section = data
    ? visibleSections(data.sections, "cv").find((item) => item.key === "viewer")
    : undefined;

  useSeo(
    page?.seoTitle || data?.settings.seoTitle || "",
    page?.seoDescription || data?.settings.seoDescription,
    page?.ogImage || data?.settings.ogImage,
  );

  if (!data || !section) return null;
  const { cvs, profile, experience, education, skills, certifications, languages } = data;
  const hasPdf = Boolean(cvs.en || cvs.fr);

  if (hasPdf) return <PdfCv cvs={cvs} name={profile.name} section={section} />;
  return (
    <HtmlCv
      profile={profile}
      experience={experience}
      education={education}
      skills={skills}
      certifications={certifications}
      languages={languages}
      section={section}
    />
  );
}

function PdfCv({
  cvs,
  name,
  section,
}: {
  cvs: { en?: string; fr?: string };
  name: string;
  section: Section;
}) {
  const [lang, setLang] = useState<"en" | "fr">(cvs.fr && !cvs.en ? "fr" : "en");
  const src = cvs[lang]!;
  const labels = { en: "English", fr: "Français" };

  return (
    <section className="scroll-mt-24 border-b border-line">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">{section.title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex overflow-hidden rounded-full border border-line-strong" role="group" aria-label="Langue du CV">
              {(["en", "fr"] as const)
                .filter((code) => cvs[code])
                .map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`px-4 py-2 text-xs font-medium transition-colors ${
                      lang === code ? "bg-ink text-bg" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {labels[code]}
                  </button>
                ))}
            </div>
            <a
              href={src}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Ouvrir le PDF ↗
            </a>
          </div>
        </div>
        <iframe
          key={lang}
          src={src}
          title={`${name} — CV (${labels[lang]})`}
          className="mt-8 h-[80vh] min-h-[640px] w-full rounded-xl border border-line bg-surface"
        />
      </div>
    </section>
  );
}

function HtmlCv({
  profile,
  experience,
  education,
  skills,
  certifications,
  languages,
  section,
}: {
  profile: Profile;
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
  certifications: Certification[];
  languages: Language[];
  section: Section;
}) {
  const jobs = [...experience].sort((a, b) => a.order - b.order);
  const schools = [...education].sort((a, b) => a.order - b.order);
  const groups = [...skills].sort((a, b) => a.order - b.order);
  const certs = [...certifications].sort((a, b) => a.order - b.order);
  const langs = [...languages].sort((a, b) => a.order - b.order);
  const viewer = useCertificateViewer();

  return (
    <section className="scroll-mt-24 border-b border-line">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h1 className="mt-3 font-display text-5xl">{section.title}</h1>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition-colors hover:border-rose hover:text-rose"
          >
            Imprimer / PDF
          </button>
        </div>

        <article className="mt-10 max-w-3xl">
          <h2 className="font-display text-3xl">{profile.name}</h2>
          <p className="eyebrow mt-2">
            {profile.title} · {profile.location} · {profile.email}
          </p>

          <Block title="Expérience">
            <div className="space-y-5">
              {jobs.map((job) => (
                <div key={`${job.company}-${job.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">
                      {job.role} — {job.company}
                    </p>
                    <span className="text-xs text-muted">{job.period}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                    {job.bullets.map((b: string, i: number) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Formation">
            <div className="space-y-4">
              {schools.map((item) => (
                <div key={item.school}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium">{item.school}</p>
                    <span className="text-xs text-muted">{item.period}</span>
                  </div>
                  <p className="text-sm text-ink-soft">{item.degree}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Compétences">
            <div className="space-y-2 text-sm">
              {groups.map((group) => (
                <p key={group.category}>
                  <span className="font-medium">{group.category} :</span>{" "}
                  <span className="text-ink-soft">{group.items.join(", ")}</span>
                </p>
              ))}
            </div>
          </Block>

          <Block title="Certifications">
            <ul className="space-y-1 text-sm text-ink-soft">
              {certs.map((cert) => {
                const label = `${cert.name} — ${cert.issuer}${cert.year ? ` (${cert.year})` : ""}`;
                return (
                  <li key={cert.name}>
                    {cert.pdf ? (
                      <button
                        type="button"
                        onClick={() => viewer.open(cert)}
                        title={`Voir le certificat ${cert.name} (PDF)`}
                        className="text-left underline decoration-line underline-offset-4 transition-colors hover:text-rose hover:decoration-rose"
                      >
                        {label} <span className="text-rose">· PDF</span>
                      </button>
                    ) : (
                      label
                    )}
                  </li>
                );
              })}
            </ul>
          </Block>

          <Block title="Langues">
            <p className="text-sm text-ink-soft">
              {langs.map((l) => `${l.name} : ${l.level}`).join(" · ")}
            </p>
          </Block>
        </article>

        <p className="mt-10 text-sm text-muted">
          <Link to="/" className="link">
            ← Retour à l'accueil
          </Link>
        </p>
      </div>
      <CertificateViewer cert={viewer.active} onClose={viewer.close} />
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-line pt-5">
      <h3 className="eyebrow">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}
