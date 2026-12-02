import type { Section } from "@/lib/types";

/** Renders a content section added in PocketBase (not one of the built-in page blocks). */
export function CustomSection({ section }: { section: Section }) {
  const heading =
    section.eyebrow || section.title ? (
      <>
        {section.eyebrow ? <p className="eyebrow">{section.eyebrow}</p> : null}
        {section.title ? (
          <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
            {section.title}
            {section.titleAccent ? (
              <>
                {" "}
                <span className="serif-italic text-rose">{section.titleAccent}</span>
              </>
            ) : null}
          </h2>
        ) : null}
      </>
    ) : null;

  if (section.type === "quote") {
    return (
      <section className="border-b border-line">
        <div className="wrap py-20 md:py-28">
          <blockquote className="max-w-3xl border-l-2 border-rose pl-6 font-display text-3xl leading-snug md:text-4xl">
            {section.title ? <p>{section.title}</p> : null}
            {section.body ? (
              <footer
                className="eyebrow mt-4 not-italic"
                dangerouslySetInnerHTML={{ __html: section.body }}
              />
            ) : null}
          </blockquote>
        </div>
      </section>
    );
  }

  if (section.type === "stats") {
    return (
      <section className="border-b border-line">
        <div className="wrap py-20 md:py-28">
          {heading}
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {section.items.map((item, index) => (
              <div key={`${item.label ?? index}`} className="border-t border-line pt-5">
                <dd className="font-display text-4xl leading-none text-rose">{item.value ?? ""}</dd>
                <dt className="eyebrow mt-3">{item.label ?? item.title ?? ""}</dt>
                {item.text ? <p className="mt-2 text-sm text-ink-soft">{item.text}</p> : null}
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  if (section.type === "gallery") {
    return (
      <section className="border-b border-line">
        <div className="wrap py-20 md:py-28">
          {heading}
          {section.body ? (
            <div className="prose mt-5 max-w-2xl" dangerouslySetInnerHTML={{ __html: section.body }} />
          ) : null}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {section.items
              .filter((item) => item.src)
              .map((item, index) => (
                <figure key={`${item.src}-${index}`} className="card overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt ?? item.title ?? ""}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {item.title || item.text ? (
                    <figcaption className="eyebrow px-4 py-3">
                      {item.title}
                      {item.text ? ` — ${item.text}` : ""}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === "cta") {
    return (
      <section className="border-b border-line">
        <div className="wrap py-20 md:py-28">
          <div className="grid items-end gap-8 border-t border-line pt-8 md:grid-cols-[1fr_auto]">
            <div>
              {heading}
              {section.body ? (
                <div className="prose mt-4 max-w-xl" dangerouslySetInnerHTML={{ __html: section.body }} />
              ) : null}
            </div>
            <div className="flex flex-wrap gap-3">
              {section.items.map((item, index) =>
                item.href ? (
                  <a
                    key={`${item.href}-${index}`}
                    href={item.href}
                    className={
                      index === 0
                        ? "inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                        : "inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-rose hover:text-rose"
                    }
                    {...(/^https?:/.test(item.href)
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                  >
                    {item.label ?? item.title ?? item.href}
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (section.type === "list") {
    return (
      <section className="border-b border-line">
        <div className="wrap py-20 md:py-28">
          {heading}
          {section.body ? (
            <div className="prose mt-5 max-w-2xl" dangerouslySetInnerHTML={{ __html: section.body }} />
          ) : null}
          <ul className="mt-10 border-t border-line">
            {section.items.map((item, index) => (
              <li key={`${item.title ?? index}`} className="border-b border-line py-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm text-rose">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    {item.title ? <p className="font-display text-xl">{item.title}</p> : null}
                    {item.text ? <p className="mt-1 text-sm text-ink-soft">{item.text}</p> : null}
                    {item.href ? (
                      <a href={item.href} className="mt-1 inline-block text-sm text-rose hover:underline">
                        {item.label ?? item.href}
                      </a>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // Default: rich text section.
  return (
    <section className="border-b border-line">
      <div className="wrap py-20 md:py-28">
        {heading}
        {section.body ? (
          <div
            className="prose mt-6 max-w-3xl text-lg"
            dangerouslySetInnerHTML={{ __html: section.body }}
          />
        ) : null}
        {section.items.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {section.items.map((item, index) => (
              <li
                key={`${item.label ?? index}`}
                className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-ink-soft"
              >
                {item.label ?? item.title ?? item.value ?? ""}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
