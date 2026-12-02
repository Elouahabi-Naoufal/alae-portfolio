import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";
import type { Theme } from "@/lib/hooks";

const SECTION_LINKS = [
  { hash: "apropos", label: "À propos" },
  { hash: "experience", label: "Expérience" },
  { hash: "projets", label: "Projets" },
  { hash: "competences", label: "Compétences" },
  { hash: "formation", label: "Formation" },
  { hash: "contact", label: "Contact" },
];

const PAGE_LINKS = [
  { to: "/blog", label: "Écrits" },
  { to: "/cv", label: "CV" },
];

export function Nav({ name, theme, onToggleTheme }: { name: string; theme: Theme; onToggleTheme: () => void }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }
    const sections = SECTION_LINKS.map((l) => document.getElementById(l.hash)).filter(
      (el): el is HTMLElement => !!el,
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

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

  const linkClass = (isActive: boolean) =>
    `relative text-sm transition-colors ${isActive ? "text-rose" : "text-ink-soft hover:text-ink"}`;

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

        <div className="hidden items-center gap-7 md:flex">
          {SECTION_LINKS.map((link) => (
            <Link key={link.hash} to={`/#${link.hash}`} className={linkClass(active === link.hash)}>
              {link.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-rose transition-transform ${
                  active === link.hash ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden
              />
            </Link>
          ))}
          {PAGE_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass(pathname.startsWith(link.to))}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-rose hover:text-rose"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <Link
            to="/#contact"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 md:inline-block"
          >
            Me contacter
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-line bg-bg md:hidden">
          <div className="wrap flex flex-col py-4">
            {[...SECTION_LINKS.map((l) => ({ to: `/#${l.hash}`, label: l.label })), ...PAGE_LINKS].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-lg text-ink-soft last:border-0 hover:text-rose"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
