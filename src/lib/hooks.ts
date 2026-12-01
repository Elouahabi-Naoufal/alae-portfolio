import { useCallback, useEffect, useState } from "react";
import { loadPortfolio, type LoadResult } from "./content";

export interface PortfolioState {
  loading: boolean;
  error: string | null;
  data: LoadResult | null;
}

/** Load the portfolio content once, with a manual `reload` for retry. */
export function usePortfolio() {
  const [state, setState] = useState<PortfolioState>({ loading: true, error: null, data: null });

  const reload = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await loadPortfolio();
      setState({ loading: false, error: null, data });
    } catch (error) {
      setState({
        loading: false,
        error: error instanceof Error ? error.message : "Une erreur est survenue.",
        data: null,
      });
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { ...state, reload };
}

export type Theme = "light" | "dark";

/** Light/dark theme with localStorage persistence. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    window.localStorage.setItem("theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#161014" : "#fbf7f5");
  }, [theme]);

  return { theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) };
}
