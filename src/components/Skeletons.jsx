// Step 1: Skeletons. Each one mirrors the REAL layout (same grid, same aspect ratio, same line heights)
// so nothing jumps when data arrives (Cumulative Layout Shift).

export function ProductCardSkeleton() {
  return (
    <div
      className="motion-safe:animate-pulse overflow-hidden rounded-xl bg-white shadow"
      aria-hidden="true"
    >
      <div className="aspect-square bg-slate-200" />
      <div className="space-y-2 p-4">
        <div className="h-5 w-3/4 rounded bg-slate-200" />
        <div className="h-5 w-1/3 rounded bg-slate-200" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
      <span className="sr-only">Loading products…</span>
    </div>
  )
}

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

export function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      className="motion-safe:animate-pulse grid gap-6 rounded-xl bg-white p-6 shadow md:grid-cols-2"
    >
      <div className="aspect-square rounded-lg bg-slate-200" aria-hidden="true" />
      <div className="space-y-4" aria-hidden="true">
        <div className="h-7 w-2/3 rounded bg-slate-200" />
        <div className="h-5 w-1/4 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-4/5 rounded bg-slate-200" />
        <div className="h-10 w-40 rounded-lg bg-slate-200" />
      </div>
      <span className="sr-only">Loading product details…</span>
    </div>
  )
}
