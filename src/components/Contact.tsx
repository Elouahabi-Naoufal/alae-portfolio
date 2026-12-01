import type { Profile } from "@/lib/types";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact({ profile }: { profile: Profile }) {
  const methods = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon width={20} height={20} /> },
    { label: "Téléphone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, icon: <PhoneIcon width={20} height={20} /> },
    { label: "GitHub", value: "github.com/alae-ai", href: profile.github, icon: <GithubIcon width={20} height={20} /> },
    { label: "LinkedIn", value: "in/alae-moussa-laachiri", href: profile.linkedin, icon: <LinkedinIcon width={20} height={20} /> },
  ];

  return (
    <section id="contact" className="scroll-mt-24 border-b border-line bg-surface-2/40">
      <div className="wrap py-20 md:py-28">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-rose">07</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            Contact
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[0.98] md:text-6xl">
            Travaillons <br />
            <span className="serif-italic text-rose">ensemble.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Je recherche un stage de fin d'études (PFE) en IA, Data Science, Data Engineering ou BI à partir de
            février 2027. N'hésitez pas à me contacter — je serais ravie d'échanger.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            <MailIcon width={17} height={17} />
            {profile.email}
          </a>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method, i) => (
            <Reveal key={method.label} delay={i * 60}>
              <a
                href={method.href}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={method.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="card group flex h-full flex-col gap-3 p-6 transition-colors hover:border-rose"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-rose transition-colors group-hover:bg-rose group-hover:text-bg">
                  {method.icon}
                </span>
                <span className="eyebrow mt-1">{method.label}</span>
                <span className="break-words text-sm font-medium text-ink">{method.value}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
