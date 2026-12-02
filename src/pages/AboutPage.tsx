import { About } from "@/components/About";
import { CustomSection } from "@/components/CustomSection";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Languages } from "@/components/Languages";
import { Skills } from "@/components/Skills";
import { findPage, sectionIndex, visibleSections } from "@/lib/content";
import { useContent, useSeo } from "@/lib/content-context";

export function AboutPage() {
  const { data } = useContent();
  const page = data ? findPage(data.pages, "about") : undefined;

  useSeo(
    page?.seoTitle || data?.settings.seoTitle || "",
    page?.seoDescription || data?.settings.seoDescription,
    page?.ogImage || data?.settings.ogImage || data?.profile.photo,
  );

  if (!data) return null;
  const c = data;
  const sections = visibleSections(c.sections, "about");
  const index = sectionIndex(sections);

  return (
    <>
      {sections.map((section) => {
        if (section.key === "about") {
          return (
            <About
              key={section.id}
              profile={c.profile}
              section={section}
              index={index.get(section.key) ?? ""}
            />
          );
        }
        if (section.key === "experience") {
          return (
            <Experience
              key={section.id}
              items={c.experience}
              section={section}
              index={index.get(section.key) ?? ""}
            />
          );
        }
        if (section.key === "skills") {
          return (
            <Skills
              key={section.id}
              groups={c.skills}
              section={section}
              index={index.get(section.key) ?? ""}
            />
          );
        }
        if (section.key === "education") {
          return (
            <Education
              key={section.id}
              education={c.education}
              certifications={c.certifications}
              section={section}
              index={index.get(section.key) ?? ""}
            />
          );
        }
        if (section.key === "languages") {
          return (
            <Languages
              key={section.id}
              items={c.languages}
              section={section}
              index={index.get(section.key) ?? ""}
            />
          );
        }
        return <CustomSection key={section.id} section={section} />;
      })}
    </>
  );
}
