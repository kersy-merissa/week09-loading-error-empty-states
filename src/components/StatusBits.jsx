// Small status UI pieces used by ProductsView.

export function Spinner({ label = "Refreshing" }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-slate-600">
      <span
        className="h-4 w-4 rounded-full border-2 border-slate-300 border-t-slate-700 motion-safe:animate-spin"
        aria-hidden="true"
      />
      {label}…
    </span>
  )
}

// Refresh failed but old data exists -> non-blocking warning, keep the data visible.
export function InlineWarning({ children, onRetry }) {
  return (
    <div role="alert" className="mb-3 flex items-center justify-between rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm text-amber-900">
      <span>⚠️ {children}</span>
      {onRetry && (
        <button onClick={onRetry} className="font-medium underline">
          Retry
        </button>
      )}
    </div>
  )
}

// Offline handling: a banner, not a blocking error.
export function OfflineBanner() {
  return (
    <div role="status" className="bg-slate-800 px-4 py-2 text-center text-sm text-white">
      📡 You're offline. Some information may be out of date.
    </div>
  )
}
