import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { ErrorState } from "@/components/ErrorState";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Languages } from "@/components/Languages";
import { PageSkeleton } from "@/components/Loading";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { usePortfolio, useTheme } from "@/lib/hooks";

function FallbackNotice({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="border-b border-line bg-rose-soft/30">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-center text-xs text-ink-soft">
        <span>Affichage de la version hors ligne du contenu.</span>
        <button type="button" onClick={onRetry} className="font-medium text-rose underline underline-offset-2">
          Recharger depuis le serveur
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const { data, loading, error, reload } = usePortfolio();
  const { theme, toggle } = useTheme();

  const name = data?.content.profile.name ?? "Alae Moussa Laachiri";

  return (
    <div className="min-h-screen">
      <a
        href="#apropos"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Aller au contenu
      </a>

      <Nav name={name} theme={theme} onToggleTheme={toggle} />

      <main>
        {loading && !data ? <PageSkeleton /> : null}
        {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}

        {data ? (
          <>
            {data.source === "fallback" ? <FallbackNotice onRetry={reload} /> : null}
            <Hero profile={data.content.profile} />
            <About profile={data.content.profile} />
            <Experience items={data.content.experience} />
            <Projects items={data.content.projects} />
            <Skills groups={data.content.skills} />
            <Education education={data.content.education} certifications={data.content.certifications} />
            <Languages items={data.content.languages} />
            <Contact profile={data.content.profile} />
          </>
        ) : null}
      </main>

      {data ? <Footer profile={data.content.profile} /> : null}
    </div>
  );
}
