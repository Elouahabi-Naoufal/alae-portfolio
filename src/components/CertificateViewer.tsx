import { useCallback, useEffect, useRef, useState } from "react";
import type { Certification } from "@/lib/types";

/**
 * Keeps the open certificate in state and locks the page while the viewer is
 * open, so closing it lands the visitor back exactly where they were.
 */
export function useCertificateViewer() {
  const [active, setActive] = useState<Certification | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((cert: Certification) => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActive(cert);
  }, []);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      triggerRef.current?.focus();
    };
  }, [active, close]);

  return { active, open, close };
}

/** Full-screen in-page viewer for a certificate PDF. */
export function CertificateViewer({
  cert,
  onClose,
}: {
  cert: Certification | null;
  onClose: () => void;
}) {
  if (!cert?.pdf) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/70 p-3 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Certificat ${cert.name}`}
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-t-xl border border-line bg-surface px-4 py-3">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium transition-colors hover:border-rose hover:text-rose"
        >
          <span aria-hidden="true">←</span>
          Retour
        </button>
        <p className="hidden truncate text-sm font-medium sm:block">{cert.name}</p>
        <a
          href={cert.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-rose"
        >
          <span className="hidden sm:inline">Ouvrir dans un onglet</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="mx-auto w-full max-w-5xl flex-1 overflow-hidden rounded-b-xl border border-t-0 border-line bg-white">
        <iframe
          src={`${cert.pdf}#view=FitH`}
          title={`Certificat ${cert.name} (PDF)`}
          className="h-full min-h-[60vh] w-full"
        />
      </div>
    </div>
  );
}
