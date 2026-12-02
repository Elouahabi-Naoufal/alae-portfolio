import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow text-rose">404</p>
      <h1 className="mt-4 font-display text-5xl">Page introuvable</h1>
      <p className="mt-3 max-w-md text-ink-soft">
        La page demandée n'existe pas ou a été déplacée.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
      >
        Retour à l&rsquo;accueil
      </Link>
    </section>
  );
}
