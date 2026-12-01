import { AlertIcon, RefreshIcon } from "./Icons";

export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-rose">
        <AlertIcon width={26} height={26} />
      </span>
      <h1 className="mt-6 font-display text-3xl">Contenu momentanément indisponible</h1>
      <p className="mt-3 max-w-md text-ink-soft">
        {message || "Impossible de charger le contenu pour le moment. Merci de réessayer."}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rose hover:text-rose"
        >
          <RefreshIcon width={16} height={16} />
          Réessayer
        </button>
      ) : null}
    </div>
  );
}
