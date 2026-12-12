import { useProducts } from "../hooks/useProducts.js"
import { useDelayedFlag } from "../hooks/useDelayedFlag.js"
import { ProductGridSkeleton } from "./Skeletons.jsx"
import ProductGrid from "./ProductGrid.jsx"
import ErrorState from "./ErrorState.jsx"
import EmptyState from "./EmptyState.jsx"
import { Spinner, InlineWarning } from "./StatusBits.jsx"

export default function ProductsView({ category, query, simulate, onClearFilters }) {
  const { status, data, error, isFetching, refetch } = useProducts({ category, query, simulate })

  // Step 2: only show the refreshing spinner if the wait is longer than 300ms.
  const showSpinner = useDelayedFlag(isFetching && !!data, 300)

  let body
  if (status === "loading") {
    body = <ProductGridSkeleton />
  } else if (status === "error" && !data) {
    // Step 4: whole view failed and there is nothing to show -> message + retry.
    body = <ErrorState error={error} onRetry={refetch} title="We couldn't load products" />
  } else if (data.products.length === 0) {
    // Step 6: "no results" empty state -> echo the query, suggest a fix, offer Clear filters.
    body = (
      <EmptyState
        icon="🔍"
        title={query ? `No products match "${query}"` : "No products in this category"}
        description="Try a different spelling or remove some filters."
        action={
          <button
            onClick={onClearFilters}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100"
          >
            Clear filters
          </button>
        }
      />
    )
  } else {
    body = (
      <>
        {/* Step 4: refresh failed but old data exists -> keep data, show a small banner. */}
        {status === "error" && (
          <InlineWarning onRetry={refetch}>Couldn't refresh. Showing saved results.</InlineWarning>
        )}
        {/* Step 3: keep the old grid visible (faded) while new data loads. */}
        <div
          className={isFetching ? "opacity-60 transition-opacity" : "transition-opacity"}
          aria-busy={isFetching}
        >
          <ProductGrid products={data.products} />
        </div>
      </>
    )
  }

  return (
    <section aria-label="Products">
      {/* Reserved height so the indicator never pushes the grid down */}
      <div className="mb-2 h-5">{showSpinner && <Spinner />}</div>
      {body}
    </section>
  )
}
