import { useParams } from "react-router-dom";
import { CustomSection } from "@/components/CustomSection";
import { sectionIndex, visibleSections } from "@/lib/content";
import { useContent, useSeo } from "@/lib/content-context";
import { NotFound } from "./NotFound";

/** A page created in the `pages` collection, rendered with its own sections. */
export function CustomPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useContent();
  const page = data?.pages.find((item) => item.published && item.path === `/p/${slug}`);

  useSeo(
    page?.seoTitle || page?.title || data?.settings.seoTitle || "",
    page?.seoDescription || page?.intro || data?.settings.seoDescription,
    page?.ogImage || data?.settings.ogImage,
  );

  if (!page) return <NotFound />;

  const sections = visibleSections(data!.sections, page.key);
  const index = sectionIndex(sections);

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-20 md:py-28">
          {page.eyebrow || page.title ? (
            <p className="eyebrow flex items-center gap-3">
              {sections.length > 0 ? <span className="text-rose">{index.get(sections[0].key)}</span> : null}
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              {page.eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 font-display text-4xl leading-[0.98] md:text-6xl">
            {page.title}
            {page.titleAccent ? (
              <>
                <br />
                <span className="serif-italic text-rose">{page.titleAccent}</span>
              </>
            ) : null}
          </h1>
          {page.intro ? (
            <p className="mt-5 max-w-2xl text-lg text-ink-soft">{page.intro}</p>
          ) : null}
          {page.body ? (
            <div
              className="prose mt-6 max-w-3xl text-lg"
              dangerouslySetInnerHTML={{ __html: page.body }}
            />
          ) : null}
        </div>
      </section>

      {sections.map((section) => (
        <CustomSection key={section.id} section={section} />
      ))}
    </>
  );
}
