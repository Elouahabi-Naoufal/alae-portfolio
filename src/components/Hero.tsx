import { Link } from "react-router-dom";
import type { Profile, Section } from "@/lib/types";
import { ArrowDown, GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero({ profile, section }: { profile: Profile; section: Section }) {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="hero-glow absolute inset-0 -z-10" aria-hidden />
      <div className="wrap grid items-center gap-14 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/60 px-4 py-1.5 text-xs font-medium tracking-wide text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden />
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 font-display text-[3rem] leading-[0.98] tracking-tight md:text-[4.5rem]">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-5 text-xl text-ink-soft md:text-2xl">
              {profile.title}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="serif-italic mt-4 text-2xl text-rose md:text-3xl">{profile.tagline}</p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-rose">
                <MailIcon width={16} height={16} />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPinIcon width={16} height={16} />
                {profile.location}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 hover:text-rose"
              >
                <GithubIcon width={16} height={16} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 hover:text-rose"
              >
                <LinkedinIcon width={16} height={16} />
                LinkedIn
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap gap-4">
              {section.ctaLabel && section.ctaHref ? (
                <a
                  href={section.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                >
                  {section.ctaLabel}
                </a>
              ) : null}
              {section.secondaryLabel && section.secondaryHref ? (
                <Link
                  to={section.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-rose hover:text-rose"
                >
                  {section.secondaryLabel}
                  <ArrowDown width={16} height={16} />
                </Link>
              ) : null}
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Reveal delay={200} className="mx-auto max-w-sm md:ml-auto md:mr-0">
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-rose-soft/40 blur-2xl" aria-hidden />
              <div className="aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={
                      profile.photoAlt ||
                      `Portrait d'${profile.name}, ${profile.title.toLowerCase()}`
                    }
                    title={profile.photoTitle || `${profile.name} — ${profile.title}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-surface-2 to-surface">
                    <span className="font-display text-6xl text-rose/70">{initials}</span>
                    <span className="eyebrow">Portrait</span>
                  </div>
                )}
              </div>
            </div>
            {profile.photo && profile.photoCaption ? (
              <p className="mt-4 text-center text-xs text-muted">{profile.photoCaption}</p>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
