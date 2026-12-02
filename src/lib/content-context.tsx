import { createContext, useContext, useEffect, type ReactNode } from "react";
import { themeCss } from "./content";
import { usePortfolio, type PortfolioState } from "./hooks";
import type { Profile, Settings } from "./types";

const ContentContext = createContext<PortfolioState & { reload: () => void } | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const state = usePortfolio();
  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used inside ContentProvider");
  return context;
}

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

/** Sets the document title, description, social tags and canonical URL for a route. */
export function useSeo(title: string, description?: string, image?: string) {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta("property", "og:title", title);
      upsertMeta("name", "twitter:title", title);
    }
    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }
    if (image) {
      upsertMeta("property", "og:image", image);
      upsertMeta("name", "twitter:image", image);
    }

    const url = window.location.href;
    upsertMeta("property", "og:url", url);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description, image]);
}

/** Applies the editable favicon, colour tokens and browser theme colour. */
export function useCmsChrome(settings: Settings | undefined, theme: "light" | "dark") {
  useEffect(() => {
    if (!settings) return;

    const styleId = "cms-theme";
    let style = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement("style");
      style.id = styleId;
      document.head.appendChild(style);
    }
    style.textContent = themeCss(settings);

    const icons = Array.from(
      document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]'),
    );
    for (const icon of icons) icon.remove();
    if (settings.favicon) {
      const icon = document.createElement("link");
      icon.rel = "icon";
      icon.href = settings.favicon;
      document.head.appendChild(icon);
      const apple = document.createElement("link");
      apple.rel = "apple-touch-icon";
      apple.href = settings.favicon;
      document.head.appendChild(apple);
    }

    const color = theme === "dark" ? settings.dark.bg : settings.light.bg;
    if (color) upsertMeta("name", "theme-color", color);
  }, [settings, theme]);
}

/** Keeps the Person structured data in sync with the editable profile. */
export function usePersonJsonLd(profile: Profile | undefined) {
  useEffect(() => {
    if (!profile) return;
    const id = "person-jsonld";
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title,
      email: `mailto:${profile.email}`,
      url: window.location.origin,
      sameAs: [profile.github, profile.linkedin].filter(Boolean),
      address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "MA" },
      ...(profile.photo ? { image: profile.photo } : {}),
    });
  }, [profile]);
}
