import { Contact } from "@/components/Contact";
import { useContent, useSeo } from "@/lib/content-context";

export function ContactPage() {
  const { data } = useContent();
  useSeo(
    "Contact — Alae Moussa Laachiri",
    "Me contacter pour un stage PFE en IA, Data Science, Data Engineering ou BI.",
  );

  if (!data) return null;
  return <Contact profile={data.content.profile} />;
}
