import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { ErrorState } from "@/components/ErrorState";
import { PageSkeleton } from "@/components/Loading";
import { Nav } from "@/components/Nav";
import {
  ContentProvider,
  useCmsChrome,
  useContent,
  usePersonJsonLd,
} from "@/lib/content-context";
import { useTheme } from "@/lib/hooks";
import { Home } from "@/pages/Home";
import { AboutPage } from "@/pages/AboutPage";
import { Blog } from "@/pages/Blog";
import { Article } from "@/pages/Article";
import { Project } from "@/pages/Project";
import { ContactPage } from "@/pages/ContactPage";
import { Cv } from "@/pages/Cv";
import { CustomPage } from "@/pages/CustomPage";
import { NotFound } from "@/pages/NotFound";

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
  const { theme, toggle } = useTheme(data?.settings.themeDefault ?? "system");
  useCmsChrome(data?.settings, theme);
  usePersonJsonLd(data?.profile);

  const header = (data?.navigation ?? [])
    .filter((item) => item.area === "header" && item.visible)
    .sort((a, b) => a.order - b.order);
  const footer = (data?.navigation ?? [])
    .filter((item) => item.area === "footer" && item.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Aller au contenu
      </a>

      {data ? (
        <Nav
          name={data.settings.siteName || data.profile.name}
          logo={data.settings.logo}
          items={header}
          theme={theme}
          onToggleTheme={toggle}
        />
      ) : null}

      <main id="main" className="flex-1">
        {loading && !data ? <PageSkeleton /> : null}
        {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}
        {data ? (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Article />} />
            <Route path="/projet/:slug" element={<Project />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cv" element={<Cv />} />
            <Route path="/p/:slug" element={<CustomPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        ) : null}
      </main>

      {data ? <Footer profile={data.profile} settings={data.settings} items={footer} /> : null}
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
