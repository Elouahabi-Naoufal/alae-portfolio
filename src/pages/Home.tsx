import { CustomSection } from "@/components/CustomSection";
import { Hero } from "@/components/Hero";
import { NextStep } from "@/components/NextStep";
import { Projects } from "@/components/Projects";
import { findPage, sectionIndex, visibleSections } from "@/lib/content";
import { useContent, useSeo } from "@/lib/content-context";

export function Home() {
  const { data } = useContent();
  const page = data ? findPage(data.pages, "home") : undefined;

  useSeo(
    page?.seoTitle || data?.settings.seoTitle || "",
    page?.seoDescription || data?.settings.seoDescription,
    page?.ogImage || data?.settings.ogImage || data?.profile.photo,
  );

  if (!data) return null;
  const { profile, projects } = data;
  const sections = visibleSections(data.sections, "home");
  const index = sectionIndex(sections);

  return (
    <>
      {sections.map((section) => {
        if (section.key === "hero") {
          return <Hero key={section.id} profile={profile} section={section} />;
        }
        if (section.key === "work") {
          return (
            <Projects
              key={section.id}
              items={projects}
              section={section}
              index={index.get(section.key) ?? ""}
            />
          );
        }
        if (section.key === "next") {
          return <NextStep key={section.id} section={section} />;
        }
        return <CustomSection key={section.id} section={section} />;
      })}
    </>
  );
}
