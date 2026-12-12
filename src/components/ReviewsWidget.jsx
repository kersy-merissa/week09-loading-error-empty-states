import { useState } from "react"
import { ErrorBoundary } from "react-error-boundary"

// Step 5b: the widget crashes ON PURPOSE (throw during render) when the checkbox is ticked.
// The checkbox lives OUTSIDE the boundary so the user can untick it, then press "Try again".
function WidgetFallback({ resetErrorBoundary }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm">
      <p className="font-medium text-red-900">This section couldn't be displayed.</p>
      <p className="mt-1 text-red-800">The rest of the page still works.</p>
      <button onClick={resetErrorBoundary} className="mt-2 underline">
        Try again
      </button>
    </div>
  )
}

function Reviews({ shouldCrash }) {
  if (shouldCrash) throw new Error("boom")
  return (
    <ul className="space-y-2 text-sm text-slate-700">
      <li>⭐⭐⭐⭐⭐ "Great quality, fast delivery." — Amina</li>
      <li>⭐⭐⭐⭐ "Good value for the price." — Eric</li>
      <li>⭐⭐⭐⭐ "Arrived well packaged." — Grace</li>
    </ul>
  )
}

export default function ReviewsWidget() {
  const [shouldCrash, setShouldCrash] = useState(false)
  return (
    <section className="rounded-xl bg-white p-4 shadow" aria-labelledby="reviews-title">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="reviews-title" className="font-semibold">Customer reviews</h2>
        <label className="flex items-center gap-2 text-xs text-slate-500">
          <input type="checkbox" checked={shouldCrash} onChange={(e) => setShouldCrash(e.target.checked)} />
          Crash this widget
        </label>
      </div>
      <ErrorBoundary
        FallbackComponent={WidgetFallback}
        onError={(err) => console.error(err)}
        onReset={() => setShouldCrash(false)}
        resetKeys={[shouldCrash]}
      >
        <Reviews shouldCrash={shouldCrash} />
      </ErrorBoundary>
    </section>
  )
}
