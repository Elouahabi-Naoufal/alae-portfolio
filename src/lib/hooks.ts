import { useCallback, useEffect, useState } from "react";
import { loadPortfolio } from "./content";
import type { PortfolioContent } from "./types";

export interface PortfolioState {
  loading: boolean;
  error: string | null;
  data: PortfolioContent | null;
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

function systemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function savedTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  const saved = window.localStorage.getItem("theme");
  return saved === "light" || saved === "dark" ? saved : null;
}

/**
 * Light/dark theme. A saved visitor choice wins; otherwise the CMS default
 * applies, with `system` following the OS.
 */
export function useTheme(preferred: "system" | "light" | "dark" = "system") {
  const [override, setOverride] = useState<Theme | null>(savedTheme);
  const [system, setSystem] = useState<Theme>(systemTheme);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const onChange = () => setSystem(media.matches ? "dark" : "light");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const theme = override ?? (preferred === "system" ? system : preferred);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setOverride(next);
    window.localStorage.setItem("theme", next);
  };

  return { theme, toggle };
}
