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

/** Sets the document title and meta description for a route. */
export function useSeo(title: string, description?: string) {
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
  }, [title, description]);
}
