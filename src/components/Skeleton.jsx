export function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-box bg-ink-muted/15 dark:bg-white/10 ${className}`}
    />
  )
}

export function MenuCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-ink-muted/20 bg-surface-card p-4 dark:border-white/10 dark:bg-surface-dark-card">
      <div>
        <Skeleton className="mb-3 aspect-square w-full rounded-lg" />
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-3 w-20 rounded-md" />
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
        <Skeleton className="mt-2 h-5 w-3/5 rounded-md" />
        <div className="mt-2 space-y-1.5">
          <Skeleton className="h-3 w-4/5 rounded-md" />
          <Skeleton className="h-3 w-2/5 rounded-md" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Skeleton className="h-4 w-20 rounded-md" />
        <Skeleton className="h-10 w-28 rounded-lg" />
      </div>
    </div>
  )
}
