import { useProducts } from "../hooks/useProducts.js"
import { useDelayedFlag } from "../hooks/useDelayedFlag.js"
import { ProductGridSkeleton } from "./Skeletons.jsx"
import ProductGrid from "./ProductGrid.jsx"
import ErrorState from "./ErrorState.jsx"
import { Spinner, InlineWarning } from "./StatusBits.jsx"

export default function ProductsView({ category, simulate }) {
  const { status, data, error, isFetching, refetch } = useProducts({ category, simulate })

  // Step 2: only show the refreshing spinner if the wait is longer than 300ms.
  const showSpinner = useDelayedFlag(isFetching && !!data, 300)

  let body
  if (status === "loading") {
    body = <ProductGridSkeleton />
  } else if (status === "error" && !data) {
    // Step 4: whole view failed and there is nothing to show -> message + retry.
    body = <ErrorState error={error} onRetry={refetch} title="We couldn't load products" />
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
