export function Bar({ className = "" }: { className?: string }) {
  return <div className={`skeleton h-4 ${className}`} />;
}

/** Full-page loading skeleton shown while content is fetched. */
export function PageSkeleton() {
  return (
    <div className="wrap py-24" aria-busy="true" aria-live="polite">
      <span className="sr-only">Chargement du contenu…</span>
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7 space-y-5">
          <Bar className="h-3 w-40" />
          <Bar className="h-14 w-11/12" />
          <Bar className="h-14 w-9/12" />
          <div className="space-y-3 pt-4">
            <Bar className="w-full" />
            <Bar className="w-10/12" />
          </div>
          <div className="flex gap-4 pt-4">
            <Bar className="h-11 w-40 rounded-full" />
            <Bar className="h-11 w-32 rounded-full" />
          </div>
        </div>
        <div className="md:col-span-5">
          <Bar className="aspect-[4/5] w-full rounded-2xl" />
        </div>
      </div>
      <div className="mt-24 grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card p-6">
            <Bar className="h-3 w-24" />
            <Bar className="mt-4 h-6 w-3/4" />
            <div className="mt-5 space-y-2">
              <Bar className="w-full" />
              <Bar className="w-5/6" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
