import { createContext, useContext, useEffect, type ReactNode } from "react";
import { usePortfolio, type PortfolioState } from "./hooks";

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

/** Adds the CMS-managed portrait to the existing Person JSON-LD block. */
export function usePersonImage(image?: string) {
  useEffect(() => {
    const script = document.getElementById("person-jsonld");
    if (!script || !image) return;
    const original = script.textContent;
    try {
      const data = JSON.parse(original || "{}");
      data.image = image;
      script.textContent = JSON.stringify(data);
    } catch {
      /* leave the static block untouched if it is malformed */
    }
    return () => {
      script.textContent = original;
    };
  }, [image]);
}

/** Sets the document title, description and social image for a route. */
export function useSeo(title: string, description?: string, image?: string) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
    if (image) {
      const tags: Array<[string, string]> = [
        ["property", "og:image"],
        ["name", "twitter:image"],
      ];
      for (const [attribute, key] of tags) {
        let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
        if (!tag) {
          tag = document.createElement("meta");
          tag.setAttribute(attribute, key);
          document.head.appendChild(tag);
        }
        tag.setAttribute("content", image);
      }
    }
  }, [title, description, image]);
}
