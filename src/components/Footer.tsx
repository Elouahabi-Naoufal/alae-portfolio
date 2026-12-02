import { Link } from "react-router-dom";
import type { Profile } from "@/lib/types";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

const LINKS = [
  { to: "/#apropos", label: "À propos" },
  { to: "/#experience", label: "Expérience" },
  { to: "/#projets", label: "Projets" },
  { to: "/#competences", label: "Compétences" },
  { to: "/#formation", label: "Formation" },
  { to: "/blog", label: "Écrits" },
  { to: "/cv", label: "CV" },
  { to: "/#contact", label: "Contact" },
];

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl">{profile.name}</p>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              {profile.title}. {profile.tagline}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-rose hover:text-rose"
              >
                <MailIcon width={17} height={17} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-rose hover:text-rose"
              >
                <GithubIcon width={17} height={17} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-rose hover:text-rose"
              >
                <LinkedinIcon width={17} height={17} />
              </a>
            </div>
          </div>

          <nav className="md:col-span-4 md:col-start-8" aria-label="Navigation de pied de page">
            <p className="eyebrow">Navigation</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-ink-soft transition-colors hover:text-rose">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. Tous droits réservés.
          </p>
          <p>Conçu avec React, Vite, Tailwind CSS &amp; PocketBase.</p>
        </div>
      </div>
    </footer>
  );
}
