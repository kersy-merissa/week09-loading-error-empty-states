
export function ChartSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading summary"
      className="motion-safe:animate-pulse h-24 rounded-xl bg-slate-200"
    >
      <span className="sr-only">Loading summary…</span>
    </div>
  )
}
