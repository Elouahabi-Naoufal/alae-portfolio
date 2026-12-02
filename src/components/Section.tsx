import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** A numbered page section with an eyebrow, display title and optional intro. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className = "",
  as = "h2",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${className}`}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-rose">{index}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            {eyebrow}
          </p>
          <Heading className="mt-4 font-display text-[2rem] leading-tight md:text-[2.75rem]">{title}</Heading>
          {intro ? <p className="mt-5 max-w-2xl text-lg text-ink-soft">{intro}</p> : null}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
