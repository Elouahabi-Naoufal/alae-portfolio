import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";
import type { Theme } from "@/lib/hooks";

const NAV = [
  { to: "/", label: "Work", exact: true },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Writing" },
  { to: "/contact", label: "Contact" },
];

export function Nav({ name, theme, onToggleTheme }: { name: string; theme: Theme; onToggleTheme: () => void }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  const isActive = (item: (typeof NAV)[number]) =>
    item.exact ? pathname === item.to : pathname.startsWith(item.to);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label={`${name} — accueil`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm text-bg">
            {initials}
          </span>
          <span className="hidden font-display text-lg sm:inline">{name}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative text-sm transition-colors ${
                isActive(item) ? "text-rose" : "text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-rose transition-transform ${
                  isActive(item) ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden
              />
            </Link>
          ))}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-rose hover:text-rose"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link
            to="/cv"
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5 ${
              pathname === "/cv" ? "bg-rose text-bg" : "bg-ink text-bg"
            }`}
          >
            CV
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-line bg-bg md:hidden">
          <div className="wrap flex flex-col py-4">
            {[...NAV, { to: "/cv", label: "CV" }].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-lg text-ink-soft last:border-0 hover:text-rose"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
