import { Link } from "react-router-dom";
import type { NavItem, Profile, Settings } from "@/lib/types";
import { formatCopyright } from "@/lib/content";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export function Footer({
  profile,
  settings,
  items,
}: {
  profile: Profile;
  settings: Settings;
  items: NavItem[];
}) {
  return (
    <footer className="bg-surface">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl">{settings.siteName || profile.name}</p>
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
              {items.map((item) => (
                <li key={item.id}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-ink-soft transition-colors hover:text-rose"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link to={item.href} className="text-ink-soft transition-colors hover:text-rose">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          {settings.copyright ? <p>{formatCopyright(settings)}</p> : null}
          {settings.footerNote ? <p>{settings.footerNote}</p> : null}
        </div>
      </div>
    </footer>
  );
}
