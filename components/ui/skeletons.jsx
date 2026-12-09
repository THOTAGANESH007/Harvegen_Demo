'use client'

/** Skeleton loaders that mirror the real card layouts. */

const Bar = ({ className = '' }) => <div className={`rounded-md bg-ink-100 ${className}`} />

export function ProjectCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card">
      <div className="aspect-[16/9] bg-ink-100" />
      <div className="space-y-3 p-5">
        <div className="flex gap-2">
          <Bar className="h-5 w-20" />
          <Bar className="h-5 w-14" />
        </div>
        <Bar className="h-5 w-3/4" />
        <Bar className="h-3 w-full" />
        <Bar className="h-3 w-4/5" />
      </div>
      <div className="flex items-center justify-between border-t border-ink-100 px-5 py-3.5">
        <Bar className="h-4 w-16" />
        <Bar className="h-4 w-20" />
      </div>
    </div>
  )
}

export function TutorialCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card">
      <div className="aspect-[16/9] bg-ink-100" />
      <div className="space-y-3 p-5">
        <Bar className="h-5 w-3/4" />
        <Bar className="h-3 w-full" />
        <Bar className="h-3 w-2/3" />
        <div className="flex items-center justify-between pt-2">
          <Bar className="h-4 w-16" />
          <Bar className="h-5 w-20" />
        </div>
      </div>
    </div>
  )
}

export function ResourceRowSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-5 rounded-xl border border-ink-200 bg-white p-5 shadow-card">
      <div className="h-16 w-16 flex-shrink-0 rounded-lg bg-ink-100" />
      <div className="flex-1 space-y-3">
        <Bar className="h-5 w-2/3" />
        <Bar className="h-3 w-full" />
        <div className="flex gap-2">
          {[1, 2, 3].map((i) => (
            <Bar key={i} className="h-5 w-14" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function HeroSliderSkeleton() {
  return <div className="aspect-[4/3] w-full animate-pulse rounded-2xl border border-ink-200 bg-ink-100" />
}
