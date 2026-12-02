import { Link } from "react-router-dom";
import type { Section } from "@/lib/types";
import { Reveal } from "./Reveal";

function Action({ href, label, primary }: { href: string; label: string; primary: boolean }) {
  const className = primary
    ? "inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
    : "inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-rose hover:text-rose";

  if (/^https?:|^mailto:|^tel:/.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer noopener">
        {label}
      </a>
    );
  }
  return (
    <Link to={href} className={className}>
      {label}
    </Link>
  );
}

/** The closing call-to-action that follows the projects on the home page. */
export function NextStep({ section }: { section: Section }) {
  return (
    <section id="next" className="scroll-mt-24 border-b border-line">
      <div className="wrap py-20 md:py-28">
        <div className="grid items-end gap-10 border-t border-line pt-10 md:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="eyebrow">
              <span className="text-rose">—</span> {section.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] md:text-6xl">
              {section.title}
              {section.titleAccent ? (
                <>
                  <br />
                  <span className="serif-italic text-rose">{section.titleAccent}</span>
                </>
              ) : null}
            </h2>
            {section.intro ? <p className="mt-5 max-w-md text-ink-soft">{section.intro}</p> : null}
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-3">
              {section.ctaLabel && section.ctaHref ? (
                <Action href={section.ctaHref} label={section.ctaLabel} primary />
              ) : null}
              {section.secondaryLabel && section.secondaryHref ? (
                <Action href={section.secondaryHref} label={section.secondaryLabel} primary={false} />
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
