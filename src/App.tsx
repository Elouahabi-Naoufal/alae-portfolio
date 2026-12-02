import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { ErrorState } from "@/components/ErrorState";
import { PageSkeleton } from "@/components/Loading";
import { Nav } from "@/components/Nav";
import { ContentProvider, useContent } from "@/lib/content-context";
import { useTheme } from "@/lib/hooks";
import { Home } from "@/pages/Home";
import { AboutPage } from "@/pages/AboutPage";
import { Blog } from "@/pages/Blog";
import { Article } from "@/pages/Article";
import { Project } from "@/pages/Project";
import { ContactPage } from "@/pages/ContactPage";
import { Cv } from "@/pages/Cv";
import { NotFound } from "@/pages/NotFound";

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

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const { data, loading, error, reload } = useContent();
  const { theme, toggle } = useTheme();
  const profile = data?.content.profile;

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg">
        Aller au contenu
      </a>

      <Nav name={profile?.name ?? "Alae Moussa Laachiri"} theme={theme} onToggleTheme={toggle} />

      <main id="main" className="flex-1">
        {loading && !data ? <PageSkeleton /> : null}
        {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}
        {data ? (
          <>
            {data.source === "fallback" ? <FallbackNotice onRetry={reload} /> : null}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<Article />} />
              <Route path="/projet/:slug" element={<Project />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cv" element={<Cv />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </>
        ) : null}
      </main>

      {data ? <Footer profile={data.content.profile} /> : null}
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <Shell />
    </ContentProvider>
  );
}
