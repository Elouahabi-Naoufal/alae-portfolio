import { Link } from "react-router-dom";
import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { findPage, visibleSections } from "@/lib/content";
import { useContent, useSeo } from "@/lib/content-context";
import { formatDate } from "@/lib/format";

export function Blog() {
  const { data } = useContent();
  const page = data ? findPage(data.pages, "blog") : undefined;
  const section = data
    ? visibleSections(data.sections, "blog").find((item) => item.key === "list")
    : undefined;

  useSeo(
    page?.seoTitle || data?.settings.seoTitle || "",
    page?.seoDescription || data?.settings.seoDescription,
    page?.ogImage || data?.settings.ogImage,
  );

  if (!data || !section) return null;
  const articles = [...data.articles].sort((a, b) =>
    (b.publishedAt || "").localeCompare(a.publishedAt || ""),
  );

  return (
    <section className="scroll-mt-24 border-b border-line">
      <div className="wrap py-20 md:py-28">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-rose">01</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden />
            {section.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">{section.title}</h1>
          {section.intro ? (
            <p className="mt-5 max-w-2xl text-lg text-ink-soft">{section.intro}</p>
          ) : null}
        </Reveal>

        {articles.length === 0 ? (
          <Reveal delay={80}>
            <p className="mt-12 rounded-2xl border border-dashed border-line-strong p-10 text-center text-ink-soft">
              Aucun article pour le moment. Les écrits arriveront ici.
            </p>
          </Reveal>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {articles.map((article, i) => (
              <Reveal key={article.slug} delay={i * 60}>
                <Link
                  to={`/blog/${article.slug}`}
                  className="card group flex h-full flex-col p-7 transition-colors hover:border-rose"
                >
                  <div className="flex items-center justify-between gap-4">
                    {article.category ? (
                      <span className="eyebrow text-rose">{article.category}</span>
                    ) : (
                      <span />
                    )}
                    <span className="text-xs text-muted">
                      {formatDate(article.publishedAt)}
                      {article.readingTime ? ` · ${article.readingTime}` : ""}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl leading-snug transition-colors group-hover:text-rose">
                    {article.title}
                  </h2>
                  {article.excerpt ? (
                    <p className="mt-3 flex-1 text-ink-soft">{article.excerpt}</p>
                  ) : null}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-rose">
                    Lire l'article <ArrowUpRight width={15} height={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
