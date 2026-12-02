import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";
import type { Theme } from "@/lib/hooks";
import type { NavItem } from "@/lib/types";

function NavLink({
  item,
  className,
  onClick,
  children,
}: {
  item: NavItem;
  className: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  if (item.external || /^https?:|^mailto:|^tel:/.test(item.href)) {
    return (
      <a
        href={item.href}
        className={className}
        onClick={onClick}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noreferrer noopener" : undefined}
      >
        {children ?? item.label}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className} onClick={onClick}>
      {children ?? item.label}
    </Link>
  );
}

export function Nav({
  name,
  logo,
  items,
  theme,
  onToggleTheme,
}: {
  name: string;
  logo?: string;
  items: NavItem[];
  theme: Theme;
  onToggleTheme: () => void;
}) {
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

  const isActive = (item: NavItem) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3" aria-label={`${name} — accueil`}>
          {logo ? (
            <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover" />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm text-bg">
              {initials}
            </span>
          )}
          <span className="hidden font-display text-lg sm:inline">{name}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {items
            .filter((item) => item.variant === "link")
            .map((item) => (
              <NavLink
                key={item.id}
                item={item}
                className={`relative text-sm transition-colors ${
                  isActive(item) ? "text-rose" : "text-ink-soft hover:text-ink"
                }`}
              >
                <>
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-rose transition-transform ${
                      isActive(item) ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden
                  />
                </>
              </NavLink>
            ))}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-rose hover:text-rose"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          {items
            .filter((item) => item.variant === "button")
            .map((item) => (
              <NavLink
                key={item.id}
                item={item}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                  isActive(item) ? "bg-rose text-bg" : "bg-ink text-bg"
                }`}
              />
            ))}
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
            {items.map((item) => (
              <NavLink
                key={item.id}
                item={item}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-lg text-ink-soft last:border-0 hover:text-rose"
              />
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
