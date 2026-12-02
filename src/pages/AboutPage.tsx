import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Languages } from "@/components/Languages";
import { Skills } from "@/components/Skills";
import { useContent, useSeo } from "@/lib/content-context";

export function AboutPage() {
  const { data } = useContent();
  useSeo(
    "À propos — Alae Moussa Laachiri",
    "Parcours, expériences, compétences techniques, formation et langues d'Alae Moussa Laachiri.",
    data?.content.profile.photo,
  );

  if (!data) return null;
  const c = data.content;

  return (
    <>
      <About profile={c.profile} />
      <Experience items={c.experience} />
      <Skills groups={c.skills} />
      <Education education={c.education} certifications={c.certifications} />
      <Languages items={c.languages} />
    </>
  );
}
