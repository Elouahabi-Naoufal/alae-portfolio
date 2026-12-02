import { Link, useParams } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { useContent, useSeo } from "@/lib/content-context";
import { formatDate } from "@/lib/format";
import { NotFound } from "./NotFound";

export function Article() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useContent();
  const article = data?.articles.find((a) => a.slug === slug);
  const related = article?.projectSlug
    ? data?.projects.find((p) => p.slug === article.projectSlug)
    : undefined;

  const siteName = data?.settings.siteName;
  useSeo(
    article
      ? `${article.seoTitle || article.title}${siteName ? ` — ${siteName}` : ""}`
      : "Article introuvable",
    article?.seoDescription || article?.excerpt,
  );

  if (!article) return <NotFound />;

  return (
    <article className="scroll-mt-24 border-b border-line">
      <div className="wrap py-16 md:py-24">
        <Link to="/blog" className="eyebrow transition-colors hover:text-rose">
          ← Tous les articles
        </Link>

        <div className="mt-6 max-w-3xl">
          {article.category ? <p className="eyebrow text-rose">{article.category}</p> : null}
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{article.title}</h1>
          <p className="mt-4 text-sm text-muted">
            {formatDate(article.publishedAt)}
            {article.readingTime ? ` · ${article.readingTime}` : ""}
          </p>
          {article.excerpt ? (
            <p className="mt-6 border-l-2 border-rose-soft pl-5 text-lg italic text-ink-soft">
              {article.excerpt}
            </p>
          ) : null}
        </div>

        <Reveal className="mt-10">
          <div
            className="prose prose-lg max-w-3xl"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </Reveal>

        {article.tags.length > 0 ? (
          <ul className="mt-10 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-ink-soft">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {related ? (
          <div className="mt-14 max-w-3xl rounded-2xl border border-line bg-surface p-7">
            <p className="eyebrow">Projet lié</p>
            <Link
              to={`/projet/${related.slug}`}
              className="mt-2 block font-display text-2xl transition-colors hover:text-rose"
            >
              {related.title}
            </Link>
            {related.summary ? (
              <p className="mt-2 text-ink-soft">{related.summary}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
