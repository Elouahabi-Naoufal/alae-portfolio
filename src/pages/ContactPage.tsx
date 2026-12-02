import { Contact } from "@/components/Contact";
import { CustomSection } from "@/components/CustomSection";
import { findPage, sectionIndex, visibleSections } from "@/lib/content";
import { useContent, useSeo } from "@/lib/content-context";

export function ContactPage() {
  const { data } = useContent();
  const page = data ? findPage(data.pages, "contact") : undefined;

  useSeo(
    page?.seoTitle || data?.settings.seoTitle || "",
    page?.seoDescription || data?.settings.seoDescription,
    page?.ogImage || data?.settings.ogImage,
  );

  if (!data) return null;
  const sections = visibleSections(data.sections, "contact");
  const index = sectionIndex(sections);

  return (
    <>
      {sections.map((section) =>
        section.key === "contact" ? (
          <Contact
            key={section.id}
            profile={data.profile}
            section={section}
            index={index.get(section.key) ?? ""}
          />
        ) : (
          <CustomSection key={section.id} section={section} />
        ),
      )}
    </>
  );
}
