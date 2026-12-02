import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Languages } from "@/components/Languages";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { useContent, useSeo } from "@/lib/content-context";

export function Home() {
  const { data } = useContent();
  useSeo(
    "Alae Moussa Laachiri — Ingénieure IA & Data Science",
    "Portfolio d'Alae Moussa Laachiri, élève ingénieure en IA et Sciences des Données à l'EMSI Tanger : expériences, projets, compétences, formation.",
  );

  if (!data) return null;
  const c = data.content;

  return (
    <>
      <Hero profile={c.profile} />
      <About profile={c.profile} />
      <Experience items={c.experience} />
      <Projects items={c.projects} />
      <Skills groups={c.skills} />
      <Education education={c.education} certifications={c.certifications} />
      <Languages items={c.languages} />
      <Contact profile={c.profile} />
    </>
  );
}
